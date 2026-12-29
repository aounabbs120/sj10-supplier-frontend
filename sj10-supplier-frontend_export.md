# 📦 PROJECT EXPORT: sj10-supplier-frontend
- **Export Date:** 29/12/2026, 8:40:35 pm- **Selected Files:** 18- **Total Lines:** 3,334- **Estimated AI Tokens:** ~31,741
## 🌳 PROJECT STRUCTURE
```text
sj10-supplier-frontend/
├── src/
│   ├── components/
│   │   ├── OrderCard.js
│   │   ├── OrderDetailModal.js
│   │   ├── PaymentModal.css
│   │   └── PaymentModal.js
│   ├── layout/
│   │   ├── Layout.css
│   │   └── MainLayout.js
│   ├── pages/
│   │   ├── OrderDetailsPage.css
│   │   ├── OrderDetailsPage.js
│   │   ├── Orders.css
│   │   └── Orders.js
│   ├── services/
│   │   ├── authService.js
│   │   ├── chatService.js
│   │   └── supplierService.js
│   ├── App.css
│   └── App.js
├── .gitignore
├── package.json
└── README.md
```
## 📄 SOURCE FILES
### 📁 `.gitignore`
```
# See https://help.github.com/articles/ignoring-files/ for more about ignoring files.

# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage
.env
# production
/build

# misc
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local

npm-debug.log*
yarn-debug.log*
yarn-error.log*

```

### 📁 `package.json`
```json
{
  "name": "sj10-supplier-frontend",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "@greatsumini/react-facebook-login": "^3.4.0",
    "@react-oauth/google": "^0.13.4",
    "@supabase/supabase-js": "^2.87.1",
    "@testing-library/dom": "^10.4.1",
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.0",
    "@testing-library/user-event": "^13.5.0",
    "ably": "^2.15.0",
    "axios": "^1.13.2",
    "browser-image-compression": "^2.0.2",
    "chart.js": "^4.5.1",
    "framer-motion": "^12.33.0",
    "helmet": "^8.2.0",
    "html2canvas": "^1.4.1",
    "jwt-decode": "^4.0.0",
    "lucide-react": "^0.562.0",
    "papaparse": "^5.5.3",
    "react": "^19.2.1",
    "react-chartjs-2": "^5.3.1",
    "react-dom": "^19.2.1",
    "react-easy-crop": "^5.5.6",
    "react-helmet-async": "^3.0.0",
    "react-icons": "^5.5.0",
    "react-phone-input-2": "^2.15.1",
    "react-router-dom": "^7.10.1",
    "react-scripts": "5.0.1",
    "sweetalert2": "^11.26.18",
    "swr": "^2.4.1",
    "three": "^0.181.2",
    "vanta": "^0.5.24",
    "web-vitals": "^2.1.4"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app",
      "react-app/jest"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
}

```

### 📁 `README.md`
```markdown
# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

```

### 📁 `src/App.css`
```css
/* --- FIX IS HERE: Styles for the dedicated Vanta background div --- */
.vanta-background {
  position: fixed; /* Fixes it to the entire viewport */
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1; /* Pushes it behind all other content */
}
.loader-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7); /* Dark semi-transparent background */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999; /* Ensures it's on top of all other content */
}
/* This wrapper holds the actual page content (forms, etc.) */
.content-wrapper {
  position: relative;
  z-index: 1; /* Ensures content is on top of the background */
  width: 100%;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

### 📁 `src/App.js`
```javascript
// src/App.js

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import * as THREE from 'three';
import Waves from 'vanta/dist/vanta.waves.min';
import { AnimatePresence } from 'framer-motion';
import { GoogleOAuthProvider } from '@react-oauth/google'; 

import supplierService from './services/supplierService';
import MainLayout from './layout/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';
import NotificationBanner from './components/NotificationBanner';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Tools from './pages/Tools';
import ProductList from './pages/ProductList';
import ProductForm from './pages/ProductForm';
import AccountPage from './pages/AccountPage';
import AccountSettingsPage from './components/AccountSettingsPage';
import SJ10University from './pages/SJ10University';
import VideoPlayer from './pages/VideoPlayer';
import Loader from './components/Loader';
import Orders from './pages/Orders';
import Promotions from './pages/Promotions';
import Reviews from './pages/Reviews';
import PromotionDetail from './pages/PromotionDetail';
import Feedback from './pages/Feedback';
import ShippingPolicy from './pages/ShippingPolicy';
import PrivacyPolicy from './pages/PrivacyPolicy';
import AboutUs from './pages/AboutUs';
import VerificationCenter from './pages/VerificationCenter';
import ForgotPassword from './pages/ForgotPassword';
import VerifyEmail from './pages/VerifyEmail';
import ResetPassword from './pages/ResetPassword';
import InvoicePage from './pages/InvoicePage';
import OrderDetailsPage from './pages/OrderDetailsPage';
import TrackOrderPage from './pages/TrackOrderPage';
import FollowersPage from './pages/FollowersPage';
import CreatePromotion from './pages/CreatePromotion';
import CompleteProfile from './pages/CompleteProfile';
import TermsConditions from './pages/TermsConditions';
import LandingPage from './pages/LandingPage';
import './App.css';

const VantaBackground = () => {
    const vantaRef = React.useRef(null);
    React.useEffect(() => {
        let effect = Waves({ el: vantaRef.current, THREE: THREE, mouseControls: true, touchControls: true, gyroControls: false, minHeight: 200.00, minWidth: 200.00, scale: 1.00, scaleMobile: 1.00, color: 0x3f3d70 });
        return () => { if (effect) effect.destroy(); };
    }, []);
    return <div ref={vantaRef} className="vanta-background"></div>;
};

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const googleClientId = process.env.REACT_APP_GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID_HERE";

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <Router>
        <AppLayout isLoading={isLoading} setIsLoading={setIsLoading} />
      </Router>
    </GoogleOAuthProvider>
  );
}

const AppLayout = ({ isLoading, setIsLoading }) => {
    const location = useLocation();
    const [showNotificationBanner, setShowNotificationBanner] = useState(false);

    // List of public pages for SEO and crawlers
    const publicStaticPages = [
        '/', '/privacy-policy', '/shipping-policy', 
        '/about-us', '/terms-conditions'
    ];

    const isAuthPage = ['/login', '/register', '/forgot-password', '/verify-email']
        .includes(location.pathname) || location.pathname.startsWith('/reset-password');

    const isPublicStaticPage = publicStaticPages.includes(location.pathname);

    useEffect(() => {
        const token = localStorage.getItem('supplierToken');
        if (!token || isAuthPage || isPublicStaticPage) {
            setShowNotificationBanner(false);
            return; 
        }

        const checkNotificationPermission = () => {
            const isSupported = 'Notification' in window && 'serviceWorker' in navigator;
            if (!isSupported) return;
            const hasBeenDismissed = sessionStorage.getItem('notificationBannerDismissed');
            if (Notification.permission === 'default' && !hasBeenDismissed) {
                const timer = setTimeout(() => setShowNotificationBanner(true), 2000);
                return () => clearTimeout(timer);
            }
        };
        checkNotificationPermission();
    }, [isAuthPage, isPublicStaticPage, location.pathname]);

    // 🟢 FIXED: Re-added missing functions
    const handleDismissBanner = () => {
        sessionStorage.setItem('notificationBannerDismissed', 'true');
        setShowNotificationBanner(false);
    };
    
    const handleEnableNotifications = async () => {
        setShowNotificationBanner(false);
        try {
            const permission = await Notification.requestPermission();
            if (permission !== 'granted') {
                alert('Notification permission was denied.');
                return;
            }
            const vapidPublicKey = await supplierService.getVapidPublicKey();
            const registration = await navigator.serviceWorker.ready;
            const subscription = await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: vapidPublicKey
            });
            await supplierService.saveSubscription(subscription);
            alert('✅ Notifications Enabled!');
        } catch (error) {
            console.error("Notification Setup Failed:", error);
            alert('Could not enable notifications.');
        }
    };

    return (
        <>
            {isLoading && (<div className="loader-overlay"><Loader /></div>)}
            {isAuthPage && <VantaBackground />}
            
            <AnimatePresence>
                {showNotificationBanner && (
                    <NotificationBanner 
                        onEnable={handleEnableNotifications}
                        onDismiss={handleDismissBanner}
                    />
                )}
            </AnimatePresence>
            
            <div className={isAuthPage ? "auth-content-wrapper" : (isPublicStaticPage ? "public-content-wrapper" : "main-content-wrapper")}>
                <Routes>
                    {/* 🟢 PUBLIC ROUTES (SEO Optimized & Crawlable) */}
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicy setIsLoading={setIsLoading} />} />
                    <Route path="/shipping-policy" element={<ShippingPolicy setIsLoading={setIsLoading} />} />
                    <Route path="/terms-conditions" element={<TermsConditions setIsLoading={setIsLoading} />} />
                    <Route path="/about-us" element={<AboutUs setIsLoading={setIsLoading} />} />

                    {/* AUTH ROUTES */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/complete-profile" element={<CompleteProfile />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/verify-email" element={<VerifyEmail />} />
                    <Route path="/reset-password" element={<ResetPassword />} />

                    {/* 🔴 PROTECTED ROUTES */}
                    <Route element={<ProtectedRoute />}>
                        <Route element={<MainLayout />}>
                            <Route path="/dashboard" element={<Dashboard setIsLoading={setIsLoading} />} />
                            <Route path="/tools" element={<Tools setIsLoading={setIsLoading} />} />
                            <Route path="/reviews" element={<Reviews setIsLoading={setIsLoading} />} />
                            <Route path="/promotions" element={<Promotions setIsLoading={setIsLoading} />} />
                            <Route path="/promotions/:promotionId" element={<PromotionDetail setIsLoading={setIsLoading} />} />
                            <Route path="/products" element={<ProductList setIsLoading={setIsLoading} />} />
                            <Route path="/products/add" element={<ProductForm setIsLoading={setIsLoading} />} />
                            <Route path="/products/edit/:productId" element={<ProductForm setIsLoading={setIsLoading} />} />
                            <Route path="/orders" element={<Orders setIsLoading={setIsLoading} />} />
                            <Route path="/orders/:orderId" element={<OrderDetailsPage setIsLoading={setIsLoading} />} />
                            <Route path="/orders/invoice" element={<InvoicePage />} />
                            <Route path="/account" element={<AccountPage />} />
                            <Route path="/account-settings" element={<AccountSettingsPage />} />
                            <Route path="/feedback" element={<Feedback setIsLoading={setIsLoading} />} />
                            <Route path="/verification-center" element={<VerificationCenter setIsLoading={setIsLoading} />} />
                            <Route path="/sj10-university" element={<SJ10University setIsLoading={setIsLoading} />} />
                            <Route path="/orders/track/:orderId" element={<TrackOrderPage setIsLoading={setIsLoading} />} />
                            <Route path="/followers" element={<FollowersPage />} />
                            <Route path="/promotions/create" element={<CreatePromotion />} />
                            <Route path="/sj10-university/:videoId" element={<VideoPlayer setIsLoading={setIsLoading} />} />
                        </Route>
                    </Route>
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </div>
        </>
    );
};

export default App;
```

### 📁 `src/components/OrderCard.js`
```javascript
// src/components/OrderCard.js
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Printer, Truck, ChevronRight, Clock, AlertCircle, Store, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import PaymentModal from './PaymentModal';
import supplierService from '../services/supplierService';

const OrderCard = ({ order, isAccountLocked, unpaidAmount, isNew }) => {
    const navigate = useNavigate();
    const { order_details = {}, order_items = [], shipment_details = {} } = order;
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

    const isPendingWhatsApp =
        order_details.confirmation_status === 'pending_whatsapp' ||
        order_details.is_pending_whatsapp === true;

    const cancellationReason =
        shipment_details.cancellation_reason ||
        order_details.cancellation_reason ||
        null;

    const isReseller = order_details.is_reseller === true || order_details.is_reseller === 1;
    const resellerBrand = order_details.reseller_brand_name || order_details.reseller_name || 'Reseller Partner';
    const resellerName = order_details.reseller_name || resellerBrand;
    const resellerProfit = useMemo(() => {
        if (order_details.total_reseller_profit !== undefined && order_details.total_reseller_profit !== null) {
            return parseFloat(order_details.total_reseller_profit) || 0;
        }
        return order_items
            .filter(i => i.commission_status !== 'cancelled')
            .reduce((sum, i) => sum + ((parseFloat(i.profit) || 0) * (Number(i.quantity) || 1)), 0);
    }, [order_details.total_reseller_profit, order_items]);

    const isTrackable = useMemo(() => {
        if (!shipment_details || !shipment_details.current_status || isPendingWhatsApp) return false;
        const status = shipment_details.current_status.toLowerCase().replace(/\s/g, '');
        const trackableStatuses = [
            'orderdispatched', 'intransit', 'outfordelivery', 'failedattempt',
            'shipped', 'booked', 'arrivalatdestination', 'arrivalatorigin'
        ];
        if (trackableStatuses.includes(status)) return true;
        if (status === 'delivered') {
            const deliveryDate = new Date(shipment_details.updated_at || shipment_details.created_at);
            const twoDaysLater = new Date(deliveryDate.getTime() + 2 * 24 * 60 * 60 * 1000);
            return new Date() < twoDaysLater;
        }
        if (status.includes('return')) return true;
        return false;
    }, [shipment_details, isPendingWhatsApp]);

    const mainItem = order_items[0];
    if (!mainItem) return null;

    const isCardLocked = isAccountLocked && (shipment_details.current_status || '').toLowerCase() === 'processing';
    const product = mainItem.product_details || {};
    const finalPrice = order_details.total_price || 0;

    const handleViewDetails = () => {
        if (isNew) {
            supplierService.markOrderAsSeen(order_details.id).catch(console.error);
        }
        navigate(`/orders/${order_details.id}`);
    };

    const handleUnlockClick = (e) => { e.stopPropagation(); setIsPaymentModalOpen(true); };
    const handlePrintInvoice = (e) => { e.stopPropagation(); navigate('/orders/invoice', { state: { order } }); };
    const handleTrackOrder = (e) => { e.stopPropagation(); navigate(`/orders/track/${order_details.id}`); };

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
    };

    return (
        <>
            <motion.div
                className={`sj10-order-card ${isNew ? 'is-new' : ''} ${isPendingWhatsApp ? 'is-pending-wa' : ''} ${isReseller ? 'is-reseller-order' : ''}`}
                variants={cardVariants}
                layoutId={`order-${order_details.id}`}
            >
                <div className="card-content-wrapper" onClick={isCardLocked ? null : handleViewDetails}>
                    <div className="card-header-bar">
                        <div className="order-number-group">
                            <span style={{ fontWeight: 700, color: '#0f172a' }}>
                                #{order_details.id.substring(0, 8).toUpperCase()}
                            </span>
                            {isNew && <span className="new-tag">NEW</span>}
                            {isReseller && (
                                <span className="reseller-order-badge">
                                    <Store size={11} /> Reseller Order
                                </span>
                            )}
                            {isPendingWhatsApp && (
                                <span className="unconfirmed-badge">
                                    <Clock size={11} /> Awaiting Confirmation
                                </span>
                            )}
                        </div>
                        <span className="date-display">
                            {new Date(order_details.created_at).toLocaleDateString()}
                        </span>
                    </div>

                    <div className="card-body-flex">
                        <div className="product-thumb">
                            <img src={product.image || 'https://via.placeholder.com/80'} alt={product.title} />
                        </div>

                        <div className="product-info-col">
                            <h4 className="prod-title">{product.title || 'Product Not Found'}</h4>
                            <p className="prod-qty">Qty: {mainItem.quantity}{order_items.length > 1 ? ` (+${order_items.length - 1} more)` : ''}</p>

                            {isReseller && (
                                <div className="reseller-info-tag">
                                    Reseller: <strong>{resellerName}</strong>{resellerBrand && resellerBrand !== resellerName ? ` (${resellerBrand})` : ''}
                                </div>
                            )}

                            {cancellationReason && (
                                <div style={{ fontSize: '11px', color: '#dc2626', fontWeight: 600, marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <AlertCircle size={12} /> Reason: {cancellationReason}
                                </div>
                            )}
                        </div>

                        <div className="status-container">
                            {isPendingWhatsApp ? (
                                <span className="status-label status-pending-wa">
                                    Awaiting WhatsApp Reply
                                </span>
                            ) : (
                                <span className={`status-label status-${(shipment_details.current_status || 'processing').replace(/\s/g, '')}`}>
                                    {(shipment_details.current_status || 'Processing').replace(/_/g, ' ')}
                                </span>
                            )}
                        </div>

                        <div className="price-col">
                            <span className="price-label">Total Bill</span>
                            <span className="price-total">PKR {Number(finalPrice).toLocaleString()}</span>
                            {isReseller && resellerProfit > 0 && (
                                <span className="reseller-profit-tag">
                                    <TrendingUp size={11} /> Profit: +PKR {Math.round(resellerProfit).toLocaleString()}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="card-footer-actions">
                        {isTrackable && !isCardLocked && (
                            <button className="action-btn track" onClick={handleTrackOrder}>
                                <Truck size={16} /> Track
                            </button>
                        )}

                        <button
                            className="action-btn secondary"
                            onClick={handlePrintInvoice}
                            title={isPendingWhatsApp ? "Order is not confirmed yet" : "Print Invoice"}
                        >
                            <Printer size={16} /> Print
                        </button>

                        <button className="action-btn primary" onClick={handleViewDetails}>
                            View Details <ChevronRight size={16} />
                        </button>
                    </div>
                </div>

                {isCardLocked && (
                    <motion.div
                        className="locked-card-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <div className="locked-card-content">
                            <Lock size={20} className="text-red-500" />
                            <span>Account Restricted</span>
                        </div>
                        <button className="unlock-overlay-btn" onClick={handleUnlockClick}>
                            Pay PKR {unpaidAmount.toFixed(0)} to Unlock
                        </button>
                    </motion.div>
                )}
            </motion.div>

            {isPaymentModalOpen && (
                <PaymentModal
                    amountDue={unpaidAmount}
                    closeModal={() => setIsPaymentModalOpen(false)}
                />
            )}
        </>
    );
};

export default OrderCard;

```

### 📁 `src/components/OrderDetailModal.js`
```javascript
import React, { useEffect } from 'react';

const OrderDetailModal = ({ onClose }) => {
    useEffect(() => {
        if (onClose) {
            onClose();
        }
    }, [onClose]);

    // This component is now replaced by the full OrderDetailsPage.
    // Return null to ensure it never renders.
    return null;
};

export default OrderDetailModal;
```

### 📁 `src/components/PaymentModal.css`
```css
/* src/components/PaymentModal.css */

/* --- OVERLAY & MODAL CONTAINER --- */
.modal-overlay {
    position: fixed;
    z-index: 1000;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(15, 23, 42, 0.7);
    backdrop-filter: blur(8px);
    display: flex;
    justify-content: center;
    align-items: center;
    animation: fadeIn 0.3s ease-out;
}

.modal-content {
    background: #ffffff;
    padding: 30px;
    border-radius: 20px;
    width: 90%;
    max-width: 500px;
    position: relative;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    overflow: hidden;
}

/* --- ANIMATIONS --- */
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideUp { from { transform: translateY(50px) scale(0.95); opacity: 0; } to { transform: translateY(0) scale(1); opacity: 1; } }

/* --- HEADER --- */
.modal-header { text-align: center; margin-bottom: 25px; }
.modal-header h2 { margin: 0; color: #1e293b; font-size: 1.5rem; font-weight: 800; }
.sub-text { color: #64748b; font-size: 0.95rem; margin-top: 5px; }
.amount-highlight { color: #dc2626; font-weight: 800; font-size: 1.1rem; }

.close-btn {
    position: absolute;
    top: 15px;
    right: 15px;
    background: #f1f5f9;
    border: none;
    border-radius: 50%;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #64748b;
    cursor: pointer;
    transition: all 0.2s;
}
.close-btn:hover { background: #e2e8f0; color: #0f172a; }

/* --- PAYMENT ACCOUNTS --- */
.accounts-grid {
    display: grid;
    gap: 12px;
    margin-bottom: 25px;
}

.account-card {
    display: flex;
    align-items: center;
    padding: 12px 16px;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    transition: all 0.2s;
}
.account-card:hover { border-color: #cbd5e1; background: #f8fafc; }

.acc-icon-box {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 15px;
    flex-shrink: 0;
    color: white;
    font-weight: bold;
}
.bg-upaisa { background: linear-gradient(135deg, #16a34a, #15803d); }
.bg-jazz { background: linear-gradient(135deg, #dc2626, #991b1b); }

.acc-details { flex-grow: 1; }
.acc-name { display: block; font-size: 0.75rem; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 700; }
.acc-number { display: block; font-size: 1rem; color: #0f172a; font-weight: 600; }
.acc-title { font-size: 0.85rem; color: #64748b; }

/* --- CUSTOM UPLOAD AREA --- */
.upload-container { margin-bottom: 25px; }
.upload-label { display: block; font-weight: 600; color: #334155; margin-bottom: 10px; font-size: 0.9rem; }

.file-drop-zone {
    border: 2px dashed #cbd5e1;
    border-radius: 12px;
    padding: 30px 20px;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s;
    background: #f8fafc;
    position: relative;
}

.file-drop-zone:hover { border-color: #3b82f6; background: #eff6ff; }
.file-drop-zone input { position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }

.upload-placeholder { display: flex; flex-direction: column; align-items: center; gap: 8px; color: #64748b; }
.upload-text { font-size: 0.9rem; }
.upload-sub { font-size: 0.75rem; color: #94a3b8; }
.file-selected { display: flex; align-items: center; justify-content: center; gap: 8px; color: #0f172a; font-weight: 600; background: #e0f2fe; padding: 10px; border-radius: 8px; }

/* --- ACTION BUTTONS --- */
.submit-proof-btn {
    width: 100%;
    background: #0f172a;
    color: white;
    padding: 14px;
    border: none;
    border-radius: 10px;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    transition: background 0.2s;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
}
.submit-proof-btn:hover { background: #1e293b; }
.submit-proof-btn:disabled { background: #cbd5e1; cursor: not-allowed; }

.error-msg { color: #dc2626; font-size: 0.85rem; text-align: center; margin-top: 10px; }

/* --- 🌟 SUCCESS ANIMATION VIEW 🌟 --- */
.success-view {
    text-align: center;
    padding: 20px 10px;
}

/* The Animated Checkmark Circle */
.checkmark-circle {
    width: 80px;
    height: 80px;
    margin: 0 auto 25px auto;
    border-radius: 50%;
    display: block;
    stroke-width: 2;
    stroke: #16a34a;
    stroke-miterlimit: 10;
    box-shadow: inset 0px 0px 0px #16a34a;
    animation: fill .4s ease-in-out .4s forwards, scale .3s ease-in-out .9s both;
    position: relative;
}

/* The Pulsing Ring */
.checkmark-circle::before {
    content: '';
    position: absolute;
    top: -10px; left: -10px; right: -10px; bottom: -10px;
    border: 2px solid #86efac;
    border-radius: 50%;
    animation: pulse-ring 2s infinite;
    z-index: -1;
}

.checkmark-check {
    transform-origin: 50% 50%;
    stroke-dasharray: 48;
    stroke-dashoffset: 48;
    animation: stroke 0.3s cubic-bezier(0.65, 0, 0.45, 1) 0.8s forwards;
}

@keyframes stroke { 100% { stroke-dashoffset: 0; } }
@keyframes scale { 0%, 100% { transform: none; } 50% { transform: scale3d(1.1, 1.1, 1); } }
@keyframes fill { 100% { box-shadow: inset 0px 0px 0px 50px #dcfce7; } }
@keyframes pulse-ring {
    0% { transform: scale(0.8); opacity: 0.5; }
    100% { transform: scale(1.3); opacity: 0; }
}

.success-view h2 { color: #166534; margin: 0 0 10px 0; font-size: 1.6rem; }
.success-view p { color: #475569; line-height: 1.6; font-size: 0.95rem; margin-bottom: 25px; }

.support-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: #64748b;
    font-size: 0.85rem;
    background: #f1f5f9;
    padding: 8px 16px;
    border-radius: 20px;
    margin-top: 15px;
}
```

### 📁 `src/components/PaymentModal.js`
```javascript
import React, { useState } from 'react';
import { X, UploadCloud, Smartphone, Send, Phone, CheckCircle } from 'lucide-react';
import supplierService from '../services/supplierService';
import './PaymentModal.css';

// 1. Added default value for amountDue to prevent crash
// 2. Added support for 'onClose' OR 'closeModal' prop names
const PaymentModal = ({ amountDue = 0, closeModal, onClose }) => {
    const [screenshot, setScreenshot] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState('');

    // Handle different prop names for closing
    const handleCloseFunc = closeModal || onClose;

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setScreenshot(e.target.files[0]);
            setError('');
        }
    };

    const handleSubmit = async () => {
        if (!screenshot) {
            setError('Please upload a screenshot of your payment receipt.');
            return;
        }
        setIsSubmitting(true);
        setError('');
        
        try {
            const formData = new FormData();
            formData.append('screenshot', screenshot);
            formData.append('amount', amountDue);
            
            await supplierService.submitCommissionProof(formData);
            setIsSuccess(true);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to upload proof. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleClose = () => {
        if (isSuccess) {
            window.location.reload(); 
        } else {
            if (handleCloseFunc) handleCloseFunc();
        }
    };

    // Safety check for display
    const displayAmount = (amountDue || 0).toFixed(0);

    return (
        <div className="modal-overlay" onClick={handleClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={handleClose}>
                    <X size={20} />
                </button>

                {!isSuccess ? (
                    <>
                        <div className="modal-header">
                            <h2>Unlock Account</h2>
                            <p className="sub-text">
                                Pay <span className="amount-highlight">PKR {displayAmount}</span> to clear dues.
                            </p>
                        </div>

                        <div className="accounts-grid">
                            <div className="account-card">
                                <div className="acc-icon-box bg-upaisa"><Smartphone size={20}/></div>
                                <div className="acc-details">
                                    <span className="acc-name">Upaisa</span>
                                    <span className="acc-number">0334 8846378</span>
                                    <span className="acc-title">Azher Mehmood</span>
                                </div>
                            </div>
                            <div className="account-card">
                                <div className="acc-icon-box bg-jazz"><Smartphone size={20}/></div>
                                <div className="acc-details">
                                    <span className="acc-name">JazzCash</span>
                                    <span className="acc-number">0349 5643002</span>
                                    <span className="acc-title">Azher Mehmood</span>
                                </div>
                            </div>
                        </div>

                        <div className="upload-container">
                            <label className="upload-label">Payment Proof</label>
                            <div className="file-drop-zone">
                                <input type="file" accept="image/*" onChange={handleFileChange} />
                                {screenshot ? (
                                    <div className="file-selected">
                                        <CheckCircle size={20} color="#059669" />
                                        <span>{screenshot.name.substring(0, 25)}...</span>
                                    </div>
                                ) : (
                                    <div className="upload-placeholder">
                                        <UploadCloud size={32} />
                                        <span className="upload-text">Tap to Upload Screenshot</span>
                                        <span className="upload-sub">Supports JPG, PNG</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {error && <p className="error-msg">{error}</p>}

                        <button 
                            onClick={handleSubmit} 
                            disabled={isSubmitting || !screenshot} 
                            className="submit-proof-btn"
                        >
                            {isSubmitting ? 'Sending...' : <><Send size={18}/> Submit Request</>}
                        </button>
                    </>
                ) : (
                    <div className="success-view">
                        <div className="checkmark-circle">
                            <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                                <circle className="checkmark-circle-stroke" cx="26" cy="26" r="25" fill="none"/>
                                <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                            </svg>
                        </div>
                        <h2>Request Submitted!</h2>
                        <p>
                            Dear Seller, your payment proof has been securely transmitted to the <strong>SJ10 Team</strong>. 
                            <br/><br/>
                            We are currently reviewing your request. Please allow <strong>6 to 12 hours</strong> for verification.
                        </p>
                        <div className="support-link">
                            <Phone size={14} /> Need help? WhatsApp: <strong>0334 8846378</strong>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PaymentModal;
```

### 📁 `src/layout/Layout.css`
```css
/* src/layout/Layout.css */

.main-layout {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background-color: #f3f4f6; /* Global background color */
}

.content-area {
    flex-grow: 1;
    padding: 20px;
    /* IMPORTANT: Add top padding equal to Header height (70px) + some space */
    padding-top: 90px; 
    /* IMPORTANT: Add bottom padding equal to Bottom Nav height (70px) + some space */
    padding-bottom: 90px;
    overflow-y: auto;
}

.bottom-nav {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 70px;
    background-color: #ffffff;
    display: flex;
    justify-content: space-around;
    align-items: center;
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.08);
    border-top: 1px solid #e5e7eb;
    z-index: 1000;
}

/* ... keep existing nav-link styles ... */
.nav-link {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    color: #6b7280;
    flex-grow: 1;
    padding: 8px 0;
    transition: color 0.3s ease;
}

.nav-icon {
    font-size: 24px;
    margin-bottom: 2px;
}

.nav-text {
    font-size: 11px;
    font-weight: 500;
}

.nav-link.active {
    color: #4f46e5;
}
```

### 📁 `src/layout/MainLayout.js`
```javascript
// src/layout/MainLayout.js

import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import TopHeader from '../components/TopHeader'; // Import the new header
import './Layout.css';

const MainLayout = () => {
    return (
        <div className="main-layout">
            {/* 1. Add the Global Header */}
            <TopHeader />

            {/* 2. The Content Area */}
            <main className="content-area">
                <Outlet />
            </main>

           {/* 3. The Bottom Navigation */}
            <nav className="bottom-nav">
                <NavLink to="/dashboard" className="nav-link" onClick={(e) => { if (window.__sj10UnsavedGuard?.('/dashboard')) e.preventDefault(); }}>
                    <span className="nav-icon">🏠</span>
                    <span className="nav-text">Home</span>
                </NavLink>
                <NavLink to="/tools" className="nav-link" onClick={(e) => { if (window.__sj10UnsavedGuard?.('/tools')) e.preventDefault(); }}>
                    <span className="nav-icon">⚙️</span>
                    <span className="nav-text">Tools</span>
                </NavLink>
                <NavLink to="/sj10-university" className="nav-link" onClick={(e) => { if (window.__sj10UnsavedGuard?.('/sj10-university')) e.preventDefault(); }}>
                    <span className="nav-icon">🎓</span>
                    <span className="nav-text">University</span>
                </NavLink>
                <NavLink to="/account" className="nav-link" onClick={(e) => { if (window.__sj10UnsavedGuard?.('/account')) e.preventDefault(); }}>
                    <span className="nav-icon">👤</span>
                    <span className="nav-text">Account</span>
                </NavLink>
            </nav>
        </div>
    );
};

export default MainLayout;
```

### 📁 `src/pages/OrderDetailsPage.css`
```css
/* src/pages/OrderDetailsPage.css */

/* --- LAYOUT & FONT --- */
.order-details-page {
    padding: 20px;
    background-color: #f8fafc;
    min-height: 100vh;
    font-family: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    color: #1e293b;
}

/* 🟢 MATCHING SPLASH LOADER (LIKE TRACK ORDER PAGE) */
.order-loading-container {
    height: 80vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 15px;
    font-family: 'Outfit', sans-serif;
    font-size: 1.1rem;
    color: #64748b;
    font-weight: 600;
}

.loader-logo img {
    width: 60px;
    animation: spin-logo 3.2s linear infinite;
}

@keyframes spin-logo {
    to { transform: rotate(360deg); }
}

.loading-state, .error-state {
    text-align: center;
    padding: 80px 20px;
    font-size: 1.2rem;
    color: #64748b;
    font-weight: 600;
}

/* --- HEADER SECTION --- */
.od-header {
    margin-bottom: 25px;
}
.back-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    background: none;
    border: none;
    color: #64748b;
    font-weight: 600;
    cursor: pointer;
    margin-bottom: 15px;
    padding: 0;
    transition: all 0.2s;
}
.back-btn:hover { 
    color: #4f46e5; 
    transform: translateX(-3px);
}

.od-title-group {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
}
.od-title-group h1 {
    font-size: 1.75rem;
    font-weight: 800;
    color: #0f172a;
    margin: 0;
}
.new-tag-detail {
    background-color: #2563eb;
    color: white;
    padding: 4px 10px;
    font-size: 0.75rem;
    border-radius: 12px;
    font-weight: bold;
    animation: pulse 2s infinite;
}
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }

.status-badge-lg { padding: 5px 14px; border-radius: 20px; font-size: 0.8rem; font-weight: 700; text-transform: capitalize; }
.status-processing { background-color: #fef9c3; color: #a16207; }

.od-meta { margin-top: 12px; color: #64748b; font-size: 0.85rem; display: flex; align-items: center; gap: 20px; }
.print-btn { 
    background: white; 
    border: 1px solid #cbd5e1; 
    color: #475569; 
    cursor: pointer; 
    display: flex; 
    align-items: center; 
    gap: 6px; 
    font-size: 0.8rem; 
    font-weight: 600;
    padding: 6px 12px;
    border-radius: 8px;
    transition: all 0.2s;
}

.print-btn:hover {
    border-color: #4f46e5;
    color: #4f46e5;
    background-color: #f5f3ff;
}

/* --- GRID LAYOUT --- */
.od-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 25px; }

/* --- CARD STYLES --- */
.od-card { background: white; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.03), 0 2px 8px rgba(0,0,0,0.03); padding: 20px; border: 1px solid #eef2f7; margin-bottom: 20px; }
.card-header { display: flex; align-items: center; gap: 10px; margin-bottom: 20px; padding-bottom: 15px; border-bottom: 1px solid #f1f5f9; }
.card-header h3 { margin: 0; font-size: 1.1rem; font-weight: 700; }
.icon-green { color: #10b981; } .icon-purple { color: #8b5cf6; }

/* --- PRODUCT ITEM ROW --- */
.product-list { display: flex; flex-direction: column; gap: 15px; }
.od-product-item { display: flex; gap: 15px; align-items: center; }
.od-prod-img-box {
    width: 60px; 
    height: 60px; 
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0; 
    border: 1px solid #e2e8f0;
}
.od-prod-img-box img {
    width: 100%;
    height: 100%;
    object-fit: cover; 
}
.od-prod-info { flex-grow: 1; }
.od-prod-info h4 { margin: 0 0 4px 0; font-weight: 700; font-size: 0.95rem; line-height: 1.3; }
.od-prod-meta { font-size: 0.8rem; color: #64748b; }
.od-prod-meta span { display: block; }
.od-prod-pricing { text-align: right; margin-left: auto; }
.qty-badge { font-size: 0.85rem; font-weight: 600; color: #475569; margin-bottom: 4px; }
.price { font-weight: 700; font-size: 0.95rem; }

/* --- FINANCIAL BREAKDOWN --- */
.od-summary { border-top: 1px solid #f1f5f9; padding-top: 20px; }
.summary-row { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 0.9rem; font-weight: 600; }
.summary-row span:first-child { color: #64748b; }
.summary-row span:last-child { font-weight: 600; }
.summary-row.commission { color: #dc2626; }
.summary-row.total { font-size: 1.25rem; font-weight: 800; margin-top: 15px; border-top: 2px solid #e2e8f0; padding-top: 15px; color: #0f172a; }
.summary-row.profit {
    color: #10b981; 
}
.summary-row.profit span:last-child {
    font-weight: 700;
}
.info-line-copyable {
    display: flex;
    align-items: center;
    gap: 8px;
}

.copy-icon-btn-sm {
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
    color: #9ca3af;
    display: flex;
    align-items: center;
    justify-content: center;
}
.copy-icon-btn-sm:hover {
    color: #1e293b;
}

/* --- SHIPPING CARD & LOCK OVERLAY --- */
.shipping-card-container { position: relative; overflow: hidden; }
.shipping-content { transition: filter 0.3s ease; }
.shipping-content.blurred { filter: blur(8px); user-select: none; pointer-events: none; }
.unlock-overlay {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(4px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 15px;
    font-weight: bold;
    cursor: pointer;
    color: #1e293b;
    text-align: center;
}
.unlock-overlay span { font-size: 1.1rem; }
.customer-info-box { line-height: 1.6; font-size: 0.9rem; }
.info-line { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 12px; }
.copyable-wrapper { display: flex; align-items: center; gap: 6px; }
.copy-icon-btn { background: #f1f5f9; border: none; border-radius: 50%; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background-color 0.2s; }
.copy-icon-btn svg { color: #64748b; }
.copy-icon-btn:hover { background: #e2e8f0; }

/* --- DISPATCH FORM --- */
.dispatch-form { display: flex; flex-direction: column; gap: 15px; }
.form-input-group label { display: block; font-size: 0.8rem; font-weight: 700; margin-bottom: 6px; text-transform: uppercase; color: #64748b; }
.form-error { color: #dc2626; font-size: 0.8rem; margin-top: 5px; }

/* 🟢 MOBILE COMPATIBLE DROPDOWN LIST SCROLLING FIX */
.dispatch-form .form-input-group ul {
    max-height: 200px !important;
    overflow-y: auto !important;
    scrollbar-width: thin;
}

.form-input-group input {
    width: 100%;
    padding: 11px 14px;
    border: 1.5px solid #cbd5e1;
    border-radius: 10px;
    font-size: 0.9rem;
    font-weight: 600;
    outline: none;
    transition: all 0.2s;
}

.form-input-group input:focus {
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
}

.dispatch-submit-btn { 
    background: #4f46e5; 
    color: white; 
    border: none; 
    padding: 12px; 
    border-radius: 10px; 
    font-weight: 700; 
    cursor: pointer; 
    display: flex; 
    align-items: center;
    justify-content: center; 
    gap: 8px; 
    transition: all 0.2s;
    box-shadow: 0 4px 10px rgba(79, 70, 229, 0.15);
}
.dispatch-submit-btn:hover { 
    background: #3730a3; 
    transform: translateY(-1px);
}
.dispatch-submit-btn:disabled { background: #9ca3af; cursor: not-allowed; transform: none; box-shadow: none; }

/* --- 🟢 NEW: POST-DISPATCH GORGEOUS TRACKING CARD --- */
.tracking-display-modern {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.tracking-details-info {
    background: #f8fafc;
    border: 1.5px dashed #cbd5e1;
    border-radius: 12px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.tracking-row-modern {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.85rem;
}

.tracking-row-modern .t-label {
    color: #64748b;
    font-weight: 600;
}

.tracking-row-modern .t-val {
    color: #1e293b;
    font-weight: 800;
}

.tracking-code-copyable {
    display: flex;
    align-items: center;
    gap: 8px;
}

.tracking-code-copyable code {
    background: #e2e8f0;
    color: #0f172a;
    padding: 4px 10px;
    border-radius: 6px;
    font-family: monospace;
    font-weight: bold;
    font-size: 0.95rem;
}

.copy-action-btn-modern {
    background: white;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    padding: 6px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
}

.copy-action-btn-modern:hover {
    background: #e2e8f0;
}

/* 🟢 TRACK BUTTON LOOP ANIMATION */
.track-order-btn-detail {
    width: 100%;
    background: linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%);
    color: white;
    border: none;
    border-radius: 10px;
    padding: 12px;
    font-weight: 700;
    font-size: 0.9rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.4);
    animation: pulse-button-loop 1.8s infinite;
    transition: all 0.2s;
}

.track-order-btn-detail:hover {
    background: #3730a3;
    transform: translateY(-2px);
    box-shadow: 0 6px 15px rgba(79, 70, 229, 0.2);
}

@keyframes pulse-button-loop {
    0% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.45); }
    70% { box-shadow: 0 0 0 10px rgba(79, 70, 229, 0); }
    100% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0); }
}

/* --- MOBILE RESPONSIVENESS --- */
@media (max-width: 900px) {
    .od-grid { grid-template-columns: 1fr; gap: 20px; }
}

@media (max-width: 600px) {
    .order-details-page { padding: 10px; }
    .od-header h1 { font-size: 1.35rem; }
    .od-card { padding: 15px; }
    .card-header h3 { font-size: 1rem; }
    .od-product-item { flex-direction: column; align-items: flex-start; gap: 10px; }
    .od-prod-pricing { text-align: left; margin-left: 0; margin-top: 5px; }
}

/* --- CANCELLED & UNCONFIRMED ALERTS --- */
.cancelled-alert-banner {
    display: flex;
    align-items: center;
    gap: 12px;
    background: #fef2f2;
    border: 1.5px solid #fecaca;
    border-radius: 12px;
    padding: 14px 18px;
    margin-bottom: 20px;
    color: #991b1b;
}
.cancelled-alert-banner strong {
    display: block;
    font-size: 14px;
    color: #b91c1c;
}
.cancelled-alert-banner span {
    font-size: 12.5px;
    color: #7f1d1d;
}

.status-badge-lg.status-pending-wa {
    background-color: #fffbeb;
    color: #b45309;
    border: 1px solid #fcd34d;
}

.od-header-actions-group {
    display: flex;
    align-items: center;
    gap: 10px;
}

.cancel-order-header-btn {
    background: white;
    border: 1px solid #fca5a5;
    color: #dc2626;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
    font-weight: 700;
    padding: 6px 12px;
    border-radius: 8px;
    transition: all 0.2s;
}
.cancel-order-header-btn:hover {
    background: #fee2e2;
    border-color: #ef4444;
}

/* Unconfirmed Overlays */
.unconfirmed-shipping-overlay {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(5px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 8px;
    text-align: center;
    padding: 20px;
}
.unconfirmed-shipping-overlay span {
    font-weight: 800;
    color: #b45309;
    font-size: 14px;
}
.unconfirmed-shipping-overlay small {
    color: #78350f;
    font-size: 11px;
}

.dispatch-locked-card {
    border-left: 4px solid #f59e0b;
}
.unconfirmed-dispatch-notice {
    font-size: 12.5px;
    color: #92400e;
    line-height: 1.5;
}

/* --- CANCEL MODAL STYLING --- */
.cancel-modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.6);
    backdrop-filter: blur(4px);
    z-index: 99999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
}

.cancel-modal-box {
    background: white;
    border-radius: 20px;
    padding: 24px;
    max-width: 440px;
    width: 100%;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

.cancel-modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #f1f5f9;
    padding-bottom: 12px;
    margin-bottom: 15px;
}

.cancel-title-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
}
.cancel-title-wrap h3 {
    margin: 0;
    font-size: 17px;
    font-weight: 800;
    color: #0f172a;
}

.cancel-close-btn {
    background: #f1f5f9;
    border: none;
    border-radius: 50%;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #64748b;
}

.cancel-modal-desc {
    font-size: 13px;
    color: #475569;
    line-height: 1.5;
    margin-bottom: 16px;
}

.cancel-reason-select {
    width: 100%;
    padding: 12px;
    border: 1.5px solid #cbd5e1;
    border-radius: 10px;
    font-size: 13.5px;
    color: #1e293b;
    outline: none;
    background: #f8fafc;
    font-weight: 600;
}
.cancel-reason-select:focus {
    border-color: #ef4444;
    background: #ffffff;
}

.cancel-modal-actions {
    display: flex;
    gap: 10px;
    margin-top: 20px;
}
.btn-cancel-back {
    flex: 1;
    padding: 12px;
    border: 1.5px solid #cbd5e1;
    background: white;
    color: #475569;
    border-radius: 10px;
    font-weight: 700;
    cursor: pointer;
}
.btn-cancel-confirm {
    flex: 1.5;
    padding: 12px;
    border: none;
    background: #dc2626;
    color: white;
    border-radius: 10px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);
}
.btn-cancel-confirm:hover {
    background: #b91c1c;
}

.item-cancelled-fade {
    opacity: 0.5;
    filter: grayscale(100%);
    background-color: #f8fafc;
}
.price-strikethrough {
    text-decoration: line-through;
    color: #94a3b8 !important;
}

.reseller-detail-banner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
    background: linear-gradient(135deg, #f5f3ff 0%, #eef2ff 100%);
    border: 1.5px solid #c7d2fe;
    border-left: 5px solid #6d28d9;
    border-radius: 14px;
    padding: 14px 18px;
    margin-bottom: 18px;
}
.reseller-banner-left {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
}
.reseller-banner-tag {
    background: #6d28d9;
    color: #ffffff;
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 10.5px;
    font-weight: 900;
    letter-spacing: 0.5px;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    white-space: nowrap;
}
.reseller-banner-left strong {
    display: block;
    font-size: 14px;
    color: #1e1b4b;
}
.reseller-banner-left span {
    font-size: 12px;
    color: #4338ca;
    display: block;
    margin-top: 2px;
}
.reseller-banner-profit {
    text-align: right;
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    padding: 8px 14px;
    border-radius: 10px;
}
.reseller-banner-profit small {
    display: block;
    font-size: 10px;
    font-weight: 800;
    color: #047857;
    text-transform: uppercase;
}
.reseller-banner-profit strong {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 15px;
    font-weight: 900;
    color: #059669;
}

```

### 📁 `src/pages/OrderDetailsPage.js`
```javascript
// src/pages/OrderDetailsPage.js
import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowLeft, MapPin, Copy, CheckCircle, Truck, Package, Lock,
    BarChart2, User as UserIcon, Calendar, Printer, AlertCircle,
    Clock, XCircle, X, ShieldAlert, Store, TrendingUp
} from 'lucide-react';
import supplierService from '../services/supplierService';
import PaymentModal from '../components/PaymentModal';
import CourierDropdown from '../components/CourierDropdown';
import { validateTrackingNumber, getCourierExample } from '../utils/trackingValidator';
import axios from 'axios';
import './OrderDetailsPage.css';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://sj1osupplierbackend1.vercel.app';

const COURIER_LIST = [
    { code: 'leopards', name: 'Leopards Courier', logo: '/logos/leopards.png' },
    { code: 'tcs', name: 'TCS', logo: '/logos/tcs.png' },
    { code: 'postex', name: 'PostEx', logo: '/logos/postex.png' },
    { code: 'm-p', name: 'M&P (OCS)', logo: '/logos/mnp.png' },
    { code: 'call-courier', name: 'Call Courier', logo: '/logos/call-courier.png' },
    { code: 'daewoo', name: 'Daewoo Express', logo: '/logos/daewoo.png' },
    { code: 'trax', name: 'Trax', logo: '/logos/trax.png' },
    { code: 'swyft', name: 'Swyft', logo: '/logos/swyft.png' },
    { code: 'dhl', name: 'DHL', logo: '/logos/dhl.png' },
    { code: 'fedex', name: 'FedEx', logo: '/logos/fedex.png' },
];

const CANCEL_REASONS = [
    "Item Out of Stock / Sold Out",
    "Item Damaged / Quality Issue",
    "Delivery Area Unserviceable / Address Incomplete",
    "Pricing / Inventory Discrepancy",
    "Supplier Warehouse Delayed / Emergency",
    "Other"
];

const OrderDetailsPage = () => {
    const { orderId } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(() => {
        const cached = localStorage.getItem(`swr_order_detail_${orderId}`);
        return cached ? JSON.parse(cached) : null;
    });

    const [error, setError] = useState('');
    const [isPageLoading, setIsPageLoading] = useState(!order);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [copyState, setCopyState] = useState({});
    const [selectedCourier, setSelectedCourier] = useState(null);
    const [trackingNumber, setTrackingNumber] = useState('');
    const [trackingError, setTrackingError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
    const [selectedReason, setSelectedReason] = useState(CANCEL_REASONS[0]);
    const [isCancelling, setIsCancelling] = useState(false);

    const [isItemCancelModalOpen, setIsItemCancelModalOpen] = useState(false);
    const [selectedItemId, setSelectedItemId] = useState(null);

    const dbTotals = useMemo(() => {
        if (!order || !order.order_items) return { products: 0, profit: 0, commission: 0, supplierFixedFee: 0 };

        return order.order_items.reduce((acc, item) => {
            if (item.commission_status !== 'cancelled') {
                const qty = Number(item.quantity) || 1;
                acc.products += (parseFloat(item.price_at_purchase) || 0) * qty;
                acc.profit += (parseFloat(item.profit) || 0) * qty;
                acc.commission += parseFloat(item.system_commission) || 0;
                acc.supplierFixedFee += parseFloat(item.supplier_fixed_fee) || 0;
            }
            return acc;
        }, { products: 0, profit: 0, commission: 0, supplierFixedFee: 0 });
    }, [order]);

    const isPendingWhatsApp = useMemo(() => {
        if (!order || !order.order_details) return false;
        return order.order_details.confirmation_status === 'pending_whatsapp' ||
            order.order_details.is_pending_whatsapp === true;
    }, [order]);

    const isTrackable = useMemo(() => {
        if (!order?.shipment_details || isPendingWhatsApp) return false;
        const { shipment_details } = order;
        const trackableStatuses = ['Order Dispatched', 'InTransit', 'OutForDelivery', 'FailedAttempt'];
        if (trackableStatuses.includes(shipment_details.current_status)) return true;
        if (shipment_details.current_status === 'Delivered') {
            const deliveryDate = new Date(shipment_details.updated_at || shipment_details.created_at);
            const twoDaysLater = new Date(deliveryDate.getTime() + 2 * 24 * 60 * 60 * 1000);
            return new Date() < twoDaysLater;
        }
        return false;
    }, [order, isPendingWhatsApp]);

    const fetchOrderDetails = useCallback(async () => {
        if (!orderId) {
            setError("Order ID is missing.");
            setIsPageLoading(false);
            return;
        }
        try {
            const data = await supplierService.getMyOrderDetails(orderId);
            setOrder(data);
            localStorage.setItem(`swr_order_detail_${orderId}`, JSON.stringify(data));

            if (data.shipment_details && data.shipment_details.is_seen === 0) {
                supplierService.markOrderAsSeen(orderId).catch(() => {});
            }
        } catch (err) {
            console.error("Fetch Details Error:", err);
            if (!order) setError("Failed to load order details.");
        } finally {
            setIsPageLoading(false);
        }
    }, [orderId]);

    useEffect(() => {
        fetchOrderDetails();
    }, [fetchOrderDetails]);

    const handleCopy = (text, field) => {
        navigator.clipboard.writeText(text);
        setCopyState({ [field]: true });
        setTimeout(() => setCopyState({}), 2000);
    };

    const handleDispatch = async (e) => {
        e.preventDefault();
        if (isPendingWhatsApp) {
            alert("Customer confirmation is pending. You cannot dispatch this order yet.");
            return;
        }
        const validation = validateTrackingNumber(selectedCourier?.code, trackingNumber);
        if (!validation.isValid) {
            setTrackingError(validation.message);
            return;
        }
        setIsSubmitting(true);
        try {
            await supplierService.addTrackingToShipment(order.shipment_details.id, {
                tracking_number: trackingNumber,
                courier_name: selectedCourier.code
            });
            await fetchOrderDetails();
            setTrackingNumber('');
            setSelectedCourier(null);
            alert("Order dispatched successfully!");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to dispatch order.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleTrackingNumberChange = (e) => {
        const newTrackingNumber = e.target.value;
        setTrackingNumber(newTrackingNumber);
        const validation = validateTrackingNumber(selectedCourier?.code, newTrackingNumber);
        setTrackingError(newTrackingNumber ? (validation.isValid ? '' : validation.message) : '');
    };

    const handleCancelOrderSubmit = async (e) => {
        e.preventDefault();
        if (!selectedReason) return alert("Please select a cancellation reason.");

        setIsCancelling(true);
        try {
            if (supplierService.cancelOrderBySupplier) {
                await supplierService.cancelOrderBySupplier(orderId, selectedReason);
            } else {
                await axios.put(`${API_BASE_URL}/api/orders/${orderId}/cancel`, { reason: selectedReason }, {
                    headers: { Authorization: `Bearer ${localStorage.getItem('supplierToken')}` }
                });
            }
            setIsCancelModalOpen(false);
            await fetchOrderDetails();
            alert("Order package has been cancelled.");
        } catch (err) {
            alert(err.response?.data?.message || "Cancellation failed. Please try again.");
        } finally {
            setIsCancelling(false);
        }
    };

    const handleCancelItemSubmit = async (e) => {
        e.preventDefault();
        if (!selectedReason || !selectedItemId) return alert("Please select a cancellation reason.");

        setIsCancelling(true);
        try {
            if (supplierService.cancelSingleItem) {
                await supplierService.cancelSingleItem(orderId, selectedItemId, selectedReason);
            } else {
                await axios.put(`${API_BASE_URL}/api/orders/${orderId}/items/${selectedItemId}/cancel`, { reason: selectedReason }, {
                    headers: { Authorization: `Bearer ${localStorage.getItem('supplierToken')}` }
                });
            }
            setIsItemCancelModalOpen(false);
            setSelectedItemId(null);
            await fetchOrderDetails();
            alert("Item has been successfully cancelled and your bill is updated.");
        } catch (err) {
            alert(err.response?.data?.message || "Item cancellation failed. Please try again.");
        } finally {
            setIsCancelling(false);
        }
    };

    if (isPageLoading && !order) return (
        <div className="order-loading-container">
            <div className="loader-logo"><img src="/logo.gif" alt="Loading..." /></div>
            <p>Syncing logistics data...</p>
        </div>
    );

    if (error && !order) return <div className="error-state">{error}</div>;
    if (!order) return <div className="error-state">Order not found.</div>;

    const { order_details = {}, order_items = [], shipment_details = {}, is_locked, unpaid_commission } = order;
    const isOrderNew = shipment_details.is_seen === 0;
    const isAccountLocked = is_locked || false;

    const isResellerOrder = order_details.is_reseller === true || order_details.is_reseller === 1;
    const resellerName = order_details.reseller_name || order_details.reseller_brand_name || 'Reseller Partner';
    const resellerBrand = order_details.reseller_brand_name || resellerName;

    const currentStatusLower = (shipment_details.current_status || order_details.status || '').toLowerCase();
    const isOrderCancelled = currentStatusLower === 'cancelled' || currentStatusLower === 'auto_cancelled';
    const isOrderProcessing = currentStatusLower === 'processing' || currentStatusLower === 'pending_confirmation';
    const showSensitiveDetails = (!isAccountLocked || !isOrderProcessing) && !isPendingWhatsApp;

    const DB_GRAND_TOTAL = parseFloat(order_details.total_price) || 0;
    const DB_DELIVERY_FEE = parseFloat(order_details.total_delivery_charge) || 0;
    const cancellationReason = shipment_details.cancellation_reason || order_details.cancellation_reason;

    const activeItemsCount = order_items.filter(item => item.commission_status !== 'cancelled').length;
    const canShowItemCancelBtn = activeItemsCount > 1;

    const pageTransitionVariants = {
        initial: { opacity: 0, scale: 0.98, y: 15 },
        animate: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
    };

    return (
        <motion.div
            className="order-details-page"
            variants={pageTransitionVariants}
            initial="initial"
            animate="animate"
        >
            {isOrderCancelled && (
                <div className="cancelled-alert-banner">
                    <AlertCircle size={22} color="#dc2626" />
                    <div>
                        <strong>Order Cancelled</strong>
                        <span>This order package was cancelled. {cancellationReason ? `Reason: "${cancellationReason}"` : ''}</span>
                    </div>
                </div>
            )}

            {isResellerOrder && (
                <div className="reseller-detail-banner">
                    <div className="reseller-banner-left">
                        <span className="reseller-banner-tag"><Store size={12} /> RESELLER ORDER</span>
                        <div>
                            <strong>Reseller: {resellerName}{resellerBrand && resellerBrand !== resellerName ? ` (${resellerBrand})` : ''}</strong>
                            <span>
                                WhatsApp notifications (Dispatch, Out for Delivery, Delivered, Cancelled) automatically go to the Reseller — NOT the end-customer.
                            </span>
                        </div>
                    </div>
                    {dbTotals.profit > 0 && (
                        <div className="reseller-banner-profit">
                            <small>Reseller Profit</small>
                            <strong><TrendingUp size={14} /> + PKR {Math.round(dbTotals.profit).toLocaleString()}</strong>
                        </div>
                    )}
                </div>
            )}

            <div className="od-header">
                <button className="back-btn" onClick={() => navigate('/orders')}>
                    <ArrowLeft size={18} /> Back to Orders
                </button>

                <div className="od-title-group">
                    <h1>Order #{order_details.id.substring(0, 8).toUpperCase()}</h1>
                    {isOrderNew && <span className="new-tag-detail">NEW</span>}

                    {isPendingWhatsApp ? (
                        <span className="status-badge-lg status-pending-wa">
                            <Clock size={13} style={{ display: 'inline', marginRight: 4 }} />
                            Awaiting Customer WhatsApp Reply
                        </span>
                    ) : (
                        <span className={`status-badge-lg status-${shipment_details.current_status || 'processing'}`}>
                            {(shipment_details.current_status || 'Processing').replace(/_/g, ' ')}
                        </span>
                    )}
                </div>

                <div className="od-meta">
                    <span><Calendar size={14} /> {new Date(order_details.created_at).toLocaleString()}</span>

                    <div className="od-header-actions-group">
                        <button className="print-btn" onClick={() => navigate('/orders/invoice', { state: { order } })}>
                            <Printer size={14} /> Print Invoice
                        </button>

                        {!isOrderCancelled && activeItemsCount > 0 && (
                            <button className="cancel-order-header-btn" onClick={() => setIsCancelModalOpen(true)}>
                                <XCircle size={14} /> Cancel Order
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="od-grid">
                <div className="od-col-main">
                    <div className="od-card">
                        <div className="card-header">
                            <Package size={20} />
                            <h3>Ordered Items ({order_items.length})</h3>
                        </div>
                        <div className="product-list">
                            {order_items.map((item) => {
                                const options = (item.options && typeof item.options === 'string') ? JSON.parse(item.options) : item.options || {};
                                const productTitle = item.product_details?.title || 'N/A';
                                const productSKU = item.product_details?.sku || 'N/A';
                                const isItemCancelled = item.commission_status === 'cancelled';

                                return (
                                    <div
                                        key={item.id}
                                        className="od-product-item"
                                        style={isItemCancelled ? { opacity: 0.5, filter: 'grayscale(100%)', background: '#f8fafc', padding: '10px', borderRadius: '12px', border: '1px dashed #cbd5e1' } : {}}
                                    >
                                        <div className="od-prod-img-box">
                                            <img src={item.product_details?.image || 'https://via.placeholder.com/70'} alt={productTitle} />
                                        </div>
                                        <div className="od-prod-info">
                                            <div className="info-line-copyable">
                                                <h4 style={isItemCancelled ? { textDecoration: 'line-through', color: '#64748b' } : {}}>{productTitle}</h4>
                                                {!isItemCancelled && (
                                                    <button className="copy-icon-btn-sm" onClick={() => handleCopy(productTitle, `title-${item.id}`)}>
                                                        {copyState[`title-${item.id}`] ? <CheckCircle size={14} /> : <Copy size={14} />}
                                                    </button>
                                                )}
                                            </div>
                                            <div className="od-prod-meta">
                                                <div className="info-line-copyable">
                                                    <span>SKU: {productSKU}</span>
                                                    {!isItemCancelled && (
                                                        <button className="copy-icon-btn-sm" onClick={() => handleCopy(productSKU, `sku-${item.id}`)}>
                                                            {copyState[`sku-${item.id}`] ? <CheckCircle size={14} /> : <Copy size={14} />}
                                                        </button>
                                                    )}
                                                </div>
                                                {Object.keys(options).length > 0 && Object.entries(options).map(([key, value]) => (
                                                    <span key={key}>{key.charAt(0).toUpperCase() + key.slice(1)}: <strong>{String(value)}</strong></span>
                                                ))}
                                            </div>

                                            {isItemCancelled && (
                                                <div style={{ marginTop: '6px', fontSize: '11px', color: '#dc2626', fontWeight: 800 }}>
                                                    ❌ ITEM CANCELLED
                                                </div>
                                            )}
                                        </div>

                                        <div className="od-prod-pricing" style={{ textAlign: 'right' }}>
                                            <div className="qty-badge">x {item.quantity}</div>
                                            <span
                                                className="price"
                                                style={isItemCancelled ? { textDecoration: 'line-through', color: '#94a3b8' } : {}}
                                            >
                                                PKR {(item.price_at_purchase * item.quantity).toLocaleString()}
                                            </span>

                                            {!isOrderCancelled && !isItemCancelled && !isPendingWhatsApp && !['dispatched', 'in_transit', 'out_for_delivery', 'delivered'].includes(currentStatusLower) && canShowItemCancelBtn && (
                                                <motion.button
                                                    whileHover={{ scale: 1.05, backgroundColor: '#fca5a5', color: '#7f1d1d' }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => { setSelectedItemId(item.id); setIsItemCancelModalOpen(true); }}
                                                    style={{
                                                        display: 'flex', alignItems: 'center', gap: '5px', marginTop: '10px',
                                                        background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626',
                                                        padding: '6px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: 700, cursor: 'pointer',
                                                        transition: 'background 0.2s'
                                                    }}
                                                >
                                                    <XCircle size={14} /> Cancel Item
                                                </motion.button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="od-card">
                        <div className="card-header"><BarChart2 size={20} className="icon-green" /><h3>Price Calculation</h3></div>
                        <div className="od-summary">
                            <div className="summary-row"><span>Product(s) Price (Wholesale)</span><span>PKR {dbTotals.products.toLocaleString()}</span></div>
                            <div className="summary-row"><span>Delivery Fee</span><span>+ PKR {DB_DELIVERY_FEE.toLocaleString()}</span></div>
                            {(dbTotals.profit > 0 || isResellerOrder) && (
                                <div className="summary-row profit">
                                    <span>Reseller Profit ({resellerBrand})</span>
                                    <span>+ PKR {Math.round(dbTotals.profit).toLocaleString()}</span>
                                </div>
                            )}
                            <div className="summary-row"><span>SJ10 Fee (Commission)</span><span>+ PKR {dbTotals.commission.toLocaleString()}</span></div>
                            <div className="summary-row total"><span>Customer Payable (Grand Total)</span><span>PKR {DB_GRAND_TOTAL.toLocaleString()}</span></div>
                        </div>
                    </div>
                </div>

                <div className="od-col-side">
                    <div className="od-card shipping-card-container">
                        <div className="card-header"><MapPin size={20} className="icon-purple" /><h3>Shipping Details</h3></div>

                        <div className={`shipping-content ${!showSensitiveDetails ? 'blurred' : ''}`}>
                            <div className="customer-info-box">
                                <div className="info-line">
                                    <span className="copyable-wrapper">
                                        <UserIcon size={16} /><strong>{order_details.customer_name}</strong>
                                    </span>
                                    <button className="copy-icon-btn" onClick={() => handleCopy(order_details.customer_name, 'name')}>{copyState.name ? <CheckCircle size={14} /> : <Copy size={14} />}</button>
                                </div>
                                <div className="info-line">
                                    <span className="copyable-wrapper">
                                        <span className="label">Phone:</span> {order_details.customer_phone}
                                    </span>
                                    <button className="copy-icon-btn" onClick={() => handleCopy(order_details.customer_phone, 'phone')}>{copyState.phone ? <CheckCircle size={14} /> : <Copy size={14} />}</button>
                                </div>
                                <div className="info-line address">
                                    <span className="copyable-wrapper">
                                        <span className="label">Address:</span>
                                        <p>{order_details.customer_address}, {order_details.customer_city}</p>
                                    </span>
                                    <button className="copy-icon-btn" onClick={() => handleCopy(`${order_details.customer_address}, ${order_details.customer_city}`, 'address')}>{copyState.address ? <CheckCircle size={14} /> : <Copy size={14} />}</button>
                                </div>
                            </div>
                        </div>

                        {isPendingWhatsApp && (
                            <div className="unconfirmed-shipping-overlay">
                                <Clock size={26} color="#d97706" />
                                <span>Awaiting WhatsApp Confirmation</span>
                                <small>Address will be revealed once {isResellerOrder ? 'reseller' : 'customer'} confirms order.</small>
                            </div>
                        )}

                        {!isPendingWhatsApp && !showSensitiveDetails && (
                            <div className="unlock-overlay" onClick={() => setIsPaymentModalOpen(true)}>
                                <Lock size={24} />
                                <span>Unlock to View Address</span>
                            </div>
                        )}
                    </div>

                    {isPendingWhatsApp ? (
                        <div className="od-card dispatch-locked-card">
                            <div className="card-header">
                                <Clock size={20} color="#d97706" />
                                <h3>Dispatch on Hold</h3>
                            </div>
                            <div className="unconfirmed-dispatch-notice">
                                <p>Order confirmation via WhatsApp is still pending. You will be able to book courier and dispatch once confirmed.</p>
                            </div>
                        </div>
                    ) : isOrderProcessing && showSensitiveDetails && (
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
                    )}

                    {!isOrderProcessing && !isOrderCancelled && shipment_details.tracking_number && (
                        <div className="od-card">
                            <div className="card-header"><Package size={20} /><h3>Tracking Information</h3></div>
                            <div className="tracking-display-modern">
                                <div className="tracking-details-info">
                                    <div className="tracking-row-modern">
                                        <span className="t-label">Courier Service</span>
                                        <strong className="t-val">{shipment_details.courier_name?.toUpperCase()}</strong>
                                    </div>
                                    <div className="tracking-row-modern">
                                        <span className="t-label">Tracking ID</span>
                                        <div className="tracking-code-copyable">
                                            <code>{shipment_details.tracking_number}</code>
                                            <button className="copy-action-btn-modern" onClick={() => handleCopy(shipment_details.tracking_number, 'track-id')}>
                                                {copyState['track-id'] ? <CheckCircle size={14} /> : <Copy size={14} />}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                {isTrackable && (
                                    <button className="track-order-btn-detail" onClick={() => navigate(`/orders/track/${orderId}`)}>
                                        <Truck size={16} /> Track Order
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <AnimatePresence>
                {isCancelModalOpen && (
                    <div className="cancel-modal-overlay" onClick={() => setIsCancelModalOpen(false)}>
                        <motion.div
                            className="cancel-modal-box"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="cancel-modal-header">
                                <div className="cancel-title-wrap">
                                    <ShieldAlert size={22} color="#dc2626" />
                                    <h3>Cancel Entire Order</h3>
                                </div>
                                <button className="cancel-close-btn" onClick={() => setIsCancelModalOpen(false)}>
                                    <X size={18} />
                                </button>
                            </div>

                            <form onSubmit={handleCancelOrderSubmit}>
                                <p className="cancel-modal-desc">
                                    Please select a reason for cancelling Order <strong>#{order_details.id.substring(0, 8).toUpperCase()}</strong>. {isResellerOrder ? 'The Reseller will be informed via WhatsApp.' : 'The customer will be informed via WhatsApp.'}
                                </p>

                                <div className="form-input-group" style={{ marginBottom: '20px' }}>
                                    <label>Cancellation Reason *</label>
                                    <select
                                        value={selectedReason}
                                        onChange={e => setSelectedReason(e.target.value)}
                                        className="cancel-reason-select"
                                        required
                                    >
                                        {CANCEL_REASONS.map((r, i) => (
                                            <option key={i} value={r}>{r}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="cancel-modal-actions">
                                    <button type="button" className="btn-cancel-back" onClick={() => setIsCancelModalOpen(false)} disabled={isCancelling}>
                                        Go Back
                                    </button>
                                    <button type="submit" className="btn-cancel-confirm" disabled={isCancelling}>
                                        {isCancelling ? 'Cancelling...' : 'Confirm Cancellation'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {isItemCancelModalOpen && (
                    <div className="cancel-modal-overlay" onClick={() => setIsItemCancelModalOpen(false)}>
                        <motion.div
                            className="cancel-modal-box"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="cancel-modal-header">
                                <div className="cancel-title-wrap">
                                    <ShieldAlert size={22} color="#dc2626" />
                                    <h3>Cancel Single Item</h3>
                                </div>
                                <button className="cancel-close-btn" onClick={() => setIsItemCancelModalOpen(false)}><X size={18} /></button>
                            </div>

                            <form onSubmit={handleCancelItemSubmit}>
                                <p className="cancel-modal-desc">
                                    Please select a reason for cancelling this specific item. Its price will be automatically deducted from the total bill.
                                </p>

                                <div className="form-input-group" style={{ marginBottom: '20px' }}>
                                    <label>Cancellation Reason *</label>
                                    <select value={selectedReason} onChange={e => setSelectedReason(e.target.value)} className="cancel-reason-select" required>
                                        {CANCEL_REASONS.map((r, i) => <option key={i} value={r}>{r}</option>)}
                                    </select>
                                </div>

                                <div className="cancel-modal-actions">
                                    <button type="button" className="btn-cancel-back" onClick={() => setIsItemCancelModalOpen(false)} disabled={isCancelling}>Go Back</button>
                                    <button type="submit" className="btn-cancel-confirm" disabled={isCancelling}>{isCancelling ? 'Processing...' : 'Cancel Item'}</button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {isPaymentModalOpen && (
                <PaymentModal
                    amountDue={unpaid_commission || 0}
                    closeModal={() => setIsPaymentModalOpen(false)}
                />
            )}
        </motion.div>
    );
};

export default OrderDetailsPage;

```

### 📁 `src/pages/Orders.css`
```css
/* src/pages/Orders.css */

* {
    box-sizing: border-box;
}

.orders-page-container {
    padding: 20px;
    background-color: #f8fafc;
    min-height: 100vh;
    font-family: 'Outfit', 'Inter', system-ui, -apple-system, sans-serif;
    width: 100%;
    max-width: 100%; 
    overflow-x: hidden; 
}

/* Meta Bar */
.orders-list-meta-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 18px;
}

.orders-list-meta-row h2 {
    font-size: 1.4rem;
    font-weight: 800;
    margin: 0;
    color: #0f172a;
    letter-spacing: -0.5px;
}

.silent-loader {
    font-size: 0.8rem;
    font-weight: 600;
    color: #4f46e5;
    background: #e0f2fe;
    padding: 6px 12px;
    border-radius: 30px;
    display: flex;
    align-items: center;
    gap: 6px;
}

.spin-icon {
    animation: spin 1.2s linear infinite;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

/* 🛑 Critical Alert Banner */
.account-lock-banner {
    background: linear-gradient(135deg, #7f1d1d 0%, #dc2626 100%);
    color: #fff;
    padding: 16px;
    border-radius: 12px;
    margin-bottom: 20px;
    display: flex;
    flex-direction: row; 
    align-items: center;
    gap: 15px;
    box-shadow: 0 10px 25px -5px rgba(220, 38, 38, 0.4);
    border: 1px solid #991b1b;
    position: relative;
    overflow: hidden;
}

@media (max-width: 600px) {
    .account-lock-banner {
        flex-direction: column;
        text-align: center;
        gap: 10px;
    }
}

.account-lock-banner strong {
    font-weight: 800;
    text-decoration: underline;
}

/* 🟢 🟢 🟢 MODERN TABS (6 HORIZONTAL RESPONSIVE SECTIONS) */
.orders-tabs {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    border-radius: 16px;
    padding: 6px;
    display: flex;
    gap: 6px;
    margin-bottom: 22px;
    overflow-x: auto; 
    border: 1.5px solid #e2e8f0;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
    box-shadow: 0 2px 6px rgba(0,0,0,0.02);
}
.orders-tabs::-webkit-scrollbar { display: none; }

.tab-btn {
    background: transparent;
    border: none;
    padding: 10px 16px;
    font-size: 0.88rem;
    color: #64748b;
    cursor: pointer;
    font-weight: 700;
    position: relative;
    white-space: nowrap;
    border-radius: 12px;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0; 
    transition: color 0.2s ease;
}

.tab-label-flex {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    position: relative;
    z-index: 2;
}

.tab-btn.active { 
    color: #0f172a; 
}

.active-tab-bg {
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 3px 10px rgba(0,0,0,0.08);
    z-index: 0;
    border: 1px solid #f1f5f9;
}

.tab-count {
    background: #f1f5f9;
    color: #64748b;
    padding: 2px 8px;
    font-size: 0.72rem;
    border-radius: 99px;
    font-weight: 800;
    position: relative;
    z-index: 2;
}

.tab-btn.active .tab-count { 
    background: #e0f2fe; 
    color: #0284c7; 
}

/* Glowing Amber count for Unconfirmed */
.count-unconfirmed {
    background: #fef3c7 !important;
    color: #d97706 !important;
    border: 1px solid #fde68a;
}

/* 📦 ORDER CARD STYLES */
.sj10-order-card {
    background: white;
    border-radius: 16px;
    margin-bottom: 16px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.02);
    position: relative;
    overflow: hidden; 
    border: 1px solid #f1f5f9;
    width: 100%; 
    transition: transform 0.2s, box-shadow 0.2s;
}

.sj10-order-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.05);
}

.sj10-order-card.is-new { 
    border-left: 5px solid #2563eb !important; 
}

/* Amber Left Border for Unconfirmed */
.sj10-order-card.is-pending-wa {
    border-left: 5px solid #f59e0b !important;
}

/* CARD HEADER */
.card-header-bar {
    display: flex;
    justify-content: space-between;
    padding: 12px 18px;
    background: #f8fafc;
    border-bottom: 1px solid #f1f5f9;
    font-size: 0.85rem;
    color: #64748b;
    align-items: center;
    flex-wrap: wrap; 
    gap: 8px;
    font-weight: 600;
}

.order-number-group {
    display: flex;
    align-items: center;
    gap: 8px;
}

.new-tag {
    background: linear-gradient(135deg, #2563eb, #3b82f6);
    color: white;
    padding: 3px 8px;
    font-size: 0.68rem;
    border-radius: 20px;
    font-weight: 800;
}

.unconfirmed-badge {
    background: #fef3c7;
    color: #b45309;
    padding: 3px 8px;
    border-radius: 12px;
    font-size: 0.7rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border: 1px solid #fde68a;
}

/* CARD BODY */
.card-body-flex {
    display: flex;
    padding: 18px;
    align-items: center;
    gap: 18px;
    width: 100%;
}

.product-thumb img {
    width: 75px;
    height: 75px;
    object-fit: cover;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    flex-shrink: 0; 
}

.product-info-col {
    flex: 1; 
    min-width: 0; 
}

.prod-title {
    margin: 0 0 4px 0;
    font-size: 1.05rem;
    color: #1e293b;
    font-weight: 700;
    line-height: 1.4;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis; 
}

.prod-qty { 
    margin: 0; 
    color: #64748b; 
    font-size: 0.85rem; 
    font-weight: 500; 
}

/* Status Labels */
.status-label {
    display: inline-block;
    padding: 4px 12px;
    border-radius: 30px;
    font-size: 0.72rem;
    font-weight: 800;
    text-transform: uppercase;
    white-space: nowrap;
}

.status-label.status-pending-wa {
    background: #fffbeb;
    color: #b45309;
    border: 1px solid #fcd34d;
}

.status-processing { 
    background: #eff6ff; 
    color: #1d4ed8; 
    border: 1px solid #bfdbfe; 
}

.status-Delivered { 
    background: #f0fdf4; 
    color: #15803d; 
    border: 1px solid #86efac; 
}

.status-Order.Dispatched { 
    background: #f5f3ff; 
    color: #6d28d9; 
    border: 1px solid #ddd6fe; 
}

.status-Cancelled { 
    background: #fef2f2; 
    color: #b91c1c; 
    border: 1px solid #fca5a5; 
}

.status-Returned { 
    background: #f1f5f9; 
    color: #475569; 
    border: 1px solid #cbd5e1; 
}

/* Price Column */
.price-col {
    text-align: right;
    flex-shrink: 0; 
}
.price-label { 
    display: block; 
    font-size: 0.72rem; 
    color: #94a3b8; 
    font-weight: 700; 
    text-transform: uppercase; 
}
.price-total { 
    font-size: 1.15rem; 
    font-weight: 900; 
    color: #0f172a; 
    margin-top: 2px; 
}

/* FOOTER BUTTONS */
.card-footer-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    padding: 12px 18px;
    border-top: 1px solid #f1f5f9;
    flex-wrap: wrap; 
}

.action-btn {
    padding: 9px 15px;
    border-radius: 10px;
    font-size: 0.85rem;
    cursor: pointer;
    font-weight: 700;
    border: 1.5px solid transparent;
    display: flex;
    align-items: center;
    justify-content: center; 
    gap: 6px;
    transition: all 0.2s ease;
}

.action-btn.secondary { 
    background: white; 
    border: 1.5px solid #cbd5e1; 
    color: #475569; 
}
.action-btn.secondary:hover { 
    background: #f8fafc; 
    border-color: #94a3b8; 
}

.action-btn.primary { 
    background: #0f172a; 
    color: white; 
}
.action-btn.primary:hover { 
    background: #1e293b; 
    transform: translateY(-1px); 
}

.action-btn.track { 
    background: #4f46e5; 
    color: white; 
}
.action-btn.track:hover { 
    background: #4338ca; 
}

/* Locked Card Overlay */
.locked-card-overlay {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(255, 255, 255, 0.75);
    backdrop-filter: blur(8px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 12px;
    z-index: 10;
    text-align: center;
    padding: 20px;
}

.locked-card-content {
    display: flex;
    align-items: center;
    gap: 8px;
    background: white;
    padding: 8px 18px;
    border-radius: 30px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.06);
    border: 1px solid #f1f5f9;
    font-weight: 700;
    color: #0f172a;
}

.unlock-overlay-btn {
    background: #dc2626;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 8px;
    font-weight: 700;
    font-size: 0.85rem;
    cursor: pointer;
}

/* Empty State */
.empty-state {
    text-align: center;
    padding: 80px 20px;
    color: #64748b;
    display: flex;
    flex-direction: column;
    align-items: center;
}

/* Loading State */
.loading-state {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 15px;
    padding: 80px 0;
    font-size: 1rem;
    color: #64748b;
    font-weight: 600;
}

/* Mobile Responsiveness */
@media (max-width: 480px) {
    .orders-page-container { padding: 12px; }

    .card-body-flex {
        display: grid;
        grid-template-columns: auto 1fr;
        grid-template-areas: 
            "img info"
            "status price";
        gap: 12px;
        padding: 14px;
    }

    .product-thumb { grid-area: img; }
    .product-info-col { grid-area: info; min-width: 0; }
    
    .status-container {
        grid-area: status;
        display: flex;
        align-items: center;
    }
    
    .price-col {
        grid-area: price;
        text-align: right;
        align-self: center;
    }

    .prod-title {
        font-size: 0.95rem;
        white-space: normal;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
    }

    .card-footer-actions {
        justify-content: stretch;
        padding: 10px 14px;
    }
    
    .action-btn {
        flex: 1; 
        padding: 10px; 
    }
}

.sj10-order-card.is-reseller-order {
    border-left: 5px solid #6d28d9;
}
.reseller-order-badge {
    background: #f5f3ff;
    color: #6d28d9;
    padding: 3px 9px;
    border-radius: 12px;
    font-size: 0.72rem;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border: 1px solid #ddd6fe;
}
.reseller-info-tag {
    margin-top: 4px;
    font-size: 0.78rem;
    color: #4338ca;
    font-weight: 600;
}
.reseller-profit-tag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-top: 4px;
    font-size: 0.74rem;
    font-weight: 800;
    color: #059669;
    background: #ecfdf5;
    padding: 2px 8px;
    border-radius: 99px;
    border: 1px solid #a7f3d0;
}

```

### 📁 `src/pages/Orders.js`
```javascript
// src/pages/Orders.js
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Coffee, RefreshCw, Clock, PackageCheck, Truck, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import supplierService from '../services/supplierService';
import OrderCard from '../components/OrderCard';
import './Orders.css';

const TAB_CONFIG = [
    { key: 'Unconfirmed', label: 'Unconfirmed', icon: Clock, color: 'amber' },
    { key: 'Processing', label: 'Processing', icon: PackageCheck, color: 'blue' },
    { key: 'Shipping', label: 'Shipping', icon: Truck, color: 'indigo' },
    { key: 'Delivered', label: 'Delivered', icon: CheckCircle2, color: 'emerald' },
    { key: 'Cancelled', label: 'Cancelled', icon: XCircle, color: 'red' },
    { key: 'Returned', label: 'Returned', icon: RotateCcw, color: 'slate' }
];

const Orders = ({ setIsLoading }) => {
    // SWR CACHING
    const [allOrders, setAllOrders] = useState(() => {
        const cached = localStorage.getItem('swr_all_orders');
        return cached ? JSON.parse(cached) : [];
    });
    
    const [isLoadingPage, setIsLoadingPage] = useState(!allOrders.length);
    const [isSilentRefreshing, setIsSilentRefreshing] = useState(false);
    const [isAccountLocked, setIsAccountLocked] = useState(false);
    const [lockDetails, setLockDetails] = useState({ unpaid_amount: 0 });
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('Processing');
    const [newOrderIds, setNewOrderIds] = useState(new Set());

    const fetchOrders = async (isSilent = false) => {
        if (!isSilent) {
            if (setIsLoading) setIsLoading(true);
            setIsLoadingPage(true);
        } else {
            setIsSilentRefreshing(true);
        }
        
        try {
            const data = await supplierService.getMyOrders();
            setAllOrders(data);
            localStorage.setItem('swr_all_orders', JSON.stringify(data));

            if (data.length > 0) {
                const firstOrder = data[0];
                if (firstOrder.is_locked) {
                    setIsAccountLocked(true);
                    setLockDetails({ unpaid_amount: parseFloat(firstOrder.unpaid_commission) || 0 });
                } else {
                    setIsAccountLocked(false);
                }
                const newIds = new Set(data.filter(o => o.shipment_details?.is_new).map(o => o.order_details.id));
                setNewOrderIds(newIds);
            }
        } catch (err) {
            console.error("Orders sync failed:", err);
            if (!allOrders.length) setError('Failed to fetch orders. Please refresh.');
        } finally {
            setIsLoadingPage(false);
            setIsSilentRefreshing(false);
            if (setIsLoading) setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders(allOrders.length > 0);
    }, [setIsLoading]);

    // 🟢 🟢 🟢 ACCURATE FILTERING ENGINE (FIXES SHIPPING TAB LEAK)
    const categorizedOrders = useMemo(() => {
        if (!allOrders.length) return { 
            Unconfirmed: [], 
            Processing: [], 
            Shipping: [], 
            Delivered: [], 
            Cancelled: [], 
            Returned: [] 
        };

        const getShipmentStatus = (o) => (o.shipment_details?.current_status || '').toLowerCase().replace(/\s/g, '');
        const getConfirmStatus = (o) => (o.order_details?.confirmation_status || '').toLowerCase();
        
        const isPendingWA = (o) => 
            o.order_details?.is_pending_whatsapp || 
            getConfirmStatus(o) === 'pending_whatsapp' || 
            getShipmentStatus(o) === 'pending_confirmation';

        // 1. Unconfirmed (Awaiting WhatsApp Customer Reply)
        const Unconfirmed = allOrders.filter(o => 
            isPendingWA(o) && 
            !['cancelled', 'auto_cancelled'].includes(getConfirmStatus(o)) &&
            !['cancelled', 'returned'].includes(getShipmentStatus(o))
        );

        // 2. Processing (Confirmed by customer, ready for supplier to pack/dispatch)
        const Processing = allOrders.filter(o => 
            !isPendingWA(o) && 
            (getShipmentStatus(o) === 'processing' || (getConfirmStatus(o) === 'confirmed' && getShipmentStatus(o) === 'pending_confirmation'))
        );

        // 3. Delivered
        const Delivered = allOrders.filter(o => getShipmentStatus(o) === 'delivered');

        // 4. Returned / RTO
        const Returned = allOrders.filter(o => getShipmentStatus(o).includes('return') || getShipmentStatus(o) === 'rto');

        // 5. Cancelled (Either by Supplier, Customer, or Auto-Expired)
        const Cancelled = allOrders.filter(o => 
            ['cancelled', 'auto_cancelled', 'refused', 'failedattempt', 'exception'].includes(getShipmentStatus(o)) ||
            ['cancelled', 'auto_cancelled'].includes(getConfirmStatus(o)) ||
            (o.order_details?.status || '').toLowerCase() === 'cancelled'
        );

        // 6. Shipping (Strictly Dispatched / In-Transit courier packages)
        const shippingStatuses = ['orderdispatched', 'intransit', 'outfordelivery', 'shipped', 'booked', 'arrivalatdestination', 'arrivalatorigin'];
        const Shipping = allOrders.filter(o => 
            !isPendingWA(o) && 
            shippingStatuses.includes(getShipmentStatus(o)) && 
            !Cancelled.includes(o) && 
            !Delivered.includes(o) && 
            !Returned.includes(o)
        );

        return { Unconfirmed, Processing, Shipping, Delivered, Cancelled, Returned };
    }, [allOrders]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
    };

    const cardMotionVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 25 } }
    };

    if (error && !allOrders.length) return <div className="error-state">{error}</div>;

    return (
        <div className="orders-page-container">
            {isAccountLocked && (
                <motion.div 
                    className="account-lock-banner"
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                    <AlertTriangle size={24} color="white" fill="#ef4444" style={{flexShrink: 0}} />
                    <span>
                        CRITICAL ALERT: Your Processing orders are <strong>Restricted</strong>. Overdue Debt: 
                        <strong> PKR {(lockDetails.unpaid_amount).toFixed(2)}</strong>. Please pay to continue dispatching.
                    </span>
                </motion.div>
            )}

            {/* Top Bar */}
            <div className="orders-list-meta-row">
                <h2>Manage Orders</h2>
                {isSilentRefreshing && (
                    <span className="silent-loader">
                        <RefreshCw size={14} className="spin-icon" /> Syncing data...
                    </span>
                )}
            </div>

            {/* 🟢 6 BEAUTIFUL HORIZONTAL SCROLLABLE TABS */}
            <div className="orders-tabs">
                {TAB_CONFIG.map(({ key, label, icon: Icon, color }) => {
                    const count = categorizedOrders[key]?.length || 0;
                    const isActive = activeTab === key;

                    return (
                        <button 
                            key={key} 
                            className={`tab-btn ${isActive ? 'active' : ''} tab-color-${color}`} 
                            onClick={() => setActiveTab(key)}
                        >
                            {isActive && (
                                <motion.div 
                                    className="active-tab-bg" 
                                    layoutId="activeTab" 
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                />
                            )}
                            <span className="tab-label-flex">
                                <Icon size={14} />
                                {label}
                            </span>
                            <span className={`tab-count ${count > 0 && key === 'Unconfirmed' ? 'count-unconfirmed' : ''}`}>
                                {count}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Content Area */}
            <div className="orders-list-content">
                {isLoadingPage ? (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Fetching Orders...</p>
                    </div>
                ) : (
                    <AnimatePresence mode='wait'>
                        {categorizedOrders[activeTab]?.length > 0 ? (
                            <motion.div
                                key={activeTab}
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                exit={{ opacity: 0, y: 10 }}
                            >
                                {categorizedOrders[activeTab].map(order => (
                                    <motion.div key={order.shipment_details?.id || order.order_details?.id} variants={cardMotionVariants}>
                                        <OrderCard 
                                            order={order}
                                            isAccountLocked={isAccountLocked} 
                                            unpaidAmount={lockDetails.unpaid_amount || 0}
                                            isNew={newOrderIds.has(order.order_details?.id)}
                                        />
                                    </motion.div>
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div 
                                className="empty-state"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                            >
                                <Coffee size={48} color="#94a3b8" style={{ marginBottom: 15 }} />
                                <p>No orders found in {activeTab}.</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                )}
            </div>
        </div>
    );
};

export default Orders;
```

### 📁 `src/services/authService.js`
```javascript
// src/services/authService.js
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://sj1osupplierbackend1.vercel.app';

// 1. Register Supplier (Manual Signup)
const register = async (formData) => {
    const response = await axios.post(`${API_BASE_URL}/api/auth/register`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
};

// 2. Login
const login = async (credentials) => {
    const response = await axios.post(`${API_BASE_URL}/api/auth/login`, credentials);
    if (response.data.token) {
        localStorage.setItem('supplierToken', response.data.token);
    }
    return response.data;
};

// 3. 🟢 VERIFY MANUAL SIGNUP (Supports Dual Email + WhatsApp OTP)
const verifyEmail = async (email, emailOtp, whatsappOtp = null) => {
    const response = await axios.post(`${API_BASE_URL}/api/auth/verify-email`, { 
        email, 
        emailOtp, 
        whatsappOtp,
        otp: emailOtp // fallback for legacy
    });
    if (response.data.token) {
        localStorage.setItem('supplierToken', response.data.token);
    }
    return response.data;
};

// 4. Google Login
const googleLogin = async (accessToken) => {
    const response = await axios.post(`${API_BASE_URL}/api/auth/google`, { accessToken });
    if (response.data.token) {
        localStorage.setItem('supplierToken', response.data.token);
    }
    return response.data;
};

// 5. Complete Profile (For Google users)
const completeProfile = async (profileData) => {
    const token = localStorage.getItem('tempAuthToken');
    const response = await axios.post(`${API_BASE_URL}/api/auth/complete-profile`, profileData, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return response.data;
};

// 6. 🟢 VERIFY GOOGLE PHONE WHATSAPP OTP
const verifyPhoneOtp = async (otp) => {
    const token = localStorage.getItem('tempAuthToken');
    const response = await axios.post(`${API_BASE_URL}/api/auth/verify-phone-otp`, { otp }, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    if (response.data.token) {
        localStorage.setItem('supplierToken', response.data.token);
    }
    return response.data;
};

// 7. Password Recovery
const forgotPassword = async (email) => {
    const response = await axios.post(`${API_BASE_URL}/api/auth/forgot-password`, { email });
    return response.data;
};

const resetPassword = async (email, otp, newPassword) => {
    const response = await axios.post(`${API_BASE_URL}/api/auth/reset-password`, { 
        email, 
        otp, 
        newPassword 
    });
    return response.data;
};

const logout = () => {
    localStorage.removeItem('supplierToken');
    localStorage.removeItem('tempAuthToken');
};

const authService = {
    register, login, verifyEmail, forgotPassword, resetPassword, 
    googleLogin, completeProfile, verifyPhoneOtp, logout
};

export default authService;
```

### 📁 `src/services/chatService.js`
```javascript
// src/services/chatService.js
import axios from 'axios';

// The base URL for your protected chat APIs
const API_URL = 'http://localhost:4000/api/chat';

// Create a centralized Axios instance that will be used for all protected requests.
const api = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' },
});

// Use the same interceptor logic from your supplierService to automatically add the auth token.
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

// --- Service Functions ---

/**
 * Fetches all chat conversations for the logged-in supplier from your backend.
 */
const getMyChats = async () => (await api.get('/')).data;

/**
 * Fetches the message history for a specific chat from your backend.
 * @param {string} chatId The ID of the chat.
 */
const getMessagesForChat = async (chatId) => (await api.get(`/${chatId}/messages`)).data;


const chatService = {
    getMyChats,
    getMessagesForChat,
};

export default chatService;
```

### 📁 `src/services/supplierService.js`
```javascript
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

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && (error.response.status === 401 || error.response.status === 403) && error.response.data.type !== 'ACCESS_DENIED_DEBT') {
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
};

export default supplierService;
```

