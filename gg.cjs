// Step 1C: sj10-supplier-frontend — Variant Chips on OrderCard & OrderDetailsPage + Exact Coupon Discount Line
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
console.log('  STEP 1C: SUPPLIER REACT WEB (VARIANTS & TOTALS)');
console.log('====================================================');

// 1. OrderCard.js -> Show exact Color / Size variant pill!
patchFile('src/components/OrderCard.js', (s) => {
  s = s.replace(
    `    const mainItem = order_items[0];
    if (!mainItem) return null;`,
    `    const mainItem = order_items[0];
    if (!mainItem) return null;

    let mainOpts = {};
    try {
        mainOpts = typeof mainItem.options === 'string' ? JSON.parse(mainItem.options) : (mainItem.options || {});
    } catch (_) { mainOpts = {}; }
    const variantColor = mainOpts.color && mainOpts.color !== 'null' ? mainOpts.color : null;
    const variantSize = mainOpts.size && mainOpts.size !== 'null' ? mainOpts.size : null;`
  );

  s = s.replace(
    `                            <p className="prod-qty">Qty: {mainItem.quantity}{order_items.length > 1 ? \` (+\${order_items.length - 1} more)\` : ''}</p>`,
    `                            <p className="prod-qty">Qty: {mainItem.quantity}{order_items.length > 1 ? \` (+\${order_items.length - 1} more)\` : ''}</p>
                            {(variantColor || variantSize) && (
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '5px' }}>
                                    {variantColor && (
                                        <span style={{ fontSize: '11px', fontWeight: 700, background: '#f1f5f9', color: '#334155', padding: '2px 8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                                            Color: {variantColor}
                                        </span>
                                    )}
                                    {variantSize && (
                                        <span style={{ fontSize: '11px', fontWeight: 700, background: '#eff6ff', color: '#1d4ed8', padding: '2px 8px', borderRadius: '6px', border: '1px solid #bfdbfe' }}>
                                            Size: {variantSize}
                                        </span>
                                    )}
                                </div>
                            )}`
  );

  return s;
});

// 2. OrderDetailsPage.js -> Filter internal option keys + show clean variant pills + Coupon Discount row!
patchFile('src/pages/OrderDetailsPage.js', (s) => {
  s = s.replace(
    `    const DB_GRAND_TOTAL = parseFloat(order_details.total_price) || 0;
    const DB_DELIVERY_FEE = parseFloat(order_details.total_delivery_charge) || 0;`,
    `    const DB_GRAND_TOTAL = parseFloat(order_details.total_price) || 0;
    const DB_DELIVERY_FEE = parseFloat(order_details.total_delivery_charge) || 0;
    const DB_DISCOUNT = parseFloat(shipment_details.package_discount ?? order_details.discount_amount ?? 0) || 0;`
  );

  s = s.replace(
    `                                                {Object.keys(options).length > 0 && Object.entries(options).map(([key, value]) => (
                                                    <span key={key}>{key.charAt(0).toUpperCase() + key.slice(1)}: <strong>{String(value)}</strong></span>
                                                ))}`,
    `                                                {Object.keys(options).length > 0 && (
                                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                                                        {Object.entries(options)
                                                            .filter(([key, value]) => !['variant_id', 'variant_image', 'variant_sku', 'image', 'profit', 'price', 'productId', 'commission', 'is_resell'].includes(key) && value !== null && value !== undefined && String(value).trim() !== '' && String(value) !== 'null')
                                                            .map(([key, value]) => (
                                                                <span key={key} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11.5px', fontWeight: 700, background: key === 'size' ? '#eff6ff' : '#f1f5f9', color: key === 'size' ? '#1d4ed8' : '#0f172a', padding: '3px 9px', borderRadius: '6px', border: key === 'size' ? '1px solid #bfdbfe' : '1px solid #cbd5e1' }}>
                                                                    {key.charAt(0).toUpperCase() + key.slice(1)}: {String(value)}
                                                                </span>
                                                            ))}
                                                    </div>
                                                )}`
  );

  s = s.replace(
    `                            <div className="summary-row"><span>SJ10 Fee (Commission)</span><span>+ PKR {dbTotals.commission.toLocaleString()}</span></div>
                            <div className="summary-row total"><span>Customer Payable (Grand Total)</span><span>PKR {DB_GRAND_TOTAL.toLocaleString()}</span></div>`,
    `                            <div className="summary-row"><span>SJ10 Fee (Commission)</span><span>+ PKR {dbTotals.commission.toLocaleString()}</span></div>
                            {DB_DISCOUNT > 0 && (
                                <div className="summary-row" style={{ color: '#dc2626' }}>
                                    <span>Coupon Discount</span>
                                    <span>- PKR {DB_DISCOUNT.toLocaleString()}</span>
                                </div>
                            )}
                            <div className="summary-row total"><span>Customer Payable (Grand Total)</span><span>PKR {DB_GRAND_TOTAL.toLocaleString()}</span></div>`
  );

  return s;
});

console.log('\n✅ STEP 1C DONE! Rebuild / redeploy sj10-supplier-frontend.');