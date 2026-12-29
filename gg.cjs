// Step 3C: sj10-supplier-frontend
// Shows "Verify CNIC & Bank Proof" overlay on Orders & OrderDetailsPage when backend sends is_unverified_locked = true!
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
console.log('  STEP 3C: SUPPLIER WEB UNVERIFIED BLUR SHIELD');
console.log('====================================================');

// 1. OrderCard.js -> Show Verify Account banner if is_unverified_locked
patchFile('src/components/OrderCard.js', (s) => {
  s = s.replace(
    "    const isCardLocked = isAccountLocked && (shipment_details.current_status || '').toLowerCase() === 'processing';",
    `    const isUnverifiedLocked = order.is_unverified_locked === true;
    const isCardLocked = isAccountLocked && (shipment_details.current_status || '').toLowerCase() === 'processing';`
  );
  s = s.replace(
    `                            {cancellationReason && (`,
    `                            {isUnverifiedLocked && (
                                <div style={{ fontSize: '11px', color: '#b45309', background: '#fffbeb', border: '1px solid #fde68a', padding: '4px 8px', borderRadius: '6px', fontWeight: 700, marginTop: '5px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                    <Lock size={11} /> Customer details locked — Verify CNIC & Bank Proof
                                </div>
                            )}
                            {cancellationReason && (`
  );
  return s;
});

// 2. OrderDetailsPage.js -> Blur Shipping Details & Lock Dispatch with "Verify Account" button!
patchFile('src/pages/OrderDetailsPage.js', (s) => {
  s = s.replace(
    `    const { order_details = {}, order_items = [], shipment_details = {}, is_locked, unpaid_commission } = order;
    const isOrderNew = shipment_details.is_seen === 0;
    const isAccountLocked = is_locked || false;`,
    `    const { order_details = {}, order_items = [], shipment_details = {}, is_locked, is_unverified_locked, unpaid_commission } = order;
    const isOrderNew = shipment_details.is_seen === 0;
    const isAccountLocked = is_locked || false;
    const isUnverifiedLocked = is_unverified_locked === true;`
  );
  s = s.replace(
    '    const showSensitiveDetails = (!isAccountLocked || !isOrderProcessing) && !isPendingWhatsApp;',
    '    const showSensitiveDetails = !isUnverifiedLocked && (!isAccountLocked || !isOrderProcessing) && !isPendingWhatsApp;'
  );
  s = s.replace(
    `                        {!isPendingWhatsApp && !showSensitiveDetails && (
                            <div className="unlock-overlay" onClick={() => setIsPaymentModalOpen(true)}>
                                <Lock size={24} />
                                <span>Unlock to View Address</span>
                            </div>
                        )}`,
    `                        {!isPendingWhatsApp && !showSensitiveDetails && (
                            isUnverifiedLocked ? (
                                <div className="unlock-overlay" onClick={() => navigate('/verification-center')}>
                                    <Lock size={24} color="#d97706" />
                                    <span style={{ color: '#92400e' }}>Verify CNIC & Bank Proof to Unlock</span>
                                    <small style={{ color: '#b45309', fontSize: 11.5 }}>Tap to open Verification Center →</small>
                                </div>
                            ) : (
                                <div className="unlock-overlay" onClick={() => setIsPaymentModalOpen(true)}>
                                    <Lock size={24} />
                                    <span>Unlock to View Address</span>
                                </div>
                            )
                        )}`
  );
  s = s.replace(
    `                    {isPendingWhatsApp ? (`,
    `                    {isUnverifiedLocked ? (
                        <div className="od-card dispatch-locked-card" style={{ borderLeft: '4px solid #d97706' }}>
                            <div className="card-header">
                                <Lock size={20} color="#d97706" />
                                <h3>Verification Required</h3>
                            </div>
                            <div className="unconfirmed-dispatch-notice">
                                <p>Customer phone, address and dispatch controls stay locked until your CNIC & Bank Proof are verified by SJ10 Admin.</p>
                                <button
                                    onClick={() => navigate('/verification-center')}
                                    style={{ marginTop: 10, background: '#d97706', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}
                                >
                                    Go to Verification Center →
                                </button>
                            </div>
                        </div>
                    ) : isPendingWhatsApp ? (`
  );
  return s;
});

console.log('\n✅ STEP 3C DONE! Rebuild / redeploy sj10-supplier-frontend.');