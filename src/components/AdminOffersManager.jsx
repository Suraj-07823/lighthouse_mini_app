import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Trash2, Save, CheckCircle, X, Upload, ImagePlus,
    Eye, EyeOff, Star, ToggleLeft, ToggleRight, ChevronDown, ChevronUp, Edit3
} from 'lucide-react';
import {
    loadAllOffers, saveAllOffers, newOfferTemplate, OFFER_CATEGORIES
} from '../lib/offersStore';

// ─── Image Upload Sub-component ────────────────────────────────────────────────
function MiniImageUpload({ imageUrl, onImageChange, onImageRemove }) {
    const inputRef = useRef(null);
    const [dragging, setDragging] = useState(false);

    const processFile = useCallback((file) => {
        if (!file || !file.type.startsWith('image/')) return;
        const reader = new FileReader();
        reader.onload = (e) => onImageChange(e.target.result);
        reader.readAsDataURL(file);
    }, [onImageChange]);

    if (imageUrl) {
        return (
            <div className="relative rounded-xl overflow-hidden border border-white/10 group h-36">
                <img src={imageUrl} alt="Offer" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 items-center justify-center">
                    <button onClick={() => inputRef.current?.click()} className="px-3 py-1.5 rounded-lg bg-amber-400 text-[#07111e] text-xs font-bold">Replace</button>
                    <button onClick={onImageRemove} className="px-3 py-1.5 rounded-lg bg-rose-500/80 text-white text-xs font-bold">Remove</button>
                </div>
                <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={e => processFile(e.target.files[0])} />
            </div>
        );
    }

    return (
        <div
            onDrop={e => { e.preventDefault(); setDragging(false); processFile(e.dataTransfer.files[0]); }}
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onClick={() => inputRef.current?.click()}
            className={`rounded-xl border-2 border-dashed cursor-pointer flex flex-col items-center justify-center gap-2 py-6 transition-all duration-300 ${dragging ? 'border-amber-400 bg-amber-400/10' : 'border-white/15 bg-white/3 hover:border-amber-400/40'}`}
        >
            <ImagePlus size={22} className={dragging ? 'text-amber-400' : 'text-white/30'} />
            <p className="text-white/40 text-xs font-sans">Drag & drop or click to upload</p>
            <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={e => processFile(e.target.files[0])} />
        </div>
    );
}

// ─── Single Offer Edit Form ────────────────────────────────────────────────────
function OfferEditCard({ offer, onUpdate, onDelete, onDuplicate }) {
    const [expanded, setExpanded] = useState(false);

    const field = "w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white placeholder-white/25 focus:outline-none focus:border-amber-400/60 transition-colors font-sans text-sm resize-none";
    const label = "block text-[10px] uppercase tracking-widest text-white/50 font-sans mb-1.5";

    const set = (key, val) => onUpdate({ ...offer, [key]: val });

    const categoryMeta = OFFER_CATEGORIES.find(c => c.id === offer.category);

    return (
        <div className={`rounded-2xl border transition-all duration-300 ${offer.active ? 'border-white/10 bg-white/[0.04]' : 'border-white/5 bg-white/[0.02] opacity-60'}`}>
            {/* Card Header */}
            <div className="p-4 flex items-center gap-3">
                {/* Active toggle */}
                <button onClick={() => set('active', !offer.active)} className="shrink-0 transition-colors" title={offer.active ? 'Hide from visitors' : 'Show to visitors'}>
                    {offer.active
                        ? <ToggleRight size={36} className="text-amber-400" strokeWidth={1.5} />
                        : <ToggleLeft size={36} className="text-white/25" strokeWidth={1.5} />}
                </button>

                {/* Title / Category */}
                <div className="flex-1 min-w-0">
                    <p className="font-sans font-semibold text-white truncate text-sm">{offer.title || <span className="text-white/30 italic">Untitled Offer</span>}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-white/40 font-sans">{categoryMeta?.label || offer.category}</span>
                        {offer.featured && <span className="text-[10px] text-amber-400 font-bold">★ Featured</span>}
                        {!offer.active && <span className="text-[10px] text-rose-400/80">Hidden</span>}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 shrink-0">
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors"
                        title={expanded ? 'Collapse' : 'Edit'}
                    >
                        <Edit3 size={15} />
                    </button>
                    <button
                        onClick={onDuplicate}
                        className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors"
                        title="Duplicate"
                    >
                        <Plus size={15} />
                    </button>
                    <button
                        onClick={onDelete}
                        className="p-2 rounded-lg text-white/40 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                        title="Delete"
                    >
                        <Trash2 size={15} />
                    </button>
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="p-2 rounded-lg text-white/40 hover:text-white transition-colors"
                    >
                        {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </button>
                </div>
            </div>

            {/* Expanded Edit Form */}
            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                    >
                        <div className="border-t border-white/10 p-4 space-y-4">
                            {/* Row 1: Title + Subtitle */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className={label}>Title *</label>
                                    <input type="text" value={offer.title} onChange={e => set('title', e.target.value)} className={field} placeholder="e.g. Splash & Stay Combo" />
                                </div>
                                <div>
                                    <label className={label}>Subtitle</label>
                                    <input type="text" value={offer.subtitle} onChange={e => set('subtitle', e.target.value)} className={field} placeholder="e.g. Best Value Package" />
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <label className={label}>Description</label>
                                <textarea rows={3} value={offer.description} onChange={e => set('description', e.target.value)} className={field} placeholder="Describe the offer in detail..." />
                            </div>

                            {/* Row 2: Category + Discount */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className={label}>Category</label>
                                    <select
                                        value={offer.category}
                                        onChange={e => set('category', e.target.value)}
                                        className={field + " cursor-pointer"}
                                        style={{ background: '#1a1a2e' }}
                                    >
                                        {OFFER_CATEGORIES.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.label}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className={label}>Discount %</label>
                                    <input type="number" min="0" max="100" value={offer.discount} onChange={e => set('discount', e.target.value)} className={field} placeholder="e.g. 20" />
                                </div>
                            </div>

                            {/* Row 3: Prices */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className={label}>Original Price (₹)</label>
                                    <input type="text" value={offer.originalPrice} onChange={e => set('originalPrice', e.target.value)} className={field} placeholder="e.g. 4800" />
                                </div>
                                <div>
                                    <label className={label}>Discounted Price (₹)</label>
                                    <input type="text" value={offer.discountedPrice} onChange={e => set('discountedPrice', e.target.value)} className={field} placeholder="e.g. 3599" />
                                </div>
                            </div>

                            {/* Row 4: Valid For + Promo Code */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className={label}>Valid For</label>
                                    <input type="text" value={offer.validFor} onChange={e => set('validFor', e.target.value)} className={field} placeholder="e.g. 2 Adults + 2 Children" />
                                </div>
                                <div>
                                    <label className={label}>Promo Code</label>
                                    <input type="text" value={offer.promoCode} onChange={e => set('promoCode', e.target.value.toUpperCase())} className={field + " font-mono uppercase tracking-widest"} placeholder="e.g. SPLASH25" />
                                </div>
                            </div>

                            {/* Row 5: End Date + Button Text */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className={label}>Valid Upto (End Date)</label>
                                    <input
                                        type="datetime-local"
                                        value={offer.endDate ? offer.endDate.slice(0, 16) : ''}
                                        onChange={e => set('endDate', e.target.value ? new Date(e.target.value).toISOString() : '')}
                                        className={field}
                                        style={{ colorScheme: 'dark' }}
                                    />
                                </div>
                                <div>
                                    <label className={label}>Button Text</label>
                                    <input type="text" value={offer.buttonText} onChange={e => set('buttonText', e.target.value)} className={field} placeholder="e.g. Book Now" />
                                </div>
                            </div>

                            {/* Row 6: Applicable Day */}
                            <div>
                                <label className={label}>Applicable Day</label>
                                <select 
                                    value={offer.validDays || 'all'} 
                                    onChange={e => set('validDays', e.target.value)}
                                    className={field + " cursor-pointer"}
                                    style={{ background: '#1a1a2e' }}
                                >
                                    <option value="all">All Days</option>
                                    <option value="sunday">Sunday</option>
                                    <option value="monday">Monday</option>
                                    <option value="tuesday">Tuesday</option>
                                    <option value="wednesday">Wednesday</option>
                                    <option value="thursday">Thursday</option>
                                    <option value="friday">Friday</option>
                                    <option value="saturday">Saturday</option>
                                </select>
                            </div>

                            {/* Image Upload */}
                            <div>
                                <label className={label}>Offer Image (optional)</label>
                                <MiniImageUpload
                                    imageUrl={offer.imageUrl}
                                    onImageChange={url => set('imageUrl', url)}
                                    onImageRemove={() => set('imageUrl', null)}
                                />
                            </div>

                            {/* Toggles: Featured + New */}
                            <div className="flex flex-wrap gap-3 pt-2">
                                <button
                                    onClick={() => set('featured', !offer.featured)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold uppercase tracking-widest transition-all ${offer.featured ? 'border-amber-400/50 bg-amber-400/10 text-amber-300' : 'border-white/10 text-white/40 hover:border-white/20'}`}
                                >
                                    <Star size={13} />
                                    {offer.featured ? 'Featured ✓' : 'Mark as Featured'}
                                </button>
                                <button
                                    onClick={() => set('isNew', !offer.isNew)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold uppercase tracking-widest transition-all ${offer.isNew ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300' : 'border-white/10 text-white/40 hover:border-white/20'}`}
                                >
                                    {offer.isNew ? '"New" Badge ✓' : 'Add "New" Badge'}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── Main Admin Offers Manager ─────────────────────────────────────────────────
export default function AdminOffersManager() {
    const [offers, setOffers] = useState(loadAllOffers);
    const [saved, setSaved] = useState(false);
    const [activeTab, setActiveTab] = useState('all');

    const handleSave = () => {
        saveAllOffers(offers);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const handleAdd = () => {
        const tpl = newOfferTemplate();
        setOffers(prev => [tpl, ...prev]);
        setSaved(false);
    };

    const handleUpdate = (updated) => {
        setOffers(prev => prev.map(o => o.id === updated.id ? updated : o));
        setSaved(false);
    };

    const handleDelete = (id) => {
        if (!window.confirm('Delete this offer? This cannot be undone.')) return;
        setOffers(prev => prev.filter(o => o.id !== id));
        setSaved(false);
    };

    const handleDuplicate = (offer) => {
        const dup = { ...offer, id: `offer-${Date.now()}`, title: offer.title + ' (Copy)', isNew: true };
        setOffers(prev => {
            const idx = prev.findIndex(o => o.id === offer.id);
            const next = [...prev];
            next.splice(idx + 1, 0, dup);
            return next;
        });
        setSaved(false);
    };

    const tabs = [
        { id: 'all', label: 'All' },
        { id: 'active', label: 'Active' },
        { id: 'hidden', label: 'Hidden' },
    ];

    const displayed = offers.filter(o => {
        if (activeTab === 'active') return o.active;
        if (activeTab === 'hidden') return !o.active;
        return true;
    });

    const activeCount = offers.filter(o => o.active).length;
    const hiddenCount = offers.filter(o => !o.active).length;

    return (
        <div className="space-y-5">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                    <h2 className="font-serif text-2xl text-white mb-1">Offers & Combos</h2>
                    <p className="text-white/40 text-sm font-sans">
                        {activeCount} active · {hiddenCount} hidden · {offers.length} total
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <AnimatePresence mode="wait">
                        {saved ? (
                            <motion.div key="saved" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs uppercase tracking-widest font-sans"
                            >
                                <CheckCircle size={14} /> Saved!
                            </motion.div>
                        ) : (
                            <motion.button key="save" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                                onClick={handleSave}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#07111e] font-bold text-xs uppercase tracking-widest shadow-[0_4px_16px_rgba(237,197,97,0.3)] transition-all"
                            >
                                <Save size={14} /> Save All
                            </motion.button>
                        )}
                    </AnimatePresence>
                    <button
                        onClick={handleAdd}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/20 text-white text-xs uppercase tracking-widest font-sans hover:bg-white/10 transition-colors"
                    >
                        <Plus size={14} /> Add Offer
                    </button>
                </div>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2">
                {tabs.map(t => (
                    <button
                        key={t.id}
                        onClick={() => setActiveTab(t.id)}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${activeTab === t.id ? 'bg-white/15 text-white' : 'text-white/40 hover:text-white'}`}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            {/* Offer Cards */}
            <div className="space-y-3">
                <AnimatePresence>
                    {displayed.length === 0 ? (
                        <div className="text-center py-16 text-white/30 font-sans text-sm">
                            No offers here. Click <strong className="text-white/50">+ Add Offer</strong> to create one.
                        </div>
                    ) : displayed.map(offer => (
                        <motion.div
                            key={offer.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0, overflow: 'hidden' }}
                            transition={{ duration: 0.2 }}
                        >
                            <OfferEditCard
                                offer={offer}
                                onUpdate={handleUpdate}
                                onDelete={() => handleDelete(offer.id)}
                                onDuplicate={() => handleDuplicate(offer)}
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Bottom Save */}
            {offers.length > 3 && (
                <button
                    onClick={handleSave}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#07111e] font-bold text-xs uppercase tracking-widest transition-all shadow-[0_4px_16px_rgba(237,197,97,0.2)]"
                >
                    <Save size={16} /> Save All Changes
                </button>
            )}
        </div>
    );
}
