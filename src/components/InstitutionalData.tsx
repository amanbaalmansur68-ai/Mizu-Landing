import { FadeInSection } from "./FadeInSection";
import { Brain, Zap, Shield, Globe } from 'lucide-react';

export const InstitutionalData = () => {
    return (
        <section className="py-32 bg-white border-y-[3px] border-black relative overflow-hidden" id="about">
            {/* Subtle Zen Stone Garden Ripples Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-[0.02] flex items-center justify-center z-0">
                <svg viewBox="0 0 1000 1000" className="w-[150%] h-auto stroke-black fill-none stroke-[2px]">
                    {Array.from({ length: 15 }).map((_, i) => (
                        <circle key={i} cx="500" cy="500" r={(i + 1) * 40} />
                    ))}
                </svg>
            </div>

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <FadeInSection>
                    <div className="text-center mb-20 max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-6xl font-black mb-8 text-sakura-pink text-outline uppercase tracking-tight">
                            About Mizu
                        </h2>
                        <p className="text-xl text-black font-bold leading-relaxed">
                            We are building the smartest financial terminal on the planet. Designed for those who demand institutional-grade tools without the institutional clunk.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Card 1 */}
                        <div className="group bg-white border-[3px] border-black p-10 flex flex-col items-start gap-6 hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_rgba(255,45,85,1)] transition-all duration-300 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] aspect-square lg:aspect-auto lg:min-h-[350px] justify-center">
                            <div className="p-4 bg-black group-hover:bg-sakura-pink transition-colors">
                                <Brain className="w-10 h-10 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black uppercase tracking-widest text-black mb-4 group-hover:text-sakura-pink transition-colors">Super Intelligence</h3>
                                <p className="text-black/80 font-bold text-lg leading-relaxed">Powered by advanced LLMs trained specifically on financial data, SEC filings, and global economic indicators.</p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="group bg-white border-[3px] border-black p-10 flex flex-col items-start gap-6 hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_rgba(255,45,85,1)] transition-all duration-300 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] aspect-square lg:aspect-auto lg:min-h-[350px] justify-center">
                            <div className="p-4 bg-black group-hover:bg-sakura-pink transition-colors">
                                <Zap className="w-10 h-10 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black uppercase tracking-widest text-black mb-4 group-hover:text-sakura-pink transition-colors">Zero Latency</h3>
                                <p className="text-black/80 font-bold text-lg leading-relaxed">Millisecond-precision market data. Because in trading, speed isn't just a feature—it's absolute survival.</p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="group bg-white border-[3px] border-black p-10 flex flex-col items-start gap-6 hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_rgba(255,45,85,1)] transition-all duration-300 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] aspect-square lg:aspect-auto lg:min-h-[350px] justify-center">
                            <div className="p-4 bg-black group-hover:bg-sakura-pink transition-colors">
                                <Globe className="w-10 h-10 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black uppercase tracking-widest text-black mb-4 group-hover:text-sakura-pink transition-colors">Global Reach</h3>
                                <p className="text-black/80 font-bold text-lg leading-relaxed">Access data from over 50+ global exchanges, parsed and normalized into a single, unified lightning-fast terminal.</p>
                            </div>
                        </div>

                        {/* Card 4 */}
                        <div className="group bg-white border-[3px] border-black p-10 flex flex-col items-start gap-6 hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_rgba(255,45,85,1)] transition-all duration-300 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] aspect-square lg:aspect-auto lg:min-h-[350px] justify-center">
                            <div className="p-4 bg-black group-hover:bg-sakura-pink transition-colors">
                                <Shield className="w-10 h-10 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black uppercase tracking-widest text-black mb-4 group-hover:text-sakura-pink transition-colors">Institutional Grade</h3>
                                <p className="text-black/80 font-bold text-lg leading-relaxed">Built with the same rigour as enterprise hedge fund software. Secure, reliable, and perfectly accurate.</p>
                            </div>
                        </div>
                    </div>
                </FadeInSection>
            </div>
        </section>
    );
};
