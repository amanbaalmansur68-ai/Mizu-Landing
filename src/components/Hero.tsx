import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { FadeInSection } from "./FadeInSection";

const Petal = ({ delay, left, duration }: { delay: number; left: number; duration: number }) => (
    <motion.div
        initial={{ y: -50, left: `${left}%`, opacity: 0, rotate: 0 }}
        animate={{
            y: "110vh",
            left: `${left + (Math.random() * 10 - 5)}%`,
            opacity: [0, 1, 1, 0],
            rotate: [0, 180, 360]
        }}
        transition={{ duration, repeat: Infinity, delay, ease: "linear" }}
        className="absolute top-0 w-5 h-7 bg-sakura-pink/50 rounded-tr-[10px] rounded-bl-[10px] pointer-events-none z-0"
    />
);

export const Hero = () => {
    const [petals, setPetals] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([]);
    const [isVideoEnded, setIsVideoEnded] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const handleReplay = () => {
        if (videoRef.current) {
            videoRef.current.currentTime = 0;
            videoRef.current.play();
            setIsVideoEnded(false);
        }
    };

    useEffect(() => {
        // Generate random petals based on percentages instead of px to handle resize cleanly
        const newPetals = Array.from({ length: 30 }).map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 10,
            duration: 6 + Math.random() * 8,
        }));
        setPetals(newPetals);
    }, []);

    return (
        <section className="relative min-h-screen flex flex-col pt-24 pb-16 overflow-hidden bg-white">
            {/* Falling Sakura Petals */}
            {petals.map((petal) => (
                <Petal key={petal.id} left={petal.left} delay={petal.delay} duration={petal.duration} />
            ))}

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 h-full flex-1 flex flex-col lg:flex-row items-center justify-between gap-12 pt-12">

                {/* Left Column: Text and CTA */}
                <div className="w-full lg:w-[45%] flex flex-col items-start text-left gap-8">
                    <FadeInSection delay={0.1}>
                        <div className="flex flex-col gap-6 items-start">

                            {/* Social Proof Badge / Avatars */}
                            <div className="inline-flex items-center gap-3 bg-white border-2 border-black px-4 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                <div className="flex -space-x-2">
                                    <div className="w-8 h-8 rounded-full border-2 border-black bg-sakura-pink flex items-center justify-center text-[10px] font-bold">M</div>
                                    <div className="w-8 h-8 rounded-full border-2 border-black bg-[#E2E8F0] flex items-center justify-center text-[10px] font-bold">I</div>
                                    <div className="w-8 h-8 rounded-full border-2 border-black bg-[#A7F3D0] flex items-center justify-center text-[10px] font-bold">Z</div>
                                    <div className="w-8 h-8 rounded-full border-2 border-black bg-[#FDE68A] flex items-center justify-center text-[10px] font-bold">U</div>
                                </div>
                                <div className="flex flex-col">
                                    <div className="flex text-sakura-pink text-sm tracking-tighter">
                                        ★★★★★
                                    </div>
                                    <span className="text-[10px] sm:text-xs font-bold text-black uppercase tracking-wider">Rated 4.9/5 by Traders</span>
                                </div>
                            </div>

                            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black leading-[1.05] tracking-tight text-black text-outline uppercase">
                                Turn your<br />
                                terminal into a <br />
                                <span className="text-sakura-pink leading-[1.05]">focus machine.</span>
                            </h1>

                            <p className="text-xl md:text-2xl text-black/80 font-bold max-w-lg leading-relaxed">
                                Elite AI analysis. Institutional data. Zero hallucinations.<br className="hidden md:block" />
                                Directly in your workflow.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
                                <a href="#use-mizu" className="group relative inline-flex items-center justify-center px-8 py-5 font-bold text-black transition-all duration-300 ease-in-out bg-sakura-pink border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-2 active:shadow-none whitespace-nowrap">
                                    <span className="relative z-10 text-lg uppercase tracking-wider">Use Mizu Now</span>
                                </a>
                                <a href="#technology" className="group relative inline-flex items-center justify-center px-8 py-5 font-bold text-black transition-all duration-300 ease-in-out bg-[#FF9500] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-2 active:shadow-none whitespace-nowrap">
                                    <span className="relative z-10 text-lg uppercase tracking-wider">See Pricing $</span>
                                </a>
                            </div>

                            {/* Removed Product Hunt Badge Placeholder */}
                        </div>
                    </FadeInSection>
                </div>

                {/* Right Column: Demo Video */}
                <div className="w-full lg:w-[60%] xl:w-[65%] mt-12 lg:mt-0 lg:absolute lg:right-[-20%] xl:right-[-10%] lg:top-1/2 lg:-translate-y-1/2 z-0">
                    <FadeInSection delay={0.4}>
                        <div
                            className="w-full max-w-[1200px] aspect-video bg-[#111] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center relative overflow-hidden group rounded-xl"
                            style={{
                                transform: 'perspective(1200px) rotateY(-8deg) rotateX(2deg)',
                                transformStyle: 'preserve-3d'
                            }}
                        >
                            {/* Browser-like Header Decoration */}
                            <div className="absolute top-0 w-full h-10 bg-[#1A1A1A] border-b border-white/5 flex items-center px-4 gap-2 z-20">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                                    <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
                                </div>
                            </div>

                            {/* Local Video Embed */}
                            <div className="absolute inset-0 top-10 w-full h-full z-10 bg-black flex items-center justify-center">
                                <video
                                    ref={videoRef}
                                    className="w-full h-full object-contain"
                                    autoPlay
                                    muted
                                    playsInline
                                    onEnded={() => setIsVideoEnded(true)}
                                >
                                    <source src="/MizuDemo.mp4" type="video/mp4" />
                                    Your browser does not support the video tag.
                                </video>

                                {/* Replay Overlay */}
                                {isVideoEnded && (
                                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-30 backdrop-blur-sm transition-all duration-300">
                                        <button
                                            onClick={handleReplay}
                                            className="group flex flex-col items-center gap-4 bg-white/10 hover:bg-white/20 px-8 py-6 border border-white/20 hover:border-sakura-pink hover:shadow-[0_0_30px_rgba(255,45,85,0.3)] transition-all duration-300 rounded-2xl"
                                        >
                                            <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rotate-ccw"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
                                            </div>
                                            <span className="text-white font-bold tracking-widest uppercase">Replay Video</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </FadeInSection>
                </div>

            </div>
        </section>
    );
};
