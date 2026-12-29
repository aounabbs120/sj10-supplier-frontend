// Fix: Stop 403 VERIFICATION_REQUIRED from logging out supplier & show sleek Verification Required modal across ALL pages!
// Run inside: sj10-supplier-frontend -> node gg.cjs

const fs = require('fs');
const path = require('path');

const filePath = path.join(process.cwd(), 'src', 'services', 'supplierService.js');
if (!fs.existsSync(filePath)) {
  console.error('❌ src/services/supplierService.js not found!');
  process.exit(1);
}

let s = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');

const oldInterceptor = `api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && (error.response.status === 401 || error.response.status === 403) && error.response.data.type !== 'ACCESS_DENIED_DEBT') {
            authService.logout();
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);`;

const newInterceptor = `// Sleek global modal so unverified suppliers NEVER get logged out on Promotions/Reviews/etc.
const showVerificationRequiredModal = (msg, isBlocked = false) => {
    if (typeof document === 'undefined') return;
    if (document.getElementById('sj10-verify-lock-modal')) return;
    if (window.location.pathname === '/verification-center') return;

    const overlay = document.createElement('div');
    overlay.id = 'sj10-verify-lock-modal';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.65);backdrop-filter:blur(4px);z-index:999999;display:flex;align-items:center;justify-content:center;padding:16px;';

    const title = isBlocked ? 'Account Restricted' : 'Verification Required';
    const accent = isBlocked ? '#dc2626' : '#d97706';
    const btnHtml = isBlocked
        ? '<button id="sj10-vl-dash" style="flex:1;padding:12px;border:none;border-radius:10px;background:#0f172a;color:#fff;font-weight:700;cursor:pointer;">Back to Dashboard</button>'
        : '<button id="sj10-vl-dash" style="flex:1;padding:12px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;color:#334155;font-weight:700;cursor:pointer;">Dashboard</button>' +
          '<button id="sj10-vl-go" style="flex:1.4;padding:12px;border:none;border-radius:10px;background:#d97706;color:#fff;font-weight:800;cursor:pointer;">Verify Account →</button>';

    overlay.innerHTML = \`
      <div style="background:#fff;width:100%;max-width:410px;border-radius:20px;padding:26px 22px;text-align:center;box-shadow:0 25px 50px -12px rgba(0,0,0,0.25);font-family:system-ui,-apple-system,sans-serif;">
        <div style="width:56px;height:56px;border-radius:50%;background:\${accent}1a;color:\${accent};display:flex;align-items:center;justify-content:center;margin:0 auto 14px;font-size:26px;">🔒</div>
        <h2 style="margin:0 0 8px;font-size:19px;font-weight:800;color:#0f172a;">\${title}</h2>
        <p style="margin:0 0 20px;font-size:13.5px;color:#475569;line-height:1.5;">\${msg || 'Please verify your CNIC & Bank Proof in Verification Center to unlock this feature.'}</p>
        <div style="display:flex;gap:10px;">\${btnHtml}</div>
      </div>
    \`;

    document.body.appendChild(overlay);
    const goBtn = document.getElementById('sj10-vl-go');
    if (goBtn) goBtn.onclick = () => { overlay.remove(); window.location.href = '/verification-center'; };
    const dashBtn = document.getElementById('sj10-vl-dash');
    if (dashBtn) dashBtn.onclick = () => { overlay.remove(); window.location.href = '/dashboard'; };
};

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const data = error.response?.data || {};
        const code = data.code || '';
        const type = data.type || '';
        const msg = String(data.message || '');

        if (status === 403 && (code === 'VERIFICATION_REQUIRED' || code === 'ACCOUNT_BLOCKED')) {
            showVerificationRequiredModal(msg, code === 'ACCOUNT_BLOCKED');
            return Promise.reject(error);
        }

        if (status === 403 && type === 'ACCESS_DENIED_DEBT') {
            return Promise.reject(error);
        }

        const isAuthTokenError = status === 401 || (status === 403 && /invalid|expired|token|access denied/i.test(msg));
        if (isAuthTokenError) {
            authService.logout();
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);`;

if (!s.includes(oldInterceptor)) {
  console.log('  [SKIP] Interceptor already patched or modified.');
} else {
  s = s.replace(oldInterceptor, newInterceptor);
  fs.writeFileSync(filePath, s, 'utf8');
  console.log('  [OK]   src/services/supplierService.js patched!');
}