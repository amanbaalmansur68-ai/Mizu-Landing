import { FadeInSection } from "./FadeInSection";

export const AutonomousResearch = () => {
    return (
        <section id="product" className="py-32 bg-white border-y-[3px] border-black relative overflow-hidden">
            {/* Katana Background Watermark */}
            <div className="absolute top-0 right-0 h-full w-full pointer-events-none opacity-[0.03] flex items-center justify-center z-0">
                <svg viewBox="0 0 1000 500" className="w-[120%] h-auto transform rotate-12 origin-center fill-black">
                    {/* Katana Blade shape */}
                    <path d="M 0,250 C 400,240 800,200 950,150 L 980,140 C 990,135 1000,140 980,150 L 930,170 C 800,220 400,260 0,260 Z" />
                    <path d="M 0,250 L -100,250 L -100,260 L 0,260 Z" className="fill-black opacity-50" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <FadeInSection>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-black mb-8 text-sakura-pink text-outline uppercase tracking-tight">
                                Cutting Through Noise
                            </h2>
                            <p className="text-lg md:text-xl text-black font-medium leading-relaxed mb-10">
                                Deploy intelligent agents that synthesize deep insights across thousands of sources. Mizu acts as your tirelessly calculating analyst, structuring unstructured data into actionable intelligence with katana precision.
                            </p>

                            <button className="bg-sakura-pink text-black px-8 py-4 font-bold text-lg uppercase tracking-wider border-[3px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-y-2 active:shadow-none transition-all">
                                Deploy Agent
                            </button>
                        </div>

                        <div className="relative">
                            <div className="bg-black text-white p-8 font-mono text-sm rounded-none border-[3px] border-black shadow-[12px_12px_0px_0px_rgba(255,192,203,1)]">
                                <div className="flex gap-2 mb-6 border-b border-white/20 pb-4">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>

                                <div className="space-y-4 text-green-400">
                                    <p className="flex items-center gap-2">
                                        <span className="text-sakura-pink">&gt;</span> Initializing agent parameters...
                                    </p>
                                    <p className="flex items-center gap-2 opacity-80">
                                        <span className="text-sakura-pink">&gt;</span> Establishing secure connection to EDGAR...
                                    </p>
                                    <p className="flex items-center gap-2 opacity-60">
                                        <span className="text-sakura-pink">&gt;</span> Fetching real-time market sentiment...
                                    </p>
                                    <p className="flex items-center gap-2 opacity-40">
                                        <span className="text-sakura-pink">&gt;</span> Generating intelligence report <span className="text-white ml-2">[<span className="text-sakura-pink">██████████</span>░░] 80%</span>
                                    </p>
                                </div>
                            </div>

                            {/* Sharp diagonal decorative lines */}
                            <div className="absolute -top-6 -right-6 w-12 h-[3px] bg-black transform rotate-45"></div>
                            <div className="absolute -bottom-6 -left-6 w-12 h-[3px] bg-black transform rotate-45"></div>
                        </div>
                    </div>
                </FadeInSection>
            </div>
        </section>
    );
};
