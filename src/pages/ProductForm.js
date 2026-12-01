// src/pages/ProductForm.js

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import imageCompression from 'browser-image-compression';
import supplierService from '../services/supplierService';

// --- DATA IMPORTS ---
import { categoryAttributes } from '../data/attributes';
import { colorFamilies } from '../data/colors';
import { sizeGroups } from '../data/sizes';

// --- COMPONENT IMPORTS ---
import AttributesOverlay from '../components/AttributesOverlay';
import VariantsOverlay from '../components/VariantsOverlay';
import WarrantyOverlay from '../components/WarrantyOverlay';
import ColorBankOverlay from '../components/ColorBankOverlay';
import SizeBankOverlay from '../components/SizeBankOverlay';
import CategoryOverlay from '../components/CategoryOverlay';

import './ProductForm.css';

// --- ICONS ---
const Icons = {
    Camera: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>,
    Video: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>,
    Trash: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>,
    Close: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>,
    ChevronDown: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>,
    Back: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>,
    Bold: () => <span style={{ fontWeight: 'bold', fontSize: '14px' }}>B</span>,
    Italic: () => <span style={{ fontStyle: 'italic', fontSize: '14px', fontFamily: 'serif' }}>I</span>,
    H1: () => <span style={{ fontWeight: 'bold', fontSize: '12px' }}>H1</span>,
    H2: () => <span style={{ fontWeight: 'bold', fontSize: '11px' }}>H2</span>,
    List: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line></svg>,
    Warranty: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>,
    Palette: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5"></circle><circle cx="17.5" cy="10.5" r=".5"></circle><circle cx="8.5" cy="7.5" r=".5"></circle><circle cx="6.5" cy="12.5" r=".5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>,
    Ruler: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h20"></path><path d="M6 12v-2"></path><path d="M10 12v-4"></path><path d="M14 12v-4"></path><path d="M18 12v-2"></path></svg>,
    Edit: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>,
    Sun: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><path d="M12 1v2"></path><path d="M12 21v2"></path><path d="M4.22 4.22l1.42 1.42"></path><path d="M18.36 18.36l1.42 1.42"></path><path d="M1 12h2"></path><path d="M21 12h2"></path><path d="M4.22 19.78l1.42-1.42"></path><path d="M18.36 5.64l1.42-1.42"></path></svg>,
    Info: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>,
    Warning: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>,
    Check: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
};

// --- CONSTANTS ---
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000';
const UPLOAD_API_URL = process.env.REACT_APP_UPLOAD_API_URL || API_BASE_URL;

const initialProductState = {
    title: '', description: '', price: '', discounted_price: '',
    quantity: '', status: 'In Stock', category_id: '', main_category_id: '',
    attributes: {}, variants: [], image_urls: [], video_url: '',
    shipping_details: 'Standard', package_information: '', season: 'No Season',
    custom_season: '', pkg_length: '', pkg_width: '', pkg_height: '',
    pkg_unit: 'cm', pkg_weight: '', pkg_weight_unit: 'g',
    main_color: '', main_size: '',
    imported_region: 'Pakistan', custom_region: '',
    warranty_type: '', warranty_details: '',
    shardKey: ''
};

const safeParseJSON = (jsonString, defaultValue) => {
    try {
        const parsed = JSON.parse(jsonString);
        return parsed === null ? defaultValue : parsed;
    } catch (e) {
        return defaultValue;
    }
};

const buildComparableSnapshot = (prod, imgs, vType, upVidUrl, ytUrl) => JSON.stringify({
    title: prod.title || '',
    description: prod.description || '',
    price: String(prod.price ?? ''),
    discounted_price: String(prod.discounted_price ?? ''),
    quantity: String(prod.quantity ?? ''),
    status: prod.status || 'In Stock',
    category_id: String(prod.category_id ?? ''),
    main_color: prod.main_color || '',
    main_size: prod.main_size || '',
    imported_region: prod.imported_region || 'Pakistan',
    custom_region: prod.custom_region || '',
    season: prod.season || 'No Season',
    warranty_type: prod.warranty_type || '',
    warranty_details: prod.warranty_details || '',
    shipping_details: prod.shipping_details || 'Standard',
    pkg_length: String(prod.pkg_length ?? ''),
    pkg_width: String(prod.pkg_width ?? ''),
    pkg_height: String(prod.pkg_height ?? ''),
    pkg_unit: prod.pkg_unit || 'cm',
    pkg_weight: String(prod.pkg_weight ?? ''),
    pkg_weight_unit: prod.pkg_weight_unit || 'g',
    attributes: prod.attributes || {},
    variants: prod.variants || [],
    images: imgs.filter(i => !i.isUploading).map(i => i.url),
    videoType: vType,
    videoUrl: vType === 'youtube' ? (ytUrl || '') : (upVidUrl || '')
});

// --- REGION SELECTOR ---
const RegionSelector = ({ value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const regions = [
        { id: 'Pakistan', label: 'Pakistan', img: '/pakistan.png' },
        { id: 'China', label: 'China', img: '/china.png' },
        { id: 'Custom', label: 'Other / Custom', img: '/custom.png' }
    ];
    const selected = regions.find(r => r.id === value) || regions[0];

    return (
        <div className="custom-flag-dropdown">
            <div className="flag-trigger" onClick={() => setIsOpen(!isOpen)}>
                <div className="flag-info">
                    <img src={selected.img} alt="" className="selector-custom-flag-icon" />
                    <span>{selected.label}</span>
                </div>
                <Icons.ChevronDown />
            </div>
            {isOpen && (
                <div className="flag-options slide-in-down">
                    {regions.map(r => (
                        <div key={r.id} className={`flag-opt ${value === r.id ? 'active' : ''}`}
                            onClick={() => { onChange(r.id); setIsOpen(false); }}>
                            <img src={r.img} alt="" className="selector-custom-flag-icon" />
                            <span>{r.label}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// --- SEASON SELECTOR ---
const SeasonSelector = ({ value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const seasons = [
        { id: 'Summer', label: 'Summer', img: '/summer.png' },
        { id: 'Winter', label: 'Winter', img: '/winter.png' },
        { id: 'Spring', label: 'Spring', img: '/spring.png' },
        { id: 'Autumn', label: 'Autumn', img: '/autumn.png' },
        { id: 'No Season', label: 'All Season / None', img: '/custom.png' }
    ];
    const selected = seasons.find(s => s.id === value) || seasons[4];

    return (
        <div className="custom-flag-dropdown">
            <div className="flag-trigger" onClick={() => setIsOpen(!isOpen)}>
                <div className="flag-info">
                    <img src={selected.img} alt="" className="selector-custom-season-icon" />
                    <span>{selected.label}</span>
                </div>
                <Icons.ChevronDown />
            </div>
            {isOpen && (
                <div className="flag-options slide-in-down">
                    {seasons.map(s => (
                        <div key={s.id} className={`flag-opt ${value === s.id ? 'active' : ''}`}
                            onClick={() => { onChange(s.id); setIsOpen(false); }}>
                            <img src={s.img} alt="" className="selector-custom-season-icon" />
                            <span>{s.label}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// --- MAIN PRODUCT FORM ---
const ProductForm = ({ setIsLoading }) => {
    const { productId } = useParams();
    const navigate = useNavigate();
    const isEditMode = Boolean(productId);
    const textAreaRef = useRef(null);
    const videoInputRef = useRef(null);

    const [product, setProduct] = useState(initialProductState);
    const [categories, setCategories] = useState([]);

    // Media & Uploads
    const [activeImages, setActiveImages] = useState([]);
    const [videoType, setVideoType] = useState('upload');
    const [videoFile, setVideoFile] = useState(null);
    const [videoPreviewUrl, setVideoPreviewUrl] = useState('');
    const [isVideoUploading, setIsVideoUploading] = useState(false);
    const [videoProgress, setVideoProgress] = useState(0);
    const [uploadedVideoUrl, setUploadedVideoUrl] = useState('');
    const [youtubeUrl, setYoutubeUrl] = useState('');

    const [isDragging, setIsDragging] = useState(false);
    const [validationErrors, setValidationErrors] = useState([]);
    const [showErrorPopup, setShowErrorPopup] = useState(false);
    const [showShippingGuide, setShowShippingGuide] = useState(true);

    // Overlay States
    const [showAttributes, setShowAttributes] = useState(false);
    const [showVariants, setShowVariants] = useState(false);
    const [showCategories, setShowCategories] = useState(false);
    const [showColorBank, setShowColorBank] = useState(false);
    const [showSizeBank, setShowSizeBank] = useState(false);
    const [showWarranty, setShowWarranty] = useState(false);

    // Unsaved Changes & R2 Cleanup States
    const [showUnsavedModal, setShowUnsavedModal] = useState(false);
    const [isDiscarding, setIsDiscarding] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');

    const initialSnapshotRef = useRef('');
    const isInitializedRef = useRef(false);
    const sessionUploadedUrlsRef = useRef(new Set()); // ONLY newly uploaded URLs in this session!
    const pendingNavPathRef = useRef('/products');
    const allowLeaveRef = useRef(false);
    const sentinelPushedRef = useRef(false);
    const isDirtyRef = useRef(false);
    const videoAbortRef = useRef(null);
    const imageAbortRef = useRef(null);

    // Compute dirty state
    const hasUnsavedChanges = isInitializedRef.current && (
        buildComparableSnapshot(product, activeImages, videoType, uploadedVideoUrl, youtubeUrl) !== initialSnapshotRef.current ||
        activeImages.some(i => i.isUploading) ||
        isVideoUploading
    );
    isDirtyRef.current = hasUnsavedChanges;

    // Helper: Delete specific URLs from Cloudflare R2 safely
    const deleteMediaFromR2 = useCallback(async (urlsToDelete) => {
        const list = Array.from(new Set(urlsToDelete)).filter(Boolean);
        if (list.length === 0) return;
        try {
            const token = localStorage.getItem('supplierToken');
            await fetch(`${UPLOAD_API_URL}/api/delete-media`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ urls: list }),
                keepalive: true
            });
            list.forEach(u => sessionUploadedUrlsRef.current.delete(u));
        } catch (err) {
            console.warn("R2 cleanup warning:", err.message);
        }
    }, []);

    // Cleanup video preview object URL on unmount
    useEffect(() => {
        return () => {
            if (videoPreviewUrl) URL.revokeObjectURL(videoPreviewUrl);
        };
    }, [videoPreviewUrl]);

    // Load Data
    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            isInitializedRef.current = false;
            sessionUploadedUrlsRef.current = new Set();

            try {
                const cats = await supplierService.getCategories();
                setCategories(cats);

                if (isEditMode) {
                    const pData = await supplierService.getProductById(productId);
                    if (pData) {
                        const parent = cats.find(c => String(c.id) === String(pData.category_id))?.parent_id || '';
                        const finalImages = Array.isArray(pData.image_urls)
                            ? pData.image_urls
                            : safeParseJSON(pData.image_urls, []);

                        const loadedImages = finalImages.map(url => ({
                            id: url,
                            url: url,
                            isUploading: false,
                            progress: 100
                        }));
                        setActiveImages(loadedImages);

                        let loadedVideoType = 'upload';
                        let loadedUploadedVid = '';
                        let loadedYoutube = '';

                        if (pData.video_url) {
                            if (pData.video_url.includes('youtube') || pData.video_url.includes('youtu.be')) {
                                loadedVideoType = 'youtube';
                                loadedYoutube = pData.video_url;
                            } else {
                                loadedVideoType = 'upload';
                                loadedUploadedVid = pData.video_url;
                            }
                        }
                        setVideoType(loadedVideoType);
                        setUploadedVideoUrl(loadedUploadedVid);
                        setYoutubeUrl(loadedYoutube);

                        let l = '', w = '', h = '', unit = 'cm', weight = '', weightUnit = 'g';
                        if (pData.package_information) {
                            const info = pData.package_information.replace(/"/g, '');
                            const parts = info.split(',');
                            if (parts[0]) {
                                const dimPart = parts[0].trim().split(' ');
                                if (dimPart[1]) unit = dimPart[1];
                                if (dimPart[0]) {
                                    const dims = dimPart[0].split('x');
                                    if (dims[0]) l = dims[0];
                                    if (dims[1]) w = dims[1];
                                    if (dims[2]) h = dims[2];
                                }
                            }
                            if (parts[1]) {
                                const wStr = parts[1].trim();
                                if (wStr.includes('kg')) {
                                    weightUnit = 'kg';
                                    weight = wStr.replace('kg', '').trim();
                                } else {
                                    weightUnit = 'g';
                                    weight = wStr.replace('g', '').trim();
                                }
                            }
                        }

                        const loadedProduct = {
                            ...initialProductState,
                            ...pData,
                            main_category_id: parent,
                            attributes: safeParseJSON(pData.attributes, {}),
                            variants: safeParseJSON(pData.variants, []),
                            main_color: safeParseJSON(pData.colors, [])[0] || '',
                            main_size: safeParseJSON(pData.sizes, [])[0] || '',
                            imported_region: ['Pakistan', 'China'].includes(pData.imported_region) ? pData.imported_region : 'Custom',
                            custom_region: (!['Pakistan', 'China'].includes(pData.imported_region)) ? pData.imported_region : '',
                            warranty_type: safeParseJSON(pData.warranty_details, {}).type || '',
                            warranty_details: safeParseJSON(pData.warranty_details, {}).info || '',
                            season: pData.season || 'No Season',
                            pkg_length: l || '',
                            pkg_width: w || '',
                            pkg_height: h || '',
                            pkg_unit: unit || 'cm',
                            pkg_weight: weight || '',
                            pkg_weight_unit: weightUnit || 'g',
                            sku: pData.sku
                        };
                        setProduct(loadedProduct);
                        initialSnapshotRef.current = buildComparableSnapshot(
                            loadedProduct, loadedImages, loadedVideoType, loadedUploadedVid, loadedYoutube
                        );
                        isInitializedRef.current = true;
                    }
                } else {
                    initialSnapshotRef.current = buildComparableSnapshot(
                        initialProductState, [], 'upload', '', ''
                    );
                    isInitializedRef.current = true;
                }
            } catch (e) {
                console.error("Load Data Error:", e);
                setError("Error loading data");
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, [isEditMode, productId, setIsLoading]);

    // Register Global Navigation Guard (for Bottom Nav, Top Header, Browser Back & Tab Close)
    useEffect(() => {
        window.__sj10UnsavedGuard = (targetPath) => {
            if (isDirtyRef.current && !allowLeaveRef.current) {
                pendingNavPathRef.current = targetPath || '/products';
                setShowUnsavedModal(true);
                return true; // Blocked, modal opened
            }
            return false;
        };

        const handlePopState = () => {
            if (isDirtyRef.current && !allowLeaveRef.current) {
                window.history.pushState({ sj10FormGuard: true }, '', window.location.href);
                pendingNavPathRef.current = '/products';
                setShowUnsavedModal(true);
            }
        };

        const handleBeforeUnload = (e) => {
            if (isDirtyRef.current && !allowLeaveRef.current) {
                e.preventDefault();
                e.returnValue = '';
            }
        };

        window.addEventListener('popstate', handlePopState);
        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            window.__sj10UnsavedGuard = null;
            window.removeEventListener('popstate', handlePopState);
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, []);

    // Push a single history sentinel when form becomes dirty so Browser Back triggers popstate
    useEffect(() => {
        if (hasUnsavedChanges && !sentinelPushedRef.current && !allowLeaveRef.current) {
            sentinelPushedRef.current = true;
            window.history.pushState({ sj10FormGuard: true }, '', window.location.href);
        }
    }, [hasUnsavedChanges]);

    const handleAttemptLeave = (targetPath = '/products') => {
        if (isDirtyRef.current && !allowLeaveRef.current) {
            pendingNavPathRef.current = targetPath;
            setShowUnsavedModal(true);
        } else {
            navigate(targetPath);
        }
    };

    const handleDiscardAndLeave = async () => {
        setIsDiscarding(true);
        allowLeaveRef.current = true;

        // Cancel any active uploads
        try { videoAbortRef.current?.abort(); } catch (e) {}
        try { imageAbortRef.current?.abort(); } catch (e) {}

        // Delete ONLY newly uploaded unsaved images & video from R2
        const unsavedUrls = Array.from(sessionUploadedUrlsRef.current);
        if (unsavedUrls.length > 0) {
            await deleteMediaFromR2(unsavedUrls);
        }

        setIsDiscarding(false);
        setShowUnsavedModal(false);
        navigate(pendingNavPathRef.current || '/products');
    };

    // Input Handlers
    const handleChange = (e) => {
        const { name, value } = e.target;
        let cleanedValue = value;

        if (name === 'title') {
            let temp = value.replace(/\*/g, '').replace(/\s+/g, ' ');
            cleanedValue = temp.toLowerCase().replace(/\b\w/g, char => char.toUpperCase());
        }
        if (name === 'description') {
            cleanedValue = value.replace(/\*/g, '');
        }
        setProduct(p => ({ ...p, [name]: cleanedValue }));
    };

    // Rich Text insertion
    const insertTag = (tag) => {
        const textarea = textAreaRef.current;
        if (!textarea) return;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const text = product.description;
        const before = text.substring(0, start);
        const selection = text.substring(start, end);
        const after = text.substring(end);

        let newText = '';
        if (tag === 'list') newText = before + `\n• ${selection}` + after;
        else if (tag === 'h1') newText = before + `<h1>${selection}</h1>` + after;
        else if (tag === 'h2') newText = before + `<h2>${selection}</h2>` + after;
        else newText = before + `<${tag}>${selection}</${tag}>` + after;

        setProduct(prev => ({ ...prev, description: newText }));
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(start + tag.length + 2, end + tag.length + 2);
        }, 0);
    };

    // --- IMAGE BATCH UPLOAD ---
    const processImageFiles = async (files) => {
        if (files.length === 0) return;
        if ((activeImages.length + files.length) > 15) {
            alert('Maximum 15 images total.');
            return;
        }

        const newPlaceholders = files.map(f => ({
            id: Math.random().toString(36),
            url: URL.createObjectURL(f),
            isUploading: true,
            progress: 0
        }));

        setActiveImages(prev => [...prev, ...newPlaceholders]);

        const controller = new AbortController();
        imageAbortRef.current = controller;

        try {
            const options = { maxSizeMB: 1, maxWidthOrHeight: 1920, useWebWorker: true, fileType: 'image/webp' };
            const compressedFiles = await Promise.all(
                files.map(file => imageCompression(file, options))
            );

            const formData = new FormData();
            if (product.sku) formData.append('sku', product.sku);
            compressedFiles.forEach(file => formData.append('images', file));

            const token = localStorage.getItem('supplierToken');
            const response = await axios.post(`${UPLOAD_API_URL}/api/upload`, formData, {
                signal: controller.signal,
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`
                },
                onUploadProgress: (progressEvent) => {
                    if (!progressEvent.total) return;
                    const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    setActiveImages(prev => prev.map(img =>
                        newPlaceholders.find(p => p.id === img.id)
                            ? { ...img, progress: percentCompleted }
                            : img
                    ));
                }
            });

            const { urls, sku } = response.data;
            urls.forEach(u => sessionUploadedUrlsRef.current.add(u));

            if (!product.sku || product.sku !== sku) {
                setProduct(prev => ({ ...prev, sku: sku }));
            }

            setActiveImages(prev => {
                const cleanState = prev.filter(img => !newPlaceholders.find(p => p.id === img.id));
                const realImages = urls.map(url => ({
                    id: url,
                    url: url,
                    isUploading: false,
                    progress: 100
                }));
                return [...cleanState, ...realImages];
            });
        } catch (err) {
            if (!axios.isCancel(err)) {
                console.error("Batch Upload Error:", err);
                alert("Failed to upload images. Please try again.");
            }
            setActiveImages(prev => prev.filter(img => !newPlaceholders.find(p => p.id === img.id)));
        }
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        processImageFiles(files);
        e.target.value = '';
    };

    const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
    const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
        if (files.length > 0) processImageFiles(files);
        else alert("Please drop valid image files.");
    };

    const removeImage = (id) => {
        setActiveImages(p => p.filter(i => i.id !== id));
        // If this image was newly uploaded in this unsaved session, clean it from R2 immediately
        if (sessionUploadedUrlsRef.current.has(id)) {
            deleteMediaFromR2([id]);
        }
    };

    // --- SINGLE VIDEO DIRECT R2 PRESIGNED UPLOAD (100MB MAX) ---
    const handleVideoChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (!file.type.startsWith('video/')) {
            e.target.value = '';
            return alert("Please select a valid video file.");
        }
        if (file.size > 100 * 1024 * 1024) {
            e.target.value = '';
            return alert("Video too large! Maximum allowed size is 100MB.");
        }

        // If an unsaved video existed before replacing, remove it from R2
        if (uploadedVideoUrl && sessionUploadedUrlsRef.current.has(uploadedVideoUrl)) {
            deleteMediaFromR2([uploadedVideoUrl]);
        }

        if (videoPreviewUrl) URL.revokeObjectURL(videoPreviewUrl);
        const objUrl = URL.createObjectURL(file);

        setVideoFile(file);
        setVideoPreviewUrl(objUrl);
        setUploadedVideoUrl('');
        setIsVideoUploading(true);
        setVideoProgress(0);

        const controller = new AbortController();
        videoAbortRef.current = controller;

        try {
            const token = localStorage.getItem('supplierToken');
            const presignRes = await axios.post(
                `${UPLOAD_API_URL}/api/upload-video-presign`,
                {
                    fileName: file.name,
                    contentType: file.type || 'video/mp4',
                    fileSize: file.size,
                    sku: product.sku || null
                },
                {
                    signal: controller.signal,
                    headers: { 'Authorization': `Bearer ${token}` }
                }
            );

            const { uploadUrl, publicUrl, sku, contentType } = presignRes.data;

            if (!product.sku || product.sku !== sku) {
                setProduct(prev => ({ ...prev, sku }));
            }

            await axios.put(uploadUrl, file, {
                signal: controller.signal,
                headers: { 'Content-Type': contentType },
                onUploadProgress: (p) => {
                    if (p.total) {
                        setVideoProgress(Math.round((p.loaded * 100) / p.total));
                    }
                }
            });

            sessionUploadedUrlsRef.current.add(publicUrl);
            setUploadedVideoUrl(publicUrl);
        } catch (err) {
            if (!axios.isCancel(err)) {
                console.error("Direct Video Upload Error:", err);
                alert(err?.response?.data?.message || "Video upload failed. Please try again.");
            }
            setVideoFile(null);
            if (objUrl) URL.revokeObjectURL(objUrl);
            setVideoPreviewUrl('');
            setUploadedVideoUrl('');
            setVideoProgress(0);
            if (videoInputRef.current) videoInputRef.current.value = '';
        } finally {
            setIsVideoUploading(false);
        }
    };

    const removeVideo = () => {
        try { videoAbortRef.current?.abort(); } catch (e) {}
        if (uploadedVideoUrl && sessionUploadedUrlsRef.current.has(uploadedVideoUrl)) {
            deleteMediaFromR2([uploadedVideoUrl]);
        }
        if (videoPreviewUrl) URL.revokeObjectURL(videoPreviewUrl);
        setVideoFile(null);
        setVideoPreviewUrl('');
        setUploadedVideoUrl('');
        setYoutubeUrl('');
        setVideoProgress(0);
        setIsVideoUploading(false);
        if (videoInputRef.current) videoInputRef.current.value = '';
    };

    const handleCategorySelect = (mainId, subId) => setProduct(p => ({ ...p, main_category_id: mainId, category_id: subId, attributes: {} }));

    const getCatNames = () => {
        const m = categories.find(c => String(c.id) === String(product.main_category_id));
        const s = categories.find(c => String(c.id) === String(product.category_id));
        if (m && s) return `${m.name} > ${s.name}`;
        return "Select Category";
    };

    // Save Product Core Logic (Used by both Form Submit & Unsaved Popup "Save Changes")
    const performSave = async (targetAfterSave = '/products') => {
        const errors = [];

        if (!product.title.trim()) errors.push("Product Title is required.");
        if (!product.description.trim()) errors.push("Product Description is required.");
        if (!product.category_id) errors.push("Category selection is required.");

        const hasVariants = product.variants && product.variants.length > 0;
        if (!hasVariants) {
            if (!product.main_color) errors.push("Main Color is required (No Variants added).");
            if (!product.main_size) errors.push("Main Size is required (No Variants added).");
        }

        if (!product.imported_region || (product.imported_region === 'Custom' && !product.custom_region.trim())) {
            errors.push("Imported Region selection is required.");
        }

        if (!product.price || parseFloat(product.price) <= 0) errors.push("Valid Product Price is required.");
        if (!product.quantity || parseInt(product.quantity, 10) < 0) errors.push("Valid Stock Quantity is required.");

        if (!product.pkg_weight || parseFloat(product.pkg_weight) <= 0) errors.push("Package Weight must be greater than 0.");
        if (!product.pkg_length || parseFloat(product.pkg_length) <= 0) errors.push("Package Length must be greater than 0.");
        if (!product.pkg_width || parseFloat(product.pkg_width) <= 0) errors.push("Package Width must be greater than 0.");
        if (!product.pkg_height || parseFloat(product.pkg_height) <= 0) errors.push("Package Height must be greater than 0.");

        if (errors.length > 0) {
            setValidationErrors(errors);
            setShowErrorPopup(true);
            window.scrollTo(0, 0);
            return;
        }

        if (activeImages.some(i => i.isUploading) || isVideoUploading) {
            return alert("Please wait for images/video upload to finish.");
        }

        setIsLoading(true);
        setIsSaving(true);
        setError('');

        try {
            const finalImages = activeImages.map(i => i.url);
            const finalVideo = videoType === 'youtube' ? youtubeUrl : uploadedVideoUrl;
            const pkgInfo = `${product.pkg_length}x${product.pkg_width}x${product.pkg_height} ${product.pkg_unit}, ${product.pkg_weight}${product.pkg_weight_unit}`;

            const payload = {
                ...product,
                price: parseFloat(product.price),
                quantity: parseInt(product.quantity, 10),
                image_urls: finalImages,
                video_url: finalVideo || null,
                package_information: pkgInfo,
                colors: product.main_color ? [product.main_color] : [],
                sizes: product.main_size ? [product.main_size] : [],
                imported_region: product.imported_region === 'Custom' ? product.custom_region : product.imported_region,
                warranty_details: JSON.stringify({ type: product.warranty_type, info: product.warranty_details }),
                season: product.season,
                variants: product.variants.map(v => ({ ...v, price: parseFloat(v.price), stock: parseInt(v.stock, 10) }))
            };

            if (isEditMode) await supplierService.updateProduct(productId, payload);
            else await supplierService.createProduct(payload);

            // Clean up any session-uploaded URLs that are NOT in final saved product
            const keptSet = new Set([...finalImages, ...(finalVideo ? [finalVideo] : [])]);
            const orphanedUrls = Array.from(sessionUploadedUrlsRef.current).filter(u => !keptSet.has(u));
            if (orphanedUrls.length > 0) {
                deleteMediaFromR2(orphanedUrls);
            }
            sessionUploadedUrlsRef.current.clear();

            allowLeaveRef.current = true;
            setIsLoading(false);
            setIsSaving(false);
            setTimeout(() => navigate(targetAfterSave || '/products'), 50);
        } catch (e) {
            setIsLoading(false);
            setIsSaving(false);
            setError("Failed to save product.");
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        performSave('/products');
    };

    const hasVideoAttached = Boolean(uploadedVideoUrl || videoFile || isVideoUploading);

    return (
        <div className="product-form-container">
            {/* PORTAL OVERLAYS */}
            <CategoryOverlay isOpen={showCategories} onClose={() => setShowCategories(false)} categories={categories} onSelect={handleCategorySelect} />
            <ColorBankOverlay isOpen={showColorBank} onClose={() => setShowColorBank(false)} colorData={colorFamilies} onSelect={(c) => setProduct(p => ({ ...p, main_color: c }))} />
            <SizeBankOverlay isOpen={showSizeBank} onClose={() => setShowSizeBank(false)} onSelect={(s) => setProduct(p => ({ ...p, main_size: s }))} sizeGroups={sizeGroups} />
            <AttributesOverlay isOpen={showAttributes} onClose={() => setShowAttributes(false)} onSave={(attrs) => setProduct(p => ({ ...p, attributes: attrs }))} subCategoryId={product.category_id} existingAttributes={product.attributes} attributeData={categoryAttributes} />
            <VariantsOverlay isOpen={showVariants} onClose={() => setShowVariants(false)} onSave={(vars) => setProduct(p => ({ ...p, variants: vars }))} existingVariants={product.variants} colorData={colorFamilies} uploadedImages={activeImages} />
            <WarrantyOverlay isOpen={showWarranty} onClose={() => setShowWarranty(false)} initialData={{ type: product.warranty_type, info: product.warranty_details }} onSave={(type, info) => setProduct(p => ({ ...p, warranty_type: type, warranty_details: info }))} />

            {/* BEAUTIFUL UNSAVED CHANGES CONFIRMATION POPUP */}
            {showUnsavedModal && (
                <div className="custom-error-popup-overlay" onClick={() => !isDiscarding && setShowUnsavedModal(false)}>
                    <div className="unsaved-modal-card scale-in-entry" onClick={e => e.stopPropagation()}>
                        <div className="unsaved-icon-circle">
                            <Icons.Warning />
                        </div>
                        <h3 className="unsaved-title">Save Unsaved Changes?</h3>
                        <p className="unsaved-subtitle">
                            {isEditMode
                                ? "Aapne is product mein kuch changes kiye hain. Kya aap inhein save karna chahte hain ya discard karna chahte hain?"
                                : "Aapne abhi tak yeh product save nahi ki. Agar aap discard karenge to upload hui images/video storage se remove ho jayengi."}
                        </p>

                        <div className="unsaved-actions-stack">
                            <button
                                type="button"
                                className="unsaved-btn-save"
                                disabled={isSaving || isDiscarding}
                                onClick={() => {
                                    setShowUnsavedModal(false);
                                    performSave(pendingNavPathRef.current || '/products');
                                }}
                            >
                                <Icons.Check /> {isSaving ? 'Saving...' : 'Save Changes'}
                            </button>

                            <button
                                type="button"
                                className="unsaved-btn-discard"
                                disabled={isSaving || isDiscarding}
                                onClick={handleDiscardAndLeave}
                            >
                                <Icons.Trash /> {isDiscarding ? 'Cleaning Storage...' : 'Discard & Delete Unsaved Media'}
                            </button>

                            <button
                                type="button"
                                className="unsaved-btn-keep"
                                disabled={isSaving || isDiscarding}
                                onClick={() => setShowUnsavedModal(false)}
                            >
                                Keep Editing
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* VALIDATION ERROR POPUP */}
            {showErrorPopup && (
                <div className="custom-error-popup-overlay">
                    <div className="custom-error-popup scale-in-entry">
                        <div className="popup-warning-header">
                            <Icons.Warning />
                            <h4>Action Required</h4>
                        </div>
                        <p className="popup-desc-text">Please resolve the following required fields before saving:</p>
                        <ul className="popup-error-list-view">
                            {validationErrors.map((err, i) => (
                                <li key={i}>{err}</li>
                            ))}
                        </ul>
                        <button type="button" className="popup-understand-btn" onClick={() => setShowErrorPopup(false)}>
                            Understood
                        </button>
                    </div>
                </div>
            )}

            {/* HEADER WITH BACK BUTTON */}
            <div className="form-header form-header-with-back">
                <button type="button" className="pf-back-btn" onClick={() => handleAttemptLeave('/products')}>
                    <Icons.Back /> <span>Back</span>
                </button>
                <h1>{isEditMode ? 'Edit Product' : 'Add New Product'}</h1>
            </div>

            <form onSubmit={handleSubmit} className="product-form">

                {/* 1. BASIC DETAILS */}
                <div className="form-card">
                    <h3>Basic Details</h3>
                    <div className="form-group full-width">
                        <label>Product Title <span className="red">*</span></label>
                        <input type="text" name="title" value={product.title} onChange={handleChange} placeholder="e.g., Premium Cotton Summer Shirt" required />
                        <small className="helper-text">Include key details like material and style.</small>
                    </div>

                    <div
                        className={`media-section mt-20 drag-drop-zone ${isDragging ? 'dragging' : ''}`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                    >
                        <label className="section-title">
                            Media Gallery {isDragging && <span className="drag-active-text">(Drop Images Here!)</span>}
                        </label>
                        <div className="toggle-row">
                            <button type="button" className={videoType === 'upload' ? 'active' : ''} onClick={() => setVideoType('upload')}>Upload</button>
                            <button type="button" className={videoType === 'youtube' ? 'active' : ''} onClick={() => setVideoType('youtube')}>YouTube</button>
                        </div>

                        <div className="media-buttons">
                            <div className="upload-box">
                                <input type="file" multiple accept="image/*" id="img-in" onChange={handleImageChange} />
                                <label htmlFor="img-in"><Icons.Camera /><span>Images</span></label>
                            </div>
                            {videoType === 'upload' && (
                                <div className={`upload-box video-box ${hasVideoAttached ? 'disabled-video-box' : ''}`}>
                                    <input
                                        ref={videoInputRef}
                                        type="file"
                                        accept="video/*"
                                        id="vid-in"
                                        onChange={handleVideoChange}
                                        disabled={hasVideoAttached}
                                    />
                                    <label htmlFor="vid-in" title={hasVideoAttached ? "Only 1 video allowed. Delete current video to replace." : "Upload 1 Video (Max 100MB)"}>
                                        <Icons.Video />
                                        <span>{hasVideoAttached ? '1/1 Video' : 'Video (1)'}</span>
                                    </label>
                                </div>
                            )}
                        </div>

                        <p className="drag-drop-hint">Tip: You can drag & drop up to 15 images + upload 1 product video (Max 100MB).</p>

                        {videoType === 'youtube' && <input type="text" className="yt-input" placeholder="Paste YouTube Link (e.g. https://youtu.be/...)" value={youtubeUrl} onChange={e => setYoutubeUrl(e.target.value)} />}

                        <div className="previews">
                            {activeImages.map(img => (
                                <div key={img.id} className="preview-item">
                                    <img src={img.url} alt="" />
                                    {img.isUploading && (
                                        <div className="media-upload-overlay">
                                            <span className="media-pct">{img.progress}%</span>
                                            <div className="prog-overlay"><div className="bar" style={{ width: `${img.progress}%` }}></div></div>
                                        </div>
                                    )}
                                    <button type="button" className="del-btn" onClick={() => removeImage(img.id)}><Icons.Trash /></button>
                                </div>
                            ))}
                            {(uploadedVideoUrl || videoFile) && videoType === 'upload' && (
                                <div className="preview-item video-item">
                                    <video src={videoPreviewUrl || uploadedVideoUrl} controls />
                                    {isVideoUploading && (
                                        <div className="media-upload-overlay">
                                            <div className="vid-spinner"></div>
                                            <span className="media-pct">Uploading {videoProgress}%</span>
                                            <div className="prog-overlay"><div className="bar" style={{ width: `${videoProgress}%` }}></div></div>
                                        </div>
                                    )}
                                    <button type="button" className="del-btn" onClick={removeVideo} title="Remove Video"><Icons.Trash /></button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="form-group full-width mt-20">
                        <label>Description <span className="red">*</span></label>
                        <div className="rich-text-wrapper">
                            <div className="rich-toolbar">
                                <button type="button" onClick={() => insertTag('b')} title="Bold"><Icons.Bold /></button>
                                <button type="button" onClick={() => insertTag('i')} title="Italic"><Icons.Italic /></button>
                                <button type="button" onClick={() => insertTag('h1')} title="Heading 1"><Icons.H1 /></button>
                                <button type="button" onClick={() => insertTag('h2')} title="Heading 2"><Icons.H2 /></button>
                                <button type="button" onClick={() => insertTag('list')} title="Bullet List"><Icons.List /></button>
                            </div>
                            <textarea ref={textAreaRef} name="description" rows="5" value={product.description} onChange={handleChange} placeholder="Write a detailed description including features, care instructions, etc..."></textarea>
                        </div>
                    </div>
                </div>

                {/* 2. CATEGORY & SPECS */}
                <div className="form-card">
                    <h3>Category & Specs</h3>
                    <div className="form-group full-width">
                        <label>Category <span className="red">*</span></label>
                        <div className="cat-select-btn" onClick={() => setShowCategories(true)}>
                            <span>{getCatNames()}</span> <button type="button">Change</button>
                        </div>
                    </div>
                    <div className="btn-row">
                        <button
                            type="button"
                            className={`action-btn ${!product.category_id ? 'attr-disabled-btn' : ''}`}
                            onClick={() => {
                                if (!product.category_id) {
                                    alert("⚠️ Please select a Category first to unlock Specifications/Attributes!");
                                } else {
                                    setShowAttributes(true);
                                }
                            }}
                        >
                            {!product.category_id
                                ? 'Select Category First'
                                : (Object.keys(product.attributes).length > 0
                                    ? `✓ ${Object.keys(product.attributes).length} Attributes`
                                    : 'Add Attributes'
                                  )
                            }
                        </button>
                        <button type="button" className="action-btn" onClick={() => setShowVariants(true)}>
                            {product.variants.length > 0 ? `✓ ${product.variants.length} Variants` : 'Add Variants'}
                        </button>
                    </div>
                </div>

                {/* 3. SPECIFICATIONS */}
                <div className="form-card">
                    <h3>Specifications</h3>

                    <div className="form-group full-width">
                        <label>Imported Region <span className="red">*</span></label>
                        <RegionSelector
                            value={product.imported_region}
                            onChange={(val) => setProduct(p => ({ ...p, imported_region: val, custom_region: '' }))}
                        />
                        {product.imported_region === 'Custom' && (
                            <input
                                type="text"
                                placeholder="Enter Custom Region Name"
                                value={product.custom_region}
                                onChange={e => setProduct(p => ({ ...p, custom_region: e.target.value }))}
                                className="mt-2 animate-input"
                            />
                        )}
                    </div>

                    <div className="form-group full-width mt-10">
                        <label><Icons.Sun /> Season</label>
                        <SeasonSelector
                            value={product.season}
                            onChange={(val) => setProduct(p => ({ ...p, season: val }))}
                        />
                    </div>

                    <div className="specs-divider"></div>

                    <div className="form-group full-width">
                        <label>Warranty</label>
                        {product.warranty_type ? (
                            <div className="warranty-active-display" onClick={() => setShowWarranty(true)}>
                                <div className="w-icon-box"><Icons.Warranty /></div>
                                <div className="w-text-content">
                                    <span className="w-title">{product.warranty_type}</span>
                                    <span className="w-desc">{product.warranty_details ? product.warranty_details.substring(0, 40) + '...' : 'No details added'}</span>
                                </div>
                                <div className="w-edit"><Icons.Edit /></div>
                            </div>
                        ) : (
                            <button type="button" className="add-warranty-btn" onClick={() => setShowWarranty(true)}>
                                <Icons.Warranty /> <span>Add Warranty</span>
                            </button>
                        )}
                    </div>

                    <div className="specs-divider"></div>

                    <div className="spec-info-alert">
                        {product.variants.length === 0
                            ? <><span className="red">⚠️ Required:</span> No variants added? Select Color & Size below.</>
                            : <><span className="blue">ℹ️ Optional:</span> Set default display options.</>
                        }
                    </div>

                    <div className="form-grid mt-10">
                        <div className="form-group">
                            <label><Icons.Palette /> Main Color {product.variants.length === 0 && <span className="red">*</span>}</label>
                            <div className="bank-select-trigger" onClick={() => setShowColorBank(true)}>
                                {product.main_color ? (
                                    <span className="selected-val">
                                        <span className="dot" style={{ background: product.main_color === 'Multicolor' ? 'linear-gradient(135deg, #ff0000, #ffff00, #00ff00, #0000ff)' : (colorFamilies.find(c => c.name === product.main_color)?.hex || '#ccc') }}></span>
                                        {product.main_color}
                                    </span>
                                ) : <span className="placeholder">Select Color...</span>}
                                <Icons.ChevronDown />
                            </div>
                        </div>

                        <div className="form-group">
                            <label><Icons.Ruler /> Main Size {product.variants.length === 0 && <span className="red">*</span>}</label>
                            <div className="bank-select-trigger" onClick={() => setShowSizeBank(true)}>
                                <span className={product.main_size ? "selected-val" : "placeholder"}>
                                    {product.main_size || "Select Size..."}
                                </span>
                                <Icons.ChevronDown />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 4. PRICING & INVENTORY */}
                <div className="form-card">
                    <h3>Pricing & Inventory</h3>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Price (PKR) <span className="red">*</span></label>
                            <input type="number" name="price" value={product.price} onChange={handleChange} placeholder="e.g. 2499" />
                        </div>
                        <div className="form-group">
                            <label>Discount Price (PKR)</label>
                            <input type="number" name="discounted_price" value={product.discounted_price} onChange={handleChange} placeholder="e.g. 1999" />
                        </div>
                        <div className="form-group">
                            <label>Stock Quantity <span className="red">*</span></label>
                            <input type="number" name="quantity" value={product.quantity} onChange={handleChange} placeholder="e.g. 50" />
                        </div>
                        <div className="form-group">
                            <label>Status</label>
                            <select name="status" value={product.status} onChange={handleChange}>
                                <option>In Stock</option>
                                <option>Out of Stock</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* 5. SHIPPING */}
                <div className="form-card">
                    <h3>Shipping Information</h3>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Shipping Type <span className="red">*</span></label>
                            <select name="shipping_details" value={product.shipping_details} onChange={handleChange}>
                                <option>Standard</option>
                                <option>Express</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Package Weight <span className="red">*</span></label>
                            <div className="flex-grp">
                                <input type="number" name="pkg_weight" value={product.pkg_weight} onChange={handleChange} placeholder="e.g. 250" />
                                <select name="pkg_weight_unit" value={product.pkg_weight_unit} onChange={handleChange}>
                                    <option>g</option>
                                    <option>kg</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="specs-divider"></div>

                    <label className="section-subtitle-shipping">Package Dimensions <span className="red">*</span></label>
                    <div className="shipping-dimensions-row mt-10">
                        <div className="dim-input-box">
                            <label>Length <span className="red">*</span></label>
                            <input type="number" name="pkg_length" placeholder="Length" value={product.pkg_length} onChange={handleChange} />
                        </div>
                        <div className="dim-input-box">
                            <label>Width <span className="red">*</span></label>
                            <input type="number" name="pkg_width" placeholder="Width" value={product.pkg_width} onChange={handleChange} />
                        </div>
                        <div className="dim-input-box">
                            <label>Height <span className="red">*</span></label>
                            <input type="number" name="pkg_height" placeholder="Height" value={product.pkg_height} onChange={handleChange} />
                        </div>
                        <div className="dim-input-box">
                            <label>Unit</label>
                            <select name="pkg_unit" value={product.pkg_unit} onChange={handleChange}>
                                <option>cm</option>
                                <option>in</option>
                            </select>
                        </div>
                    </div>

                    {showShippingGuide && (
                        <div className="shipping-instructions-card mt-15">
                            <Icons.Info />
                            <div className="instruction-text-block">
                                <strong>Detailed Courier Guidance:</strong>
                                <p>Sahi dimensions (Length, Width, Height) aur accurate weight daalna intehai laazmi hai. Logistics companies (jaise TCS, Leopards, Trax) dynamically package ke volumetric weight par rate calculate karti hain. Agar galat measurements dali jayein toh courier hub par parcel delay, return, ya extra penalty charges lag sakte hain.</p>
                            </div>
                            <button
                                type="button"
                                className="dismiss-guide-btn"
                                onClick={() => setShowShippingGuide(false)}
                                title="Dismiss guidelines"
                            >
                                <Icons.Close />
                            </button>
                        </div>
                    )}
                </div>

                <div className="form-footer">
                    <button type="button" className="cancel-btn" onClick={() => handleAttemptLeave('/products')}>Cancel</button>
                    <button type="submit" className="save-btn" disabled={isSaving}>
                        {isSaving ? 'Saving...' : 'Save Product'}
                    </button>
                </div>
                {error && <p className="error-text">{error}</p>}
            </form>
        </div>
    );
};

export default ProductForm;