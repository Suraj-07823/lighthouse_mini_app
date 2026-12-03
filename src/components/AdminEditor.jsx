import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ScrollText, Save, LogOut, EyeOff, ToggleLeft, ToggleRight,
    CheckCircle, ImagePlus, Type, Upload, X, Trash2, Tag
} from 'lucide-react';
import AdminOffersManager from './AdminOffersManager';

const STORAGE_KEY = 'lighthouse_offer_content_v5';

export const DEFAULT_OFFER = {
    enabled: false, // Hidden — set to true to restore
    mode: 'image',       
    imageUrl: '/assets/Offers/splashology_offer.jpg',
    title: 'Splashology Offer',
    subtitle: 'Buy One Get One',
    description: 'Introducing Splashology for college students! Buy One Get One - Wetter The Better.',
    promoCode: 'BOGO',
    buttonText: 'Book Now',
};

export function loadOfferContent() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? { ...DEFAULT_OFFER, ...JSON.parse(saved) } : DEFAULT_OFFER;
    } catch {
        return DEFAULT_OFFER;
    }
}

function saveOfferContent(content) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
}

// ─── Text Preview ────────────────────────────────────────────────────────────
function TextPreview({ content }) {
    return (
        <div className="flex flex-col items-center w-full max-w-xs mx-auto select-none">
            <div className="h-8 bg-gradient-to-b from-[#8B4513] via-[#D2691E] to-[#8B4513] rounded-full w-[105%] shadow-md border border-[#5c4033] flex items-center justify-between px-2">
                <div className="w-3 h-3 rounded-full bg-[#FFD700] border border-[#B8860B]" />
                <div className="w-3 h-3 rounded-full bg-[#FFD700] border border-[#B8860B]" />
            </div>
            <div className="bg-[#f4e4bc] w-[95%] border-x border-[#8B4513]/40 shadow-[inset_0_0_40px_rgba(139,69,19,0.3)] relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#8B4513 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                <div className="p-6 text-center text-[#5c4033] flex flex-col items-center relative z-10">
                    <h2 className="font-serif text-xl font-bold mb-1 text-[#3e2723] uppercase tracking-widest border-b-2 border-[#8B4513]/30 pb-3 w-full">
                        {content.title || 'Title'}
                    </h2>
                    <h3 className="font-sans text-sm text-[#8B4513] font-bold mt-3 mb-1 uppercase tracking-[0.2em]">
                        {content.subtitle || 'Subtitle'}
                    </h3>
                    <p className="font-serif text-xs mb-4 leading-relaxed text-[#4a3219]">
                        {content.description || 'Description goes here...'}
                    </p>
                    <div className="bg-[#e8d5a5] border-2 border-dashed border-[#8B4513] rounded-lg px-6 py-3 mb-4">
                        <p className="text-[10px] text-[#8B4513] uppercase tracking-[0.3em] mb-1 font-bold">Present this token</p>
                        <p className="font-mono text-lg text-[#3e2723] tracking-[0.2em] font-bold">{content.promoCode || 'CODE'}</p>
                    </div>
                    <button className="bg-gradient-to-b from-[#8B4513] to-[#5c4033] text-[#f4e4bc] font-bold uppercase tracking-widest py-2 px-6 rounded text-xs border border-[#3e2723]">
                        {content.buttonText || 'Button'}
                    </button>
                </div>
            </div>
            <div className="h-8 bg-gradient-to-t from-[#8B4513] via-[#D2691E] to-[#8B4513] rounded-full w-[105%] shadow-md border border-[#5c4033] flex items-center justify-between px-2">
                <div className="w-3 h-3 rounded-full bg-[#FFD700] border border-[#B8860B]" />
                <div className="w-3 h-3 rounded-full bg-[#FFD700] border border-[#B8860B]" />
            </div>
        </div>
    );
}

// ─── Image Preview (inside scroll frame) ─────────────────────────────────────
function ImagePreview({ imageUrl }) {
    return (
        <div className="flex flex-col items-center w-full max-w-xs mx-auto select-none">
            <div className="h-8 bg-gradient-to-b from-[#8B4513] via-[#D2691E] to-[#8B4513] rounded-full w-[105%] shadow-md border border-[#5c4033] flex items-center justify-between px-2">
                <div className="w-3 h-3 rounded-full bg-[#FFD700] border border-[#B8860B]" />
                <div className="w-3 h-3 rounded-full bg-[#FFD700] border border-[#B8860B]" />
            </div>
            <div className="bg-[#f4e4bc] w-[95%] border-x border-[#8B4513]/40 shadow-[inset_0_0_40px_rgba(139,69,19,0.3)] overflow-hidden relative">
                <div className="absolute inset-0 opacity-10 pointer-events-none z-10" style={{ backgroundImage: 'radial-gradient(#8B4513 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                <img
                    src={imageUrl}
                    alt="Offer"
                    className="w-full h-auto object-cover max-h-72 relative z-0"
                />
            </div>
            <div className="h-8 bg-gradient-to-t from-[#8B4513] via-[#D2691E] to-[#8B4513] rounded-full w-[105%] shadow-md border border-[#5c4033] flex items-center justify-between px-2">
                <div className="w-3 h-3 rounded-full bg-[#FFD700] border border-[#B8860B]" />
                <div className="w-3 h-3 rounded-full bg-[#FFD700] border border-[#B8860B]" />
            </div>
        </div>
    );
}

// ─── Image Upload Zone ────────────────────────────────────────────────────────
function ImageUploadZone({ imageUrl, onImageChange, onImageRemove }) {
    const inputRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);

    const processFile = useCallback((file) => {
        if (!file || !file.type.startsWith('image/')) return;
        const reader = new FileReader();
        reader.onload = (e) => onImageChange(e.target.result);
        reader.readAsDataURL(file);
    }, [onImageChange]);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        processFile(file);
    }, [processFile]);

    const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
    const handleDragLeave = () => setIsDragging(false);
    const handleFileInput = (e) => processFile(e.target.files[0]);

    if (imageUrl) {
        return (
            <div className="relative rounded-2xl overflow-hidden border border-white/10 group">
                <img
                    src={imageUrl}
                    alt="Uploaded offer"
                    className="w-full h-56 object-cover"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
                    <button
                        onClick={() => inputRef.current?.click()}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 text-[#07111e] font-bold text-xs uppercase tracking-widest"
                    >
                        <Upload size={14} /> Replace Image
                    </button>
                    <button
                        onClick={onImageRemove}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500/80 text-white font-bold text-xs uppercase tracking-widest"
                    >
                        <Trash2 size={14} /> Remove
                    </button>
                </div>
                <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFileInput} />
            </div>
        );
    }

    return (
        <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => inputRef.current?.click()}
            className={`
                relative rounded-2xl border-2 border-dashed transition-all duration-300 cursor-pointer
                flex flex-col items-center justify-center gap-4 py-12 px-6
                ${isDragging
                    ? 'border-amber-400 bg-amber-400/10 scale-[1.01]'
                    : 'border-white/15 bg-white/3 hover:border-amber-400/50 hover:bg-white/5'
                }
            `}
        >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${isDragging ? 'bg-amber-400/20 scale-110' : 'bg-white/5'}`}>
                <ImagePlus size={26} className={isDragging ? 'text-amber-400' : 'text-white/30'} />
            </div>
            <div className="text-center">
                <p className="font-sans text-white/70 font-semibold mb-1">
                    {isDragging ? 'Drop image here' : 'Drag & drop an image'}
                </p>
                <p className="text-white/30 text-xs font-sans">or click to browse — PNG, JPG, WEBP, GIF</p>
            </div>
            <div className="flex items-center gap-2 px-5 py-2 rounded-xl bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-widest">
                <Upload size={12} /> Browse File
            </div>
            <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFileInput} />
        </div>
    );
}

// ─── Main Editor ──────────────────────────────────────────────────────────────
export default function AdminEditor() {
    const navigate = useNavigate();
    const [content, setContent] = useState(loadOfferContent);
    const [saved, setSaved] = useState(false);
    const [activeTab, setActiveTab] = useState('offers'); // 'offers' | 'letter'

    const handleChange = (e) => {
        const { name, value } = e.target;
        setContent(prev => ({ ...prev, [name]: value }));
        setSaved(false);
    };

    const handleToggle = () => {
        setContent(prev => ({ ...prev, enabled: !prev.enabled }));
        setSaved(false);
    };

    const handleModeSwitch = (mode) => {
        setContent(prev => ({ ...prev, mode }));
        setSaved(false);
    };

    const handleImageChange = (dataUrl) => {
        setContent(prev => ({ ...prev, imageUrl: dataUrl }));
        setSaved(false);
    };

    const handleImageRemove = () => {
        setContent(prev => ({ ...prev, imageUrl: null }));
        setSaved(false);
    };

    const handleSave = () => {
        saveOfferContent(content);
        setSaved(true);
        window.dispatchEvent(new Event('offerContentUpdated'));
        setTimeout(() => setSaved(false), 3000);
    };

    const handleLogout = () => {
        sessionStorage.removeItem('adminAuthenticated');
        navigate('/admin');
    };

    const handleReset = () => {
        setContent(DEFAULT_OFFER);
        setSaved(false);
    };

    const fieldClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-amber-400/60 transition-colors font-sans resize-none";
    const labelClass = "block text-xs uppercase tracking-widest text-white/50 font-sans mb-2";

    const isImageMode = content.mode === 'image';

    return (
        <div className="min-h-screen bg-[#07111e] text-white">
            {/* ── Top Navigation Bar ── */}
            <header className="sticky top-0 z-50 bg-[#07111e]/80 backdrop-blur-xl border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-[0_4px_12px_rgba(237,197,97,0.4)] shrink-0">
                            <ScrollText size={18} className="text-[#07111e]" strokeWidth={2} />
                        </div>
                        <div className="min-w-0">
                            <h1 className="font-serif text-base sm:text-lg leading-tight truncate">Admin Dashboard</h1>
                            <p className="text-white/40 text-[10px] font-sans uppercase tracking-widest">Lighthouse Waterpark &amp; Resort</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <button
                            onClick={handleReset}
                            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-white/50 hover:text-white hover:border-white/20 text-xs uppercase tracking-widest font-sans transition-colors"
                        >
                            Reset
                        </button>
                        <AnimatePresence mode="wait">
                            {saved ? (
                                <motion.div
                                    key="saved"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs uppercase tracking-widest font-sans"
                                >
                                    <CheckCircle size={14} />
                                    Saved!
                                </motion.div>
                            ) : (
                                <motion.button
                                    key="save"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    onClick={handleSave}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#07111e] font-bold text-xs uppercase tracking-widest font-sans shadow-[0_4px_16px_rgba(237,197,97,0.3)] transition-all"
                                >
                                    <Save size={14} />
                                    <span className="hidden sm:inline">Save Changes</span>
                                    <span className="sm:hidden">Save</span>
                                </motion.button>
                            )}
                        </AnimatePresence>
                        <button
                            onClick={handleLogout}
                            title="Logout"
                            className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl border border-white/10 text-white/50 hover:text-rose-400 hover:border-rose-500/30 text-xs uppercase tracking-widest font-sans transition-colors"
                        >
                            <LogOut size={14} />
                            <span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* ── Tab Switcher ── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
                <div className="flex gap-1 bg-white/5 border border-white/10 rounded-2xl p-1 w-fit">
                    <button
                        onClick={() => setActiveTab('offers')}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest font-sans transition-all ${
                            activeTab === 'offers'
                                ? 'bg-amber-400 text-[#07111e] shadow-[0_2px_8px_rgba(237,197,97,0.4)]'
                                : 'text-white/50 hover:text-white'
                        }`}
                    >
                        <Tag size={13} /> Offers &amp; Combos
                    </button>
                    <button
                        onClick={() => setActiveTab('letter')}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest font-sans transition-all ${
                            activeTab === 'letter'
                                ? 'bg-amber-400 text-[#07111e] shadow-[0_2px_8px_rgba(237,197,97,0.4)]'
                                : 'text-white/50 hover:text-white'
                        }`}
                    >
                        <ScrollText size={13} /> Offer Letter
                    </button>
                </div>
            </div>

            {/* ── Main Content ── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
                {/* Offers & Combos Manager */}
                {activeTab === 'offers' && (
                    <AdminOffersManager />
                )}

                {/* Legacy Offer Letter Editor */}
                {activeTab === 'letter' && (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-10 items-start">

                    {/* ── Left Column: Edit Fields ── */}
                    <div className="space-y-6">
                        <div>
                            <h2 className="font-serif text-2xl mb-1">Edit Offer Content</h2>
                            <p className="text-white/40 text-sm font-sans">Changes reflect in the live preview. Click Save when done.</p>
                        </div>

                        {/* ── Enable / Disable Toggle ── */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center justify-between gap-4">
                            <div>
                                <p className="font-sans font-semibold text-white mb-0.5">Show Offer</p>
                                <p className="text-white/40 text-sm font-sans">Toggle the floating scroll icon on/off for all visitors.</p>
                            </div>
                            <button
                                onClick={handleToggle}
                                aria-label="Toggle offer letter visibility"
                                className="transition-colors shrink-0"
                            >
                                {content.enabled
                                    ? <ToggleRight size={44} className="text-amber-400" strokeWidth={1.5} />
                                    : <ToggleLeft size={44} className="text-white/25" strokeWidth={1.5} />
                                }
                            </button>
                        </div>

                        {/* ── Mode Switcher ── */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                            <p className="text-xs uppercase tracking-widest text-white/50 font-sans mb-3">Offer Display Mode</p>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => handleModeSwitch('text')}
                                    className={`flex flex-col items-center gap-2.5 p-4 rounded-xl border transition-all duration-300 ${!isImageMode
                                        ? 'border-amber-400/60 bg-amber-400/10 text-amber-300'
                                        : 'border-white/10 bg-white/3 text-white/40 hover:border-white/20 hover:text-white/60'
                                        }`}
                                >
                                    <Type size={22} />
                                    <div className="text-center">
                                        <p className="font-sans font-bold text-xs uppercase tracking-widest">Text Mode</p>
                                        <p className="text-[10px] mt-0.5 opacity-70">Classic scroll design</p>
                                    </div>
                                    {!isImageMode && (
                                        <span className="text-[9px] bg-amber-400/20 border border-amber-400/30 rounded-full px-2 py-0.5 uppercase tracking-widest font-bold text-amber-300">Active</span>
                                    )}
                                </button>
                                <button
                                    onClick={() => handleModeSwitch('image')}
                                    className={`flex flex-col items-center gap-2.5 p-4 rounded-xl border transition-all duration-300 ${isImageMode
                                        ? 'border-amber-400/60 bg-amber-400/10 text-amber-300'
                                        : 'border-white/10 bg-white/3 text-white/40 hover:border-white/20 hover:text-white/60'
                                        }`}
                                >
                                    <ImagePlus size={22} />
                                    <div className="text-center">
                                        <p className="font-sans font-bold text-xs uppercase tracking-widest">Image Mode</p>
                                        <p className="text-[10px] mt-0.5 opacity-70">Upload a custom image</p>
                                    </div>
                                    {isImageMode && (
                                        <span className="text-[9px] bg-amber-400/20 border border-amber-400/30 rounded-full px-2 py-0.5 uppercase tracking-widest font-bold text-amber-300">Active</span>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* ── Conditional: Image Upload or Text Fields ── */}
                        <AnimatePresence mode="wait">
                            {isImageMode ? (
                                <motion.div
                                    key="image-panel"
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.25 }}
                                    className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5"
                                >
                                    <div>
                                        <p className={labelClass}>Upload Offer Image</p>
                                        <p className="text-white/30 text-xs font-sans mb-4">
                                            This image will be displayed inside the scroll for all visitors. Recommended: portrait orientation, max 5 MB.
                                        </p>
                                        <ImageUploadZone
                                            imageUrl={content.imageUrl}
                                            onImageChange={handleImageChange}
                                            onImageRemove={handleImageRemove}
                                        />
                                    </div>
                                    {!content.imageUrl && (
                                        <p className="text-amber-400/70 text-xs font-sans flex items-center gap-1.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400/70 shrink-0" />
                                            Upload an image above to enable image mode on the live site.
                                        </p>
                                    )}
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="text-panel"
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.25 }}
                                    className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6"
                                >
                                    <div>
                                        <label className={labelClass} htmlFor="title">Main Title</label>
                                        <input id="title" type="text" name="title" value={content.title} onChange={handleChange} className={fieldClass} placeholder="e.g. Special Decree" />
                                    </div>
                                    <div>
                                        <label className={labelClass} htmlFor="subtitle">Offer Name / Subtitle</label>
                                        <input id="subtitle" type="text" name="subtitle" value={content.subtitle} onChange={handleChange} className={fieldClass} placeholder="e.g. Summer Splash 2026" />
                                    </div>
                                    <div>
                                        <label className={labelClass} htmlFor="description">Offer Description</label>
                                        <textarea id="description" name="description" value={content.description} onChange={handleChange} rows={4} className={fieldClass} placeholder="Describe the offer in detail..." />
                                    </div>
                                    <div>
                                        <label className={labelClass} htmlFor="promoCode">Promo Code</label>
                                        <input id="promoCode" type="text" name="promoCode" value={content.promoCode} onChange={handleChange} className={`${fieldClass} font-mono uppercase tracking-widest`} placeholder="e.g. SPLASH20" />
                                        <p className="text-white/30 text-xs font-sans mt-1.5">Use UPPERCASE for best appearance.</p>
                                    </div>
                                    <div>
                                        <label className={labelClass} htmlFor="buttonText">Action Button Text</label>
                                        <input id="buttonText" type="text" name="buttonText" value={content.buttonText} onChange={handleChange} className={fieldClass} placeholder="e.g. Claim Your Boon" />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Save Button (mobile) */}
                        <button
                            onClick={handleSave}
                            className="xl:hidden w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-[#07111e] font-bold uppercase tracking-widest font-sans shadow-[0_4px_16px_rgba(237,197,97,0.3)] transition-all hover:shadow-[0_4px_24px_rgba(237,197,97,0.5)]"
                        >
                            <Save size={18} />
                            Save Changes
                        </button>
                    </div>

                    {/* ── Right Column: Live Preview ── */}
                    <div className="xl:sticky xl:top-28">
                        <div className="mb-5">
                            <h2 className="font-serif text-2xl mb-1">Live Preview</h2>
                            <p className="text-white/40 text-sm font-sans">This is exactly how the offer will appear to your visitors.</p>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 flex items-center justify-center min-h-[420px]">
                            {content.enabled ? (
                                isImageMode ? (
                                    content.imageUrl ? (
                                        <ImagePreview imageUrl={content.imageUrl} />
                                    ) : (
                                        <div className="text-center">
                                            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
                                                <ImagePlus size={28} className="text-white/20" />
                                            </div>
                                            <p className="text-white/30 font-sans text-sm">No image uploaded yet.</p>
                                            <p className="text-white/20 font-sans text-xs mt-1">Upload an image on the left to see a preview.</p>
                                        </div>
                                    )
                                ) : (
                                    <TextPreview content={content} />
                                )
                            ) : (
                                <div className="text-center">
                                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
                                        <EyeOff size={28} className="text-white/20" />
                                    </div>
                                    <p className="text-white/30 font-sans text-sm">Offer is currently hidden from visitors.</p>
                                    <p className="text-white/20 font-sans text-xs mt-1">Toggle it on to show it on the site.</p>
                                </div>
                            )}
                        </div>

                        {content.enabled && (
                            <p className="text-center text-white/25 text-xs font-sans mt-3 uppercase tracking-wider">
                                ✓ This offer is live and visible to all visitors
                            </p>
                        )}
                    </div>
                </div>
                )} {/* end activeTab === 'letter' */}
            </div>
        </div>
    );
}
