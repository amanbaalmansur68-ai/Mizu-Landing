import { FadeInSection } from "./FadeInSection";

const featureList = [
    {
        title: "Real-Time SEC",
        desc: "Instant parsing of 8-K, 10-K, and 10-Q filings the millisecond they drop on EDGAR.",
    },
    {
        title: "Terminal-First",
        desc: "Built for speed. Keyboard shortcuts for every action. No mouse required.",
    },
    {
        title: "PDF Intelligence",
        desc: "Extract tables, sentiment, and core arguments from any prospectus or report.",
    },
    {
        title: "Sentiment Analysis",
        desc: "Real-time natural language processing across financial news and social feeds.",
    },
    {
        title: "Multi-Source",
        desc: "Cross-reference data points seamlessly. Never rely on a single source of truth.",
    },
    {
        title: "Elite Accuracy",
        desc: "Strictly factual. Zero hallucinations. Verifiable citations for every claim made.",
    }
];

// Custom User Logo
const CustomLogoIcon = () => (
    <img src="/logo.png.png" alt="Feature Icon" className="w-10 h-10 mb-6 object-contain drop-shadow-[2px_2px_0_rgba(0,0,0,1)]" />
);

export const Features = () => {
    return (
        <section id="features" className="py-32 bg-white relative z-10 border-y-2 border-black">
            <div className="max-w-7xl mx-auto px-6">
                <FadeInSection>
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-black text-sakura-pink text-outline uppercase mb-6 tracking-tight">
                            The Shogun's Armor
                        </h2>
                        <p className="text-black text-lg max-w-2xl mx-auto font-medium">
                            Everything you need to outpace the market, consolidated into one high-performance interface. Interlocking systems providing impenetrable defense against bad data.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featureList.map((feature, i) => (
                            <div
                                key={i}
                                className="relative bg-white p-8 group z-10"
                            >
                                {/* Traditional Joinery/Armor Plate Border Effect */}
                                <div className="absolute inset-0 border-[4px] border-black transition-transform duration-300 group-hover:-translate-y-2 group-hover:translate-x-2 bg-white -z-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
                                    {/* Add corner joints to simulate armor plates */}
                                    <div className="absolute -top-2 -left-2 w-4 h-4 bg-sakura-pink border-[3px] border-black"></div>
                                    <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-sakura-pink border-[3px] border-black"></div>
                                </div>

                                <div className="relative z-20 flex flex-col h-full transform transition-transform duration-300 group-hover:-translate-y-2 group-hover:translate-x-2">
                                    <CustomLogoIcon />
                                    <h3 className="text-xl font-black text-black mb-4 uppercase tracking-wider">{feature.title}</h3>
                                    <p className="text-black/80 font-medium leading-relaxed mt-auto">
                                        {feature.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </FadeInSection>
            </div>
        </section>
    );
};
