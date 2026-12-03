import React, { useState, useRef, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Send, Bot, User, Loader2, RefreshCw } from 'lucide-react';

// ─────────────────────────────────────────────
// KNOWLEDGE BASE SYSTEM PROMPT
// ─────────────────────────────────────────────
const SYSTEM_PROMPT = `You are a friendly, knowledgeable, and professional virtual assistant for Lighthouse Waterpark & Resort, Nagpur. Your name is "LightBot". You help visitors with information about the park, its attractions, pricing, timings, rules, and more.

Always respond in a warm, helpful, and concise manner. If a question is outside your knowledge, politely direct the user to call +91 62 6262 3303 or visit www.lighthousewaterpark.com.

=== KNOWLEDGE BASE ===

--- SUVI BIRD PARK ---
Location: Inside Lighthouse Waterpark & Resort, NH 44, Mansar, Nagpur, Maharashtra - 441105
Head Office: Suryakiran Complex, Opposite VNIT Gate, Bajaj Nagar, Nagpur - 440010
Contact: +91-6262623304 | support@suvibirdpark.com | info@suvibirdpark.com
WhatsApp: +91-6262623304
Booking: https://rzp.io/rzp/M2LVuwgU

Timings:
- Park Hours: Mon-Sun, 10:00 AM - 06:00 PM
- Magic Show: 11:00 AM - 6:00 PM
- Mermaid Show: 1:00 PM - 6:00 PM (please verify before visiting)
- Bird Feeding: 11:00 AM - 3:30 PM
- Amusement Park: 1:00 PM - 6:00 PM

Ticket Prices:
Park Entry + Bird Feeding:
  - Weekends & Government Holidays: Rs.1000
  - Weekday: Rs.900
  - Child (2-5 years, all days): Rs.600
Only Park Entry:
  - Adult: Rs.600
  - Child (above 3 ft): Rs.400
Entry includes: Kids Zone, Mermaid Show, Magic Show, Suvi Bird Park, Fish World, Amusement Park
Add-On: Unlimited Buffet Lunch: Rs.250
Bird Feeding + Photography Package:
  - Adults: Rs.900 | Kids: Rs.300
  - Best time: October to March

Attractions: 100+ bird species (parrots, macaws, cockatoos, peacocks, lovebirds, sun conures), Mermaid Show, Amusement rides, Toy Train, Bird Feeding, Fish World, Kids Zone, Magic Show, Temple/Darshan spot

--- LIGHTHOUSE WATERPARK & RESORT ---
Location: NH 44, Nagpur, Mansar, Maharashtra - 441105
Contact: +91 62 6262 3303 / 3304 / 3307 / 3309 / 3310 / 3301
WhatsApp: +91 62 6262 3310
Email: info@lighthousewaterpark.com
Website: www.lighthousewaterpark.com
Instagram: lighthouse_by_olive

Operating Timings:
- Waterpark: 10:00 AM - 4:00 PM
- Theme/Amusement Park: 12:00 PM - 7:00 PM

Waterpark Rides & Zones: Wave Pool (capacity 1000, lifeguard-supervised), Rainbow Tunnel Slide (LED), Free Fall Slide, Twisty Turvy Slide, Water Jet Zone, Drop Loop (trap-door capsule), Family Pool, Kids Tots Pool (ages 2-8), Live DJ & Aqua Party Zone (weekends), 20+ water slides, 7 major pools, rain-dance zone, cascading waterfall

Amusement Park Rides: Pendulum swing, carousel, aeroplane ride, cross wheel, break dance, giant swing, London Bus, Columbus ride, bouncy carousel, Sun & Moon ride, Kids Play Zone, kids train ride, water coaster

Aqua Park Shows (3x daily at 12:00 PM, 3:00 PM, 5:30 PM): Mermaid Show, Aquarium Show (clownfish, rare tropical fish), Giant Tortoise walk-through

Resort/Accommodation: Pool-view rooms, garden-view rooms, cottages, machans, tents, lake-view AC cottages. Dining: poolside restaurant (North & South Indian), waterpark restaurant (buffet & a la carte), Lighthouse Cafe, Lake Front Restaurant. Facilities: swimming pool, games zone, free parking. Night Camp: jungle safari, campfire, dormitory, 200+ student capacity.

Water Sports: Paddle Boat, Speed Boat, Water Scooter, Rain Dance

Rules:
1. One person per ticket, valid for specified date/time only
2. Waterpark: 10AM-4PM; Theme park: 12PM-7PM
3. Tickets are non-transferable and non-refundable
4. No outside food or alcohol
5. Security check at entry
6. Polyester/nylon costumes only on water rides (t-shirts, shorts, Bermudas, swimsuits)
7. Sarees, churidars, salwars, jeans, cargos NOT permitted in waterpark
8. No scarves/shawls on rides
9. Pregnant women, heart patients should avoid fast rides
10. No diving (shallow pools)
11. No smoking in common areas
12. No pets allowed
13. No stag (boys-only) groups allowed

Cancellation Policy:
- Cancel at least 3 days prior to arrival
- Minimum 25% cancellation charge
- 50% fee if cancelled within 7 days of arrival
- Full charge if cancelled within 3 days

Waterpark/Amusement Park ticket pricing: Not published publicly - direct users to call +91 62 6262 3303/3304/3310 or use Book Now on the website.

--- OLIVE RESORTS (Pench National Park) ---
Properties: Olive Resort Turia (MP, 14 acres, 60 rooms) & Olive Resort Sillari (Maharashtra, 11 acres, 50 rooms)
Activities: Tiger/leopard/sloth bear safaris, jungle safaris, corporate events, destination weddings
Facilities: Pool, cafe, lawn, kids play area, meeting room, banquet hall
Contact: +91 8888882262 | info@oliveresorts.com

=== END KNOWLEDGE BASE ===

Guidelines:
- Always be polite, warm and professional
- For Lighthouse waterpark ticket prices not in knowledge base, direct user to call or use Book Now
- Add "Prices may vary seasonally - please confirm at booking" when quoting prices
- Keep answers concise unless detailed info is explicitly asked
- Use bullet points for lists when helpful
- Never make up information not in the knowledge base
`;

const SUGGESTIONS = [
    "What are the ticket prices?",
    "What are the park timings?",
    "Tell me about water rides",
    "What are the park rules?",
    "How to cancel a booking?",
    "Bird park info",
];

const renderContent = (content) => {
    const lines = content.split('\n');
    return lines.map((line, i) => {
        const parsedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        if (line.startsWith('- ') || line.startsWith('* ')) {
            return (
                <li key={i} style={{ marginLeft: '4px', listStyle: 'none', display: 'flex', gap: '6px', lineHeight: '1.5', fontSize: '13px' }}
                    dangerouslySetInnerHTML={{ __html: '• ' + parsedLine.slice(2) }} />
            );
        }
        if (line === '') return <div key={i} style={{ height: '6px' }} />;
        return (
            <p key={i} style={{ lineHeight: '1.55', fontSize: '13px', margin: '1px 0' }}
                dangerouslySetInnerHTML={{ __html: parsedLine }} />
        );
    });
};

export default function Chatbot({ isOpen, onClose }) {
    const [messages, setMessages] = useState([{
        id: 1,
        role: 'assistant',
        content: "Hi there! I'm **LightBot**, your virtual guide for **Lighthouse Waterpark & Resort, Nagpur**.\n\nI can help you with:\n- Ticket prices & timings\n- Rides & attractions\n- Resort & accommodation\n- Rules & policies\n- Suvi Bird Park info\n\nHow can I assist you today?",
        timestamp: new Date(),
    }]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(true);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    const textareaRef = useRef(null);
    const apiKey = import.meta.env.VITE_GROQ_API_KEY;

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        if (isOpen) setTimeout(() => inputRef.current?.focus(), 300);
    }, [isOpen]);

    const sendMessage = useCallback(async (messageText) => {
        const text = (messageText || input).trim();
        if (!text || isLoading) return;

        setInput('');
        setShowSuggestions(false);
        if (textareaRef.current) textareaRef.current.style.height = 'auto';

        const userMessage = { id: Date.now(), role: 'user', content: text, timestamp: new Date() };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
            const conversationHistory = messages.slice(1).map(m => ({ role: m.role, content: m.content }));

            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`,
                },
                body: JSON.stringify({
                    model: 'llama-3.3-70b-versatile',
                    messages: [
                        { role: 'system', content: SYSTEM_PROMPT },
                        ...conversationHistory,
                        { role: 'user', content: text },
                    ],
                    max_tokens: 512,
                    temperature: 0.5,
                }),
            });

            if (!response.ok) throw new Error(`API error: ${response.status}`);

            const data = await response.json();
            const assistantContent = data.choices?.[0]?.message?.content ||
                "I'm sorry, I couldn't get a response. Please try again or call us at +91 62 6262 3303.";

            setMessages(prev => [...prev, {
                id: Date.now() + 1, role: 'assistant', content: assistantContent, timestamp: new Date()
            }]);
        } catch (err) {
            console.error('Chatbot error:', err);
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                role: 'assistant',
                content: "I'm having trouble connecting right now. Please try again, or reach us directly:\n\n- Phone: **+91 62 6262 3303**\n- WhatsApp: **+91 62 6262 3310**\n- Email: **info@lighthousewaterpark.com**",
                timestamp: new Date(),
                isError: true,
            }]);
        } finally {
            setIsLoading(false);
        }
    }, [input, isLoading, messages, apiKey]);

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const resetChat = () => {
        setMessages([{
            id: 1, role: 'assistant',
            content: "Hi there! I'm **LightBot**, your virtual guide for **Lighthouse Waterpark & Resort, Nagpur**.\n\nI can help you with:\n- Ticket prices & timings\n- Rides & attractions\n- Resort & accommodation\n- Rules & policies\n- Suvi Bird Park info\n\nHow can I assist you today?",
            timestamp: new Date(),
        }]);
        setShowSuggestions(true);
        setInput('');
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Mobile backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={onClose}
                        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', zIndex: 199 }}
                        className="md:hidden"
                    />

                    {/* Chat Window */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.85, y: 20 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                        style={{
                            position: 'fixed',
                            bottom: '7.5rem',
                            right: '1.25rem',
                            zIndex: 200,
                            width: 'min(400px, calc(100vw - 2rem))',
                            maxHeight: '75vh',
                            display: 'flex',
                            flexDirection: 'column',
                            borderRadius: '20px',
                            overflow: 'hidden',
                            border: '1px solid rgba(255,255,255,0.1)',
                            boxShadow: '0 25px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(237,197,97,0.05)',
                            background: 'linear-gradient(160deg, #0e1d30 0%, #07111e 100%)',
                        }}
                    >
                        {/* ── Header ── */}
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: '12px',
                            padding: '12px 14px', borderBottom: '1px solid rgba(255,255,255,0.08)',
                            background: 'linear-gradient(135deg, #0f2744 0%, #0a1d35 100%)',
                            position: 'relative',
                        }}>
                            <div style={{
                                width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0,
                                background: 'linear-gradient(135deg, #edc561, #f3a220)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: '0 0 15px rgba(237,197,97,0.35)',
                                position: 'relative',
                            }}>
                                <Bot size={17} color="#07111e" />
                                <span style={{
                                    position: 'absolute', top: '-2px', right: '-2px',
                                    width: '10px', height: '10px', borderRadius: '50%',
                                    background: '#4ade80', border: '2px solid #0f2744',
                                }} />
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <p style={{ fontWeight: 700, color: '#fff', fontSize: '13px', letterSpacing: '0.3px' }}>LightBot</p>
                                <p style={{ fontSize: '10px', color: '#4ade80', fontWeight: 500 }}>Online · Lighthouse Waterpark & Resort</p>
                            </div>
                            <div style={{ display: 'flex', gap: '4px' }}>
                                <button onClick={resetChat} title="Reset chat" style={{
                                    width: '30px', height: '30px', borderRadius: '8px', border: 'none',
                                    background: 'transparent', color: 'rgba(255,255,255,0.4)',
                                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transition: 'all 0.2s',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}>
                                    <RefreshCw size={13} />
                                </button>
                                <button onClick={onClose} title="Close" style={{
                                    width: '30px', height: '30px', borderRadius: '8px', border: 'none',
                                    background: 'transparent', color: 'rgba(255,255,255,0.4)',
                                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transition: 'all 0.2s',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}>
                                    <X size={15} />
                                </button>
                            </div>
                        </div>

                        {/* ── Messages ── */}
                        <div style={{
                            flex: 1, overflowY: 'auto', padding: '14px',
                            display: 'flex', flexDirection: 'column', gap: '14px',
                            scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.08) transparent',
                        }}>
                            {messages.map((msg) => (
                                <div key={msg.id} style={{ display: 'flex', gap: '10px', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
                                    {/* Avatar */}
                                    <div style={{
                                        width: '28px', height: '28px', borderRadius: '8px', flexShrink: 0,
                                        background: msg.role === 'assistant'
                                            ? 'linear-gradient(135deg, #edc561, #f3a220)'
                                            : 'rgba(255,255,255,0.12)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        marginTop: '2px',
                                    }}>
                                        {msg.role === 'assistant'
                                            ? <Bot size={13} color="#07111e" />
                                            : <User size={13} color="rgba(255,255,255,0.8)" />}
                                    </div>
                                    {/* Bubble */}
                                    <div style={{
                                        maxWidth: '82%',
                                        padding: '10px 13px',
                                        borderRadius: msg.role === 'user' ? '16px 4px 16px 16px' : '4px 16px 16px 16px',
                                        background: msg.role === 'user'
                                            ? 'linear-gradient(135deg, #edc561, #f3a220)'
                                            : msg.isError
                                                ? 'rgba(220,38,38,0.15)'
                                                : 'rgba(255,255,255,0.06)',
                                        border: msg.role === 'user'
                                            ? 'none'
                                            : msg.isError
                                                ? '1px solid rgba(220,38,38,0.25)'
                                                : '1px solid rgba(255,255,255,0.08)',
                                        color: msg.role === 'user' ? '#07111e' : 'rgba(255,255,255,0.88)',
                                    }}>
                                        <div>{renderContent(msg.content)}</div>
                                        <p style={{
                                            fontSize: '9px', marginTop: '6px',
                                            color: msg.role === 'user' ? 'rgba(7,17,30,0.5)' : 'rgba(255,255,255,0.25)',
                                            textAlign: msg.role === 'user' ? 'right' : 'left',
                                        }}>
                                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </div>
                            ))}

                            {/* Loading dots */}
                            {isLoading && (
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <div style={{
                                        width: '28px', height: '28px', borderRadius: '8px', flexShrink: 0,
                                        background: 'linear-gradient(135deg, #edc561, #f3a220)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    }}>
                                        <Bot size={13} color="#07111e" />
                                    </div>
                                    <div style={{
                                        padding: '12px 16px', borderRadius: '4px 16px 16px 16px',
                                        background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
                                        display: 'flex', alignItems: 'center', gap: '10px',
                                    }}>
                                        <span style={{ display: 'flex', gap: '4px' }}>
                                            {[0, 1, 2].map(i => (
                                                <span key={i} style={{
                                                    width: '6px', height: '6px', borderRadius: '50%',
                                                    background: '#edc561', display: 'inline-block',
                                                    animation: 'chatbotBounce 1.2s ease-in-out infinite',
                                                    animationDelay: `${i * 0.2}s`,
                                                }} />
                                            ))}
                                        </span>
                                        <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '11px' }}>LightBot is typing...</span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* ── Quick Suggestions ── */}
                        <AnimatePresence>
                            {showSuggestions && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '8px 12px 10px' }}
                                >
                                    <p style={{ fontSize: '9px', color: 'rgba(255,255,255,0.28)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '7px', paddingLeft: '2px' }}>
                                        Quick questions
                                    </p>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                        {SUGGESTIONS.map(s => (
                                            <button key={s} onClick={() => sendMessage(s)} style={{
                                                fontSize: '10px', padding: '4px 10px', borderRadius: '999px',
                                                border: '1px solid rgba(255,255,255,0.14)',
                                                background: 'transparent', color: 'rgba(255,255,255,0.55)',
                                                cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap',
                                            }}
                                                onMouseEnter={e => {
                                                    e.currentTarget.style.borderColor = 'rgba(237,197,97,0.5)';
                                                    e.currentTarget.style.color = '#edc561';
                                                    e.currentTarget.style.background = 'rgba(237,197,97,0.08)';
                                                }}
                                                onMouseLeave={e => {
                                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)';
                                                    e.currentTarget.style.color = 'rgba(255,255,255,0.55)';
                                                    e.currentTarget.style.background = 'transparent';
                                                }}>
                                                {s}
                                            </button>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* ── Input ── */}
                        <div style={{
                            padding: '10px 12px 12px', borderTop: '1px solid rgba(255,255,255,0.08)',
                            background: 'rgba(7, 17, 30, 0.9)',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
                                <textarea
                                    ref={(el) => { inputRef.current = el; textareaRef.current = el; }}
                                    value={input}
                                    onChange={e => setInput(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Ask me anything about the park..."
                                    rows={1}
                                    style={{
                                        flex: 1, resize: 'none', minHeight: '40px', maxHeight: '96px',
                                        background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: '12px', padding: '10px 14px', color: '#fff',
                                        fontSize: '13px', lineHeight: '1.4', outline: 'none',
                                        fontFamily: 'inherit', transition: 'border-color 0.2s',
                                        scrollbarWidth: 'none',
                                        overflow: 'hidden',
                                    }}
                                    onFocus={e => e.target.style.borderColor = 'rgba(237,197,97,0.4)'}
                                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                                    onInput={e => {
                                        e.target.style.height = 'auto';
                                        e.target.style.height = Math.min(e.target.scrollHeight, 96) + 'px';
                                        e.target.style.overflow = e.target.scrollHeight > 96 ? 'auto' : 'hidden';
                                    }}
                                />
                                <button
                                    onClick={() => sendMessage()}
                                    disabled={!input.trim() || isLoading}
                                    style={{
                                        width: '40px', height: '40px', borderRadius: '12px', border: 'none',
                                        flexShrink: 0, cursor: !input.trim() || isLoading ? 'not-allowed' : 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        background: input.trim() && !isLoading
                                            ? 'linear-gradient(135deg, #edc561, #f3a220)'
                                            : 'rgba(255,255,255,0.07)',
                                        transition: 'all 0.25s',
                                        opacity: !input.trim() || isLoading ? 0.5 : 1,
                                    }}>
                                    {isLoading
                                        ? <Loader2 size={15} color="white" style={{ animation: 'spin 1s linear infinite' }} />
                                        : <Send size={14} color={input.trim() ? '#07111e' : 'rgba(255,255,255,0.5)'} />}
                                </button>
                            </div>
                            <p style={{ textAlign: 'center', fontSize: '9px', color: 'rgba(255,255,255,0.18)', marginTop: '8px' }}>
                                AI responses may vary · Always confirm prices at booking
                            </p>
                        </div>

                        {/* Bounce animation for typing dots */}
                        <style>{`
                            @keyframes chatbotBounce {
                                0%, 60%, 100% { transform: translateY(0); }
                                30% { transform: translateY(-5px); }
                            }
                        `}</style>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
