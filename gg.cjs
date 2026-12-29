// Step 4B: sj10-supplier-frontend
// Adds Trax Auto-Dispatch (Pickup/Drop-off), Cancel Before Pickup, Air Waybill PDF, Live Charges (while keeping Manual form for Markaz orders!)
// Run inside: sj10-supplier-frontend -> node gg.cjs

const fs = require('fs');
const path = require('path');

function patchFile(relPath, fn) {
  const full = path.join(process.cwd(), relPath);
  if (!fs.existsSync(full)) return console.log('  [MISS]', relPath);
  const orig = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n');
  const next = fn(orig);
  if (next !== orig) {
    fs.writeFileSync(full, next, 'utf8');
    console.log('  [OK]  ', relPath);
  } else {
    console.log('  [SKIP]', relPath);
  }
}

console.log('====================================================');
console.log('  STEP 4B: SUPPLIER WEB TRAX AUTO-DISPATCH UI');
console.log('====================================================');

// 1. Add Trax API helpers to src/services/supplierService.js
patchFile('src/services/supplierService.js', (s) => {
  if (!s.includes('bookTraxShipment')) {
    s = s.replace(
      'cancelSingleItem: async (orderId, itemId, reason) => (await api.put(`/orders/${orderId}/items/${itemId}/cancel`, { reason })).data,',
      `cancelSingleItem: async (orderId, itemId, reason) => (await api.put(\`/orders/\${orderId}/items/\${itemId}/cancel\`, { reason })).data,
    // 🟢 Trax (Sonic) Auto-Dispatch APIs
    bookTraxShipment: async (shipmentId, payload) => (await api.post(\`/orders/trax/book/\${shipmentId}\`, payload)).data,
    cancelTraxShipment: async (shipmentId, reason) => (await api.post(\`/orders/trax/cancel/\${shipmentId}\`, { reason })).data,
    getTraxCharges: async (shipmentId) => (await api.get(\`/orders/trax/charges/\${shipmentId}\`)).data,
    downloadTraxAirWaybill: async (shipmentId) => {
        const res = await api.get(\`/orders/trax/air-waybill/\${shipmentId}\`, { responseType: 'blob' });
        const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
        window.open(url, '_blank', 'noopener,noreferrer');
    },`
    );
  }
  return s;
});

// 2. Upgrade src/pages/OrderDetailsPage.js
patchFile('src/pages/OrderDetailsPage.js', (s) => {
  if (!s.includes('dispatchMode')) {
    s = s.replace(
      "    const [isSubmitting, setIsSubmitting] = useState(false);",
      `    const [isSubmitting, setIsSubmitting] = useState(false);
    const [dispatchMode, setDispatchMode] = useState('pickup');
    const [shippingModeId, setShippingModeId] = useState(1);
    const [traxInstructions, setTraxInstructions] = useState('');
    const [traxCharges, setTraxCharges] = useState(null);
    const [loadingCharges, setLoadingCharges] = useState(false);`
    );

    s = s.replace(
      `    const isPendingWhatsApp = useMemo(() => {`,
      `    const handleTraxBook = async () => {
        if (!window.confirm(\`Book this parcel on Trax (\${dispatchMode === 'dropoff' ? 'Self Drop-off' : 'Rider Pickup'})?\`)) return;
        setIsSubmitting(true);
        try {
            const res = await supplierService.bookTraxShipment(order.shipment_details.id, {
                dispatch_mode: dispatchMode,
                shipping_mode_id: Number(shippingModeId),
                special_instructions: traxInstructions
            });
            alert(res.message || 'Booked on Trax!');
            await fetchOrderDetails();
        } catch (err) {
            alert(err.response?.data?.message || 'Trax booking failed.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleTraxCancel = async () => {
        const reason = window.prompt('Reason for cancelling Trax booking (only works BEFORE rider pickup):', 'Item Out of Stock');
        if (!reason) return;
        setIsSubmitting(true);
        try {
            const res = await supplierService.cancelTraxShipment(order.shipment_details.id, reason);
            alert(res.message || 'Trax shipment cancelled!');
            await fetchOrderDetails();
        } catch (err) {
            alert(err.response?.data?.message || 'Trax refused cancel (parcel may already be picked up).');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleViewTraxCharges = async () => {
        setLoadingCharges(true);
        try {
            const res = await supplierService.getTraxCharges(order.shipment_details.id);
            setTraxCharges(res.charges || null);
        } catch (err) {
            alert(err.response?.data?.message || 'Could not load Trax charges.');
        } finally {
            setLoadingCharges(false);
        }
    };

    const isPendingWhatsApp = useMemo(() => {`
    );
  }

  s = s.replace(
    '    const isUnverifiedLocked = is_unverified_locked === true;',
    `    const isUnverifiedLocked = is_unverified_locked === true;
    const isMarkazOrder = order.is_markaz_order === true || order_items.some(it => Boolean(it.product_details?.markaz_code));
    const isTraxBooked = String(shipment_details.courier_name || '').toLowerCase() === 'trax' && Boolean(shipment_details.tracking_number);
    const canCancelTraxBeforePickup = isTraxBooked && ['order dispatched', 'shipment - booked', 'booked'].includes(currentStatusLower);`
  );

  // Replace Dispatch Card with Smart Split (Trax Auto for Real Suppliers, Manual for Markaz!)
  s = s.replace(
    `                    ) : isOrderProcessing && showSensitiveDetails && (
                        <div className="od-card">
                            <div className="card-header"><Truck size={20} className="icon-green" /><h3>Dispatch This Order</h3></div>
                            <form onSubmit={handleDispatch} className="dispatch-form">
                                <div className="form-input-group">
                                    <label>Courier Service</label>
                                    <CourierDropdown options={COURIER_LIST} selected={selectedCourier} onSelect={setSelectedCourier} />
                                </div>
                                <div className="form-input-group">
                                    <label>Tracking Number</label>
                                    <input type="text" placeholder={getCourierExample(selectedCourier?.code)} value={trackingNumber} onChange={handleTrackingNumberChange} required disabled={!selectedCourier} />
                                    {trackingError && <p className="form-error">{trackingError}</p>}
                                </div>
                                <button type="submit" className="dispatch-submit-btn" disabled={isSubmitting || !selectedCourier || !!trackingError}>
                                    {isSubmitting ? 'Dispatching...' : <><Package size={18} /> Confirm Dispatch</>}
                                </button>
                            </form>
                        </div>
                    )}`,
    `                    ) : isOrderProcessing && showSensitiveDetails && (
                        isMarkazOrder ? (
                            <div className="od-card">
                                <div className="card-header"><Truck size={20} className="icon-green" /><h3>Manual Dispatch (Markaz Order)</h3></div>
                                <form onSubmit={handleDispatch} className="dispatch-form">
                                    <div className="form-input-group">
                                        <label>Courier Service</label>
                                        <CourierDropdown options={COURIER_LIST} selected={selectedCourier} onSelect={setSelectedCourier} />
                                    </div>
                                    <div className="form-input-group">
                                        <label>Tracking Number</label>
                                        <input type="text" placeholder={getCourierExample(selectedCourier?.code)} value={trackingNumber} onChange={handleTrackingNumberChange} required disabled={!selectedCourier} />
                                        {trackingError && <p className="form-error">{trackingError}</p>}
                                    </div>
                                    <button type="submit" className="dispatch-submit-btn" disabled={isSubmitting || !selectedCourier || !!trackingError}>
                                        {isSubmitting ? 'Dispatching...' : <><Package size={18} /> Confirm Dispatch</>}
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <div className="od-card">
                                <div className="card-header"><Truck size={20} className="icon-green" /><h3>Auto-Dispatch via Trax</h3></div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                                        <button type="button" onClick={() => setDispatchMode('pickup')} style={{ padding: '10px 8px', borderRadius: 10, border: dispatchMode === 'pickup' ? '2px solid #10b981' : '1px solid #cbd5e1', background: dispatchMode === 'pickup' ? '#ecfdf5' : '#fff', color: '#0f172a', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>
                                            🏠 Rider Pickup
                                        </button>
                                        <button type="button" onClick={() => setDispatchMode('dropoff')} style={{ padding: '10px 8px', borderRadius: 10, border: dispatchMode === 'dropoff' ? '2px solid #2563eb' : '1px solid #cbd5e1', background: dispatchMode === 'dropoff' ? '#eff6ff' : '#fff', color: '#0f172a', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>
                                            🏢 Self Drop-off
                                        </button>
                                    </div>
                                    <div className="form-input-group">
                                        <label>Delivery Speed</label>
                                        <select value={shippingModeId} onChange={(e) => setShippingModeId(Number(e.target.value))} style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1.5px solid #cbd5e1', fontWeight: 600 }}>
                                            <option value={1}>Rush (Express Overnight)</option>
                                            <option value={2}>Saver Plus (Economy)</option>
                                            <option value={3}>Swift</option>
                                        </select>
                                    </div>
                                    <div className="form-input-group">
                                        <label>Note for Rider (Optional)</label>
                                        <input type="text" value={traxInstructions} onChange={(e) => setTraxInstructions(e.target.value)} placeholder="e.g. Fragile item, call before pickup" />
                                    </div>
                                    <button type="button" onClick={handleTraxBook} disabled={isSubmitting} className="dispatch-submit-btn" style={{ background: '#059669' }}>
                                        {isSubmitting ? 'Booking on Trax...' : <><Package size={18} /> Book & Dispatch via Trax</>}
                                    </button>
                                    <small style={{ color: '#64748b', fontSize: 11, textAlign: 'center' }}>
                                        Tracking ID & Air Waybill PDF will be generated automatically. COD settles directly via SJ10.
                                    </small>
                                </div>
                            </div>
                        )
                    )}`
  );

  // Add Print Air Waybill + Live Charges + Cancel Before Pickup inside Tracking Info card!
  s = s.replace(
    `                                {isTrackable && (
                                    <button className="track-order-btn-detail" onClick={() => navigate(\`/orders/track/\${orderId}\`)}>
                                        <Truck size={16} /> Track Order
                                    </button>
                                )}`,
    `                                {isTrackable && (
                                    <button className="track-order-btn-detail" onClick={() => navigate(\`/orders/track/\${orderId}\`)}>
                                        <Truck size={16} /> Track Order
                                    </button>
                                )}
                                {isTraxBooked && (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
                                        <button type="button" onClick={() => supplierService.downloadTraxAirWaybill(shipment_details.id)} style={{ width: '100%', padding: '10px', borderRadius: 10, border: '1.5px solid #2563eb', background: '#eff6ff', color: '#1d4ed8', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                                            <Printer size={15} /> Print Trax Air Waybill (PDF)
                                        </button>
                                        <button type="button" onClick={handleViewTraxCharges} disabled={loadingCharges} style={{ width: '100%', padding: '9px', borderRadius: 10, border: '1px solid #cbd5e1', background: '#f8fafc', color: '#334155', fontWeight: 700, fontSize: 12.5, cursor: 'pointer' }}>
                                            {loadingCharges ? 'Loading Trax Charges...' : 'View Live Trax Charges'}
                                        </button>
                                        {traxCharges && (
                                            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 12, color: '#334155' }}>
                                                <div>Weight Charges: <strong>PKR {traxCharges.weight_charges}</strong></div>
                                                <div>Fuel Surcharge: <strong>PKR {traxCharges.fuel_surcharge}</strong></div>
                                                <div>GST: <strong>PKR {traxCharges.gst}</strong></div>
                                                <div>Total Courier Fee: <strong>PKR {traxCharges.total_charges}</strong></div>
                                            </div>
                                        )}
                                        {canCancelTraxBeforePickup && (
                                            <button type="button" onClick={handleTraxCancel} disabled={isSubmitting} style={{ width: '100%', padding: '10px', borderRadius: 10, border: '1.5px solid #fecaca', background: '#fef2f2', color: '#dc2626', fontWeight: 700, cursor: 'pointer', fontSize: 12.5 }}>
                                                Cancel Trax Booking (Before Pickup)
                                            </button>
                                        )}
                                    </div>
                                )}`
  );

  return s;
});

console.log('\n✅ STEP 4B DONE! Rebuild / redeploy sj10-supplier-frontend.');