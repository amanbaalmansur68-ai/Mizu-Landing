import { FadeInSection } from "./FadeInSection";
import { Search, Globe } from 'lucide-react';

export const SemanticIndexing = () => {
    return (
        <section id="technology" className="py-32 bg-white border-y-2 border-black relative overflow-hidden">
            {/* The Sacred Monastery Background (Sumi-e Style) */}
            <div className="absolute top-[5%] left-[-15%] md:left-[-10%] w-[150%] md:w-[120%] pointer-events-none opacity-[0.10] flex items-center justify-center z-0">
                <svg viewBox="0 0 1200 800" className="w-full h-auto stroke-black stroke-[3px] fill-none" strokeLinecap="round" strokeLinejoin="round">
                    {/* Stone Staircase */}
                    <path d="M 450 800 L 750 800 L 720 730 L 480 730 Z" className="stroke-[4px]" />
                    <path d="M 480 730 L 720 730 L 690 660 L 510 660 Z" className="stroke-[4px]" />
                    <path d="M 510 660 L 690 660 L 660 600 L 540 600 Z" className="stroke-[4px]" />
                    <path d="M 600 800 L 600 600" />
                    <path d="M 550 800 L 550 600" />
                    <path d="M 650 800 L 650 600" />

                    {/* Engawa (Wooden Beams / Base) */}
                    <rect x="250" y="570" width="700" height="30" />
                    <path d="M 150 600 L 1050 600" className="stroke-[5px]" />
                    <path d="M 280 570 L 280 430" />
                    <path d="M 920 570 L 920 430" />
                    <path d="M 380 570 L 380 430" />
                    <path d="M 820 570 L 820 430" />
                    <path d="M 500 570 L 500 430" />
                    <path d="M 700 570 L 700 430" />

                    {/* Main Floor Details */}
                    <rect x="500" y="470" width="200" height="100" />
                    <path d="M 600 470 L 600 570" />
                    <circle cx="585" cy="520" r="4" />
                    <circle cx="615" cy="520" r="4" />

                    {/* First Tier Roof */}
                    <path d="M 100 450 Q 600 370 1100 450 L 1000 330 Q 600 280 200 330 Z" className="stroke-[4px]" />
                    <path d="M 80 470 Q 600 500 1120 470" className="stroke-[6px]" />

                    {/* Roof Tiles / Textures (Minimalist) */}
                    <path d="M 250 435 L 300 360" />
                    <path d="M 350 440 L 400 350" />
                    <path d="M 450 445 L 480 340" />
                    <path d="M 750 445 L 720 340" />
                    <path d="M 850 440 L 800 350" />
                    <path d="M 950 435 L 900 360" />

                    {/* Second Tier Columns */}
                    <path d="M 400 330 L 400 220" />
                    <path d="M 800 330 L 800 220" />
                    <path d="M 520 330 L 520 220" />
                    <path d="M 680 330 L 680 220" />
                    <rect x="520" y="250" width="160" height="80" />
                    <path d="M 600 250 L 600 330" />

                    {/* Second Tier Roof */}
                    <path d="M 200 240 Q 600 180 1000 240 L 900 120 Q 600 80 300 120 Z" className="stroke-[4px]" />
                    <path d="M 150 260 Q 600 300 1050 260" className="stroke-[6px]" />

                    {/* Spire / Sorin */}
                    <rect x="590" y="20" width="20" height="100" className="fill-black" />
                    <path d="M 550 110 L 650 110" className="stroke-[4px]" />
                    <path d="M 560 90 L 640 90" className="stroke-[4px]" />
                    <path d="M 570 70 L 630 70" className="stroke-[4px]" />
                    <path d="M 580 50 L 620 50" className="stroke-[4px]" />
                    <circle cx="600" cy="15" r="15" className="fill-none stroke-black stroke-[4px]" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <FadeInSection>
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-black text-sakura-pink text-outline uppercase tracking-tight mb-6">
                            The Sacred Monastery
                        </h2>
                        <p className="text-black text-xl max-w-2xl mx-auto font-bold tracking-wide">
                            The Temple of Financial Truth. Query massive datasets in natural language. We build elegant structures over chaotic data so you don't have to.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <div className="bg-white/95 backdrop-blur-sm p-10 border-[4px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 transition-transform duration-300 relative z-20">
                            <Search className="w-12 h-12 text-sakura-pink mb-6" />
                            <h3 className="text-2xl font-black text-black uppercase mb-4 tracking-wider">PDF Intelligence</h3>
                            <p className="text-black/80 font-bold leading-relaxed text-lg">
                                Upload any prospectus, research report, or investor presentation. Our semantic engine extracts tables, sentiment, and core arguments instantly.
                            </p>
                        </div>

                        <div className="bg-white/95 backdrop-blur-sm p-10 border-[4px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 transition-transform duration-300 relative z-20">
                            <Globe className="w-12 h-12 text-sakura-pink mb-6" />
                            <h3 className="text-2xl font-black text-black uppercase mb-4 tracking-wider">Web Indexing</h3>
                            <p className="text-black/80 font-bold leading-relaxed text-lg">
                                Continuous crawling of specialized financial news, forums, and macro-economic releases mapped directly to your portfolio.
                            </p>
                        </div>
                    </div>
                </FadeInSection>
            </div>
        </section>
    );
};
