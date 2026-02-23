import { useState } from "react";
import { FadeInSection } from "./FadeInSection";
import { Copy, Check } from "lucide-react";

export const TerminalExperience = () => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText('npx mizu-wizard@latest');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section id="use-mizu" className="py-40 bg-white border-b-[3px] border-black relative overflow-hidden">
            {/* Massive Torii Gate Silhouette Background */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] flex items-center justify-center z-0 translate-y-20">
                <svg viewBox="0 0 1000 800" className="w-[120%] h-auto fill-black">
                    {/* Top horizontal beam (Kasagi) */}
                    <path d="M 100,200 L 900,200 L 910,240 L 90,240 Z" />
                    {/* Curved upward ends */}
                    <path d="M 100,200 Q 50,180 0,150 L 0,220 Q 50,230 90,240 Z" />
                    <path d="M 900,200 Q 950,180 1000,150 L 1000,220 Q 950,230 910,240 Z" />

                    {/* Second horizontal beam (Nuki) */}
                    <rect x="150" y="300" width="700" height="30" />

                    {/* Left Pillar (Hashira) */}
                    <rect x="250" y="240" width="60" height="560" />
                    {/* Right Pillar (Hashira) */}
                    <rect x="690" y="240" width="60" height="560" />

                    {/* Center support (Gaku-zuka) */}
                    <rect x="470" y="240" width="60" height="60" />
                </svg>
            </div>

            <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
                <FadeInSection>
                    <h2 className="text-4xl md:text-5xl font-black mb-16 text-black uppercase tracking-tight">
                        Use Mizu now
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 justify-center items-stretch max-w-4xl mx-auto">

                        {/* Chat Bot Column */}
                        <div className="flex flex-col items-center gap-4">
                            <span className="text-black/60 font-bold uppercase tracking-widest text-sm">
                                Our Chat Bot
                            </span>
                            <a href="https://mizu-kage.vercel.app/#" target="_blank" rel="noopener noreferrer" className="group w-full h-[88px] inline-flex items-center justify-center px-10 text-xl font-black text-white bg-black hover:bg-sakura-pink hover:text-black transition-colors border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(255,192,203,1)] hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(255,192,203,1)] active:translate-y-2 active:shadow-none uppercase tracking-widest relative overflow-hidden">
                                <span className="relative z-10">Launch App</span>
                            </a>
                        </div>

                        {/* Terminal Column */}
                        <div className="flex flex-col items-center gap-4">
                            <span className="text-black/60 font-bold uppercase tracking-widest text-sm">
                                Use In Terminal
                            </span>
                            <div className="group w-full h-[88px] flex items-center justify-between px-6 text-xl font-bold text-white bg-zinc-900 border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(200,200,200,1)] hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(200,200,200,1)] transition-all font-mono relative">
                                <div className="flex items-center overflow-hidden">
                                    <span className="text-sakura-pink mr-3 select-none">$</span>
                                    <span className="truncate">npx mizu-wizard@latest</span>
                                </div>
                                <button
                                    onClick={handleCopy}
                                    title="Copy to clipboard"
                                    className="ml-4 p-3 bg-white/10 hover:bg-white/20 hover:text-sakura-pink transition-colors border border-white/20 flex-shrink-0"
                                >
                                    {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                    </div>
                </FadeInSection>
            </div>
        </section>
    );
};
