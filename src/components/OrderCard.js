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

    let mainOpts = {};
    try {
        mainOpts = typeof mainItem.options === 'string' ? JSON.parse(mainItem.options) : (mainItem.options || {});
    } catch (_) { mainOpts = {}; }
    const variantColor = mainOpts.color && mainOpts.color !== 'null' ? mainOpts.color : null;
    const variantSize = mainOpts.size && mainOpts.size !== 'null' ? mainOpts.size : null;

    const isUnverifiedLocked = order.is_unverified_locked === true;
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
                            )}

                            {isReseller && (
                                <div className="reseller-info-tag">
                                    Reseller: <strong>{resellerName}</strong>{resellerBrand && resellerBrand !== resellerName ? ` (${resellerBrand})` : ''}
                                </div>
                            )}

                            {isUnverifiedLocked && (
                                <div style={{ fontSize: '11px', color: '#b45309', background: '#fffbeb', border: '1px solid #fde68a', padding: '4px 8px', borderRadius: '6px', fontWeight: 700, marginTop: '5px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                    <Lock size={11} /> Customer details locked — Verify CNIC & Bank Proof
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
