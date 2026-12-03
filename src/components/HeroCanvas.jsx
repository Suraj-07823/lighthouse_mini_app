import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { useCanvasVideo } from '../hooks/useCanvasVideo';
import { Waves, Bird, Droplets } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroCanvas({ scrollTrackRef }) {
    const canvasRef = useRef(null);
    const textRef1 = useRef(null);
    const textRef2 = useRef(null);
    const textRef3 = useRef(null);

    // Use the hook to get the image drawing function
    const { drawFrame, isLoading, progress } = useCanvasVideo(canvasRef);

    useEffect(() => {
        if (isLoading) return;

        // Initial draw
        drawFrame(0);

        // Resize handler using the current progress
        const handleResize = () => {
            const st = ScrollTrigger.getById("hero-scroll");
            if (st) {
                drawFrame(st.progress * 296);
            }
        };
        window.addEventListener('resize', handleResize);

        // GSAP ScrollTrigger
        // We do NOT pin here. We just track the parent container's progress.
        const tl = gsap.timeline({
            scrollTrigger: {
                id: "hero-scroll",
                trigger: scrollTrackRef.current, // The 300vh container from parent
                start: "top top",
                end: "bottom bottom",
                scrub: 0, // Instant response (no lag) or slight smoothing like 0.1
                onUpdate: (self) => {
                    const frameIndex = Math.floor(self.progress * 296);
                    drawFrame(frameIndex);
                }
            }
        });

        // TEXT ANIMATIONS
        // Sync these to the timeline (0 to 1 progress of the container)

        // Scene 1: EXPLORE PARADISE (0% - 25%)
       tl.fromTo(textRef1.current,
            { opacity: 0, scale: 0.9, y: 50 },
            // Reduced duration to 0.05 (fades in from 0% to 5% of scroll)
            { opacity: 1, scale: 1, y: 0, ease: 'power2.out', duration: 0.05 }, 0
        );
        tl.to(textRef1.current,
            // Changed start position from 0.2 to 0.1 (starts fading out at 10% instead of 20%)
            { opacity: 0, scale: 1.1, y: -50, ease: 'power2.in', duration: 0.03 }, 0.1
        );

        // Scene 2: FINANCING PLANS (30% - 60%)
        tl.fromTo(textRef2.current,
            { opacity: 0, x: -50 },
            { opacity: 1, x: 0, ease: 'power2.out', duration: 0.1 }, 0.3
        );
        tl.to(textRef2.current,
            { opacity: 0, x: -50, ease: 'power2.in', duration: 0.05 }, 0.55
        );

        // Scene 3: YOU DESERVE IT (65% - 100%)
        tl.fromTo(textRef3.current,
            { opacity: 0, scale: 0.9, y: 50 },
            { opacity: 1, scale: 1, y: 0, ease: 'power2.out', duration: 0.1 }, 0.65
        );
        // It stays visible until the end, then scrolls away naturally with the sticky container

        return () => {
            window.removeEventListener('resize', handleResize);
            ScrollTrigger.getById("hero-scroll")?.kill();
            tl.kill();
        };

    }, [isLoading, drawFrame, scrollTrackRef]);

    if (isLoading) {
        const loadingMessages = [
            "FILLING THE POOLS...",
            "WAKING UP THE MACAWS...",
            "TESTING THE WATERSLIDES...",
            "PREPARING THE SPLASH...",
            "GETTING READY FOR ADVENTURE!"
        ];
        const messageIndex = Math.floor((progress / 100) * 4.99);
        const currentMessage = loadingMessages[Math.min(messageIndex, 4)];

        return (
            <div className="fixed inset-0 bg-[#020611] z-50 flex flex-col items-center justify-center text-white overflow-hidden font-sans">
                {/* Crazy Themed Background Animations */}
                
                {/* Flying Bird 1 */}
                <div className="absolute top-[20%] left-0 text-emerald-400 opacity-60 pointer-events-none" style={{ animation: 'flyRight 6s linear infinite' }}>
                    <Bird size={64} strokeWidth={1.5} />
                </div>
                {/* Flying Bird 2 */}
                <div className="absolute top-[65%] left-0 text-cyan-300 opacity-40 pointer-events-none" style={{ animation: 'flyRight 8s linear infinite 3s' }}>
                    <Bird size={48} strokeWidth={1.5} />
                </div>

                {/* Background Ambient Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[600px] md:h-[600px] bg-cyan-900/30 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
                
                {/* Center Content */}
                <div className="relative z-10 flex flex-col items-center">
                    
                    {/* The Main Loading Orb */}
                    <div className="relative w-56 h-56 md:w-64 md:h-64 mb-12 flex items-center justify-center rounded-full border-4 border-cyan-900/40 overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.15)] bg-[#031526]">
                        
                        {/* Dynamic Water Fill */}
                        <div 
                            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-cyan-700 to-cyan-400/90 transition-all duration-300 ease-out flex items-start"
                            style={{ height: `${progress}%` }}
                        >
                            {/* SVG Waves on top of the water fill */}
                            <svg className="absolute w-[200%] h-12 -top-11 left-0 text-cyan-400/90 fill-current opacity-80" viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ animation: 'waveAnim 3s linear infinite' }}>
                                <path d="M0,60 C150,120 350,0 600,60 C850,120 1050,0 1200,60 L1200,120 L0,120 Z"></path>
                                <path d="M0,60 C150,120 350,0 600,60 C850,120 1050,0 1200,60 L1200,120 L0,120 Z" transform="translate(1200,0)"></path>
                            </svg>
                        </div>
                        
                        {/* Percentage Number (mix-blend for cool liquid overlay effect) */}
                        <div className="absolute inset-0 flex items-center justify-center flex-col z-20 pointer-events-none">
                            {/* We use a drop shadow instead of mix blend so it's always readable */}
                            <span className="text-6xl md:text-7xl font-black text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)] transition-all">
                                {Math.round(progress)}
                            </span>
                            <span className="text-[10px] md:text-xs tracking-[0.4em] uppercase mt-2 font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                                Percent
                            </span>
                        </div>
                        
                        {/* Floating Theme Icons inside the orb */}
                        <div className="absolute inset-0 z-10 pointer-events-none">
                            <Droplets size={28} className="absolute top-[20%] left-[20%] text-white/50" style={{ animation: 'float 3s ease-in-out infinite' }} />
                            <Waves size={32} className="absolute bottom-[25%] right-[20%] text-white/50" style={{ animation: 'float 4s ease-in-out infinite 1s' }} />
                        </div>
                    </div>

                    {/* Dynamic Loading Text */}
                    <div className="flex flex-col items-center gap-5">
                        <h1 className="font-bold text-sm md:text-base tracking-[0.25em] md:tracking-[0.4em] text-cyan-300 uppercase text-center ml-[0.3em] drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                            {currentMessage}
                        </h1>
                        
                        {/* Bouncing Bubble Indicators */}
                        <div className="flex gap-3 items-center justify-center">
                            {[...Array(5)].map((_, i) => (
                                <div 
                                    key={i} 
                                    className="w-2.5 h-2.5 rounded-full bg-cyan-400"
                                    style={{
                                        animation: `bubbleBounce 1s infinite ease-in-out ${i * 0.15}s`
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Inline styles for custom animations */}
                <style>{`
                    @keyframes waveAnim {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }
                    @keyframes flyRight {
                        0% { transform: translate(-50vw, 15vh) rotate(15deg) scale(0.6); opacity: 0; }
                        10% { opacity: 0.8; }
                        90% { opacity: 0.8; }
                        100% { transform: translate(100vw, -25vh) rotate(-10deg) scale(1.2); opacity: 0; }
                    }
                    @keyframes float {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-12px); }
                    }
                    @keyframes bubbleBounce {
                        0%, 100% { transform: translateY(0) scale(1); opacity: 0.3; }
                        50% { transform: translateY(-12px) scale(1.5); opacity: 1; box-shadow: 0 0 12px #22d3ee; }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <div className="relative w-full h-full bg-black">
            <canvas
                ref={canvasRef}
                className="block w-full h-full object-cover filter contrast-[1.05] saturate-[1.05]"
            />

            {/* Text Layer */}
            <div className="absolute inset-0 pointer-events-none z-10">
                {/* Text 1: Centered */}
                <div className="absolute inset-0 flex items-center justify-center px-4">
                    <h1 ref={textRef1} className="font-serif font-bold text-[clamp(2rem,9vw,9rem)] text-white text-center leading-[1.0] tracking-tight opacity-0 drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)] [text-shadow:_0_4px_24px_rgb(0_0_0_/_40%)] w-full max-w-full break-words">
                        WELCOME <br />TO <br /><span className="text-blue-200">LIGHTHOUSE</span>
                    </h1>
                </div>

                {/* Text 2: Bottom Left */}
                <div className="absolute inset-0 flex items-end justify-start pb-24 md:pb-32 px-6 md:px-20">
                    <div ref={textRef2} className="max-w-3xl opacity-0 w-full">
                        <h1 className="font-serif font-bold text-[clamp(2.2rem,10vw,6rem)] text-white leading-[1.05] drop-shadow-[0_10px_10px_rgba(0,0,0,0.6)] [text-shadow:_0_2px_15px_rgb(0_0_0_/_50%)] text-left w-full break-words">
                            ENDLESS <br /><span className="text-cyan-300 italic">AQUATIC</span> <br />ADVENTURES
                        </h1>
                        <Link to="/contact" className="inline-block mt-8 pointer-events-auto">
                            <button className="group relative px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 rounded-full text-white font-sans tracking-[0.2em] uppercase text-sm font-semibold hover:bg-white/20 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_rgba(6,182,212,0.3)] hover:-translate-y-1 overflow-hidden">
                                <span className="relative z-10">Contact Us</span>
                                <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Text 3: Center */}
                <div className="absolute inset-0 flex items-center justify-center px-4">
                    <div ref={textRef3} className="opacity-0 flex flex-col items-center w-full">
                        <h1 className="font-serif font-bold text-[clamp(2.5rem,10vw,8rem)] text-white text-center leading-[0.95] tracking-tight drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)] [text-shadow:_0_4px_24px_rgb(0_0_0_/_40%)] w-full break-words">
                            IMMERSE <br /><span className="text-cyan-300">YOURSELF</span>
                        </h1>
                       
                    </div>
                </div>
            </div>
        </div>
    );
}
