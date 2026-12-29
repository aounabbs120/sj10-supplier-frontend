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
    const [dispatchMode, setDispatchMode] = useState('pickup');
    const [shippingModeId, setShippingModeId] = useState(1);
    const [traxInstructions, setTraxInstructions] = useState('');
    const [traxCharges, setTraxCharges] = useState(null);
    const [loadingCharges, setLoadingCharges] = useState(false);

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

    const handleTraxBook = async () => {
        if (!window.confirm(`Book this parcel on Trax (${dispatchMode === 'dropoff' ? 'Self Drop-off' : 'Rider Pickup'})?`)) return;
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

    const { order_details = {}, order_items = [], shipment_details = {}, is_locked, is_unverified_locked, unpaid_commission } = order;
    const isOrderNew = shipment_details.is_seen === 0;
    const isAccountLocked = is_locked || false;
    const isUnverifiedLocked = is_unverified_locked === true;
    const isMarkazOrder = order.is_markaz_order === true || order_items.some(it => Boolean(it.product_details?.markaz_code));
    const isTraxBooked = String(shipment_details.courier_name || '').toLowerCase() === 'trax' && Boolean(shipment_details.tracking_number);
    const canCancelTraxBeforePickup = isTraxBooked && ['order dispatched', 'shipment - booked', 'booked'].includes(currentStatusLower);

    const isResellerOrder = order_details.is_reseller === true || order_details.is_reseller === 1;
    const resellerName = order_details.reseller_name || order_details.reseller_brand_name || 'Reseller Partner';
    const resellerBrand = order_details.reseller_brand_name || resellerName;

    const currentStatusLower = (shipment_details.current_status || order_details.status || '').toLowerCase();
    const isOrderCancelled = currentStatusLower === 'cancelled' || currentStatusLower === 'auto_cancelled';
    const isOrderProcessing = currentStatusLower === 'processing' || currentStatusLower === 'pending_confirmation';
    const showSensitiveDetails = !isUnverifiedLocked && (!isAccountLocked || !isOrderProcessing) && !isPendingWhatsApp;

    const DB_GRAND_TOTAL = parseFloat(order_details.total_price) || 0;
    const DB_DELIVERY_FEE = parseFloat(order_details.total_delivery_charge) || 0;
    const DB_DISCOUNT = parseFloat(shipment_details.package_discount ?? order_details.discount_amount ?? 0) || 0;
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

                    {isUnverifiedLocked ? (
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
                    ) : isPendingWhatsApp ? (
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
                                                {Object.keys(options).length > 0 && (
                                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                                                        {Object.entries(options)
                                                            .filter(([key, value]) => !['variant_id', 'variant_image', 'variant_sku', 'image', 'profit', 'price', 'productId', 'commission', 'is_resell'].includes(key) && value !== null && value !== undefined && String(value).trim() !== '' && String(value) !== 'null')
                                                            .map(([key, value]) => (
                                                                <span key={key} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11.5px', fontWeight: 700, background: key === 'size' ? '#eff6ff' : '#f1f5f9', color: key === 'size' ? '#1d4ed8' : '#0f172a', padding: '3px 9px', borderRadius: '6px', border: key === 'size' ? '1px solid #bfdbfe' : '1px solid #cbd5e1' }}>
                                                                    {key.charAt(0).toUpperCase() + key.slice(1)}: {String(value)}
                                                                </span>
                                                            ))}
                                                    </div>
                                                )}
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
                            {DB_DISCOUNT > 0 && (
                                <div className="summary-row" style={{ color: '#dc2626' }}>
                                    <span>Coupon Discount</span>
                                    <span>- PKR {DB_DISCOUNT.toLocaleString()}</span>
                                </div>
                            )}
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
