// src/services/supplierService.js
import axios from 'axios';
import authService from './authService';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4007';
const UPLOAD_API_URL = process.env.REACT_APP_UPLOAD_API_URL || 'http://localhost:4000';

const api = axios.create({
    baseURL: `${API_BASE_URL}/api`,
    headers: { 'Content-Type': 'application/json' },
});

const genericGet = async (url) => (await api.get(url)).data;

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('supplierToken');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Sleek global modal so unverified suppliers NEVER get logged out on Promotions/Reviews/etc.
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

    overlay.innerHTML = `
      <div style="background:#fff;width:100%;max-width:410px;border-radius:20px;padding:26px 22px;text-align:center;box-shadow:0 25px 50px -12px rgba(0,0,0,0.25);font-family:system-ui,-apple-system,sans-serif;">
        <div style="width:56px;height:56px;border-radius:50%;background:${accent}1a;color:${accent};display:flex;align-items:center;justify-content:center;margin:0 auto 14px;font-size:26px;">🔒</div>
        <h2 style="margin:0 0 8px;font-size:19px;font-weight:800;color:#0f172a;">${title}</h2>
        <p style="margin:0 0 20px;font-size:13.5px;color:#475569;line-height:1.5;">${msg || 'Please verify your CNIC & Bank Proof in Verification Center to unlock this feature.'}</p>
        <div style="display:flex;gap:10px;">${btnHtml}</div>
      </div>
    `;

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
);

const supplierService = {
    getDashboardStats: (range = 'WEEK', chartOnly = false) => api.get(`/suppliers/dashboard-stats?range=${range}&chartOnly=${chartOnly}`).then(res => res.data),
    getMyProfile: async () => (await api.get('/suppliers/profile')).data,
    updateMyProfile: async (profileData) => (await api.put('/suppliers/profile', profileData)).data,
    getMyProducts: async () => (await api.get('/suppliers/products')).data,
    getProductById: async (productId) => (await api.get(`/suppliers/products/${productId}`)).data,
    createProduct: async (productData) => (await api.post('/suppliers/products', productData)).data,
    updateProduct: async (productId, productData) => (await api.put(`/suppliers/products/${productId}`, productData)).data,
    
    // Single delete endpoint
    deleteProduct: async (productId, shardKey) => (await api.delete(`/suppliers/products/${productId}`, { data: { shardKey } })).data,
    
    // Bulk delete endpoint integration
    bulkDeleteProducts: async (productsArray) => (await api.post('/suppliers/products/bulk-delete', { products: productsArray })).data,

    getCategories: async () => (await api.get('/suppliers/categories')).data,
    addVariantsInBatch: async (productId, variantsArray) => (await api.post(`/suppliers/products/${productId}/variants/batch`, { variants: variantsArray })).data,
    
    uploadFiles: async (formData) => (await axios.post(`${UPLOAD_API_URL}/api/upload`, formData, { headers: { 'Content-Type': 'multipart/form-data', 'Authorization': `Bearer ${localStorage.getItem('supplierToken')}` }})).data,
    uploadVideo: async (formData) => (await axios.post(`${UPLOAD_API_URL}/api/upload-video`, formData, { headers: { 'Content-Type': 'multipart/form-data', 'Authorization': `Bearer ${localStorage.getItem('supplierToken')}` }})).data,

    getMyOrders: async () => (await api.get('/orders')).data,
    getMyOrderDetails: async (orderId) => (await api.get(`/orders/${orderId}`)).data,
    addTrackingToShipment: async (shipmentId, trackingData) => (await api.put(`/orders/shipments/${shipmentId}/track`, trackingData)).data,
    payCommission: async (orderId) => (await api.post('/orders/pay-commission', { orderId })).data,
    
    submitCommissionProof: async (formData) => (await api.post('/payments/proof/commission', formData, { headers: { 'Content-Type': 'multipart/form-data' }})).data,
    submitPromotionProof: async (formData) => (await api.post('/payments/proof/promotion', formData, { headers: { 'Content-Type': 'multipart/form-data' }})).data,

    getMyFollowers: async () => (await api.get('/social/followers')).data,
    getNotificationHistory: async () => (await api.get('/notifications')).data,
    markNotificationsRead: async () => (await api.put('/notifications/read')).data,
    getMyReviews: async () => (await api.get('/reviews')).data,
    getMyPromotions: async () => (await api.get('/promotions')).data,
    getPromotionPricing: async () => (await api.get('/promotions/pricing')).data,
    
    // ✅ NEW: Endpoint for Infinite Scroll & Oracle Search in Promotions!
    getProductsForPromotionSelect: async (page = 1, search = '') => 
        (await api.get(`/promotions/select-products?page=${page}&search=${search}`)).data,
    
    requestPromotion: async (promotionData) => (await api.post('/promotions/request', promotionData)).data,
    getPromotionById: async (promotionId) => (await api.get(`/promotions/${promotionId}`)).data,
    submitVerificationDocuments: async (docUrls) => (await api.post(`/verification/submit`, docUrls)).data,
    getMyProductsPaginated: async (page = 1, search = '', status = 'all') => 
        (await api.get(`/suppliers/products/paginated?page=${page}&search=${search}&status=${status}`)).data,
    getVapidPublicKey: async () => (await api.get('/suppliers/vapid-public-key')).data,
    saveSubscription: async (subscription) => (await api.post('/suppliers/subscribe', { subscription })).data,
    genericGet,
    markOrderAsSeen: async (orderId) => (await api.put(`/orders/${orderId}/seen`)).data,
    // supplierService.js ke andar:
cancelOrderBySupplier: async (orderId, reason) => (await api.put(`/orders/${orderId}/cancel`, { reason })).data,
cancelSingleItem: async (orderId, itemId, reason) => (await api.put(`/orders/${orderId}/items/${itemId}/cancel`, { reason })).data,
    // 🟢 Trax (Sonic) Auto-Dispatch APIs
    bookTraxShipment: async (shipmentId, payload) => (await api.post(`/orders/trax/book/${shipmentId}`, payload)).data,
    cancelTraxShipment: async (shipmentId, reason) => (await api.post(`/orders/trax/cancel/${shipmentId}`, { reason })).data,
    getTraxCharges: async (shipmentId) => (await api.get(`/orders/trax/charges/${shipmentId}`)).data,
    downloadTraxAirWaybill: async (shipmentId) => {
        const res = await api.get(`/orders/trax/air-waybill/${shipmentId}`, { responseType: 'blob' });
        const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
        window.open(url, '_blank', 'noopener,noreferrer');
    },
};

export default supplierService;