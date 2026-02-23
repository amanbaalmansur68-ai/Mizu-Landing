import { TestimonialsColumn } from "./ui/testimonials-columns-1";
import { motion } from "framer-motion";

const testimonials = [
    {
        text: "Mizu is the fastest financial terminal I've ever used. The zero-latency SEC parsing alone paid for the service in a week.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
        name: "Elena Rostova",
        role: "Hedge Fund Manager",
    },
    {
        text: "No more switching tabs or losing focus. Having institutional data piped directly into my terminal workflow is a game-changer.",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop",
        name: "Marcus Chen",
        role: "Quant Developer",
    },
    {
        text: "The semantic search is genuinely zero hallucination. It pulled exact clauses from 10-K filings that competitors missed.",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
        name: "Sarah Jenkins",
        role: "Equity Analyst",
    },
    {
        text: "I built my entire custom trading dashboard around their API. The WebSocket feeds are rock solid even during market open.",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop",
        name: "David Alaba",
        role: "Prop Trader",
    },
    {
        text: "Finally, a tool built for professionals who value speed over flashy UI. Keyboard shortcuts for everything. Pure focus.",
        image: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?q=80&w=200&auto=format&fit=crop",
        name: "Aisha Patel",
        role: "Portfolio Manager",
    },
    {
        text: "We replaced three separate costly subscriptions with just Mizu. The consolidation of news, filings, and tape data is perfect.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
        name: "Michael Thorne",
        role: "Director of Research",
    },
    {
        text: "Their sentiment analysis engine actually understands nuance in Fed minutes. It's not just counting positive/negative words.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
        name: "James Wilson",
        role: "Macro Strategist",
    },
    {
        text: "The brutalist design keeps me locked in. No distractions, just pure information density exactly when you need it.",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
        name: "Nina Kraviz",
        role: "Day Trader",
    },
    {
        text: "Setup took literally 5 minutes. The CLI tool is beautiful and they clearly designed this with engineering principles first.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
        name: "Omar Hassan",
        role: "Fintech CTO",
    },
];


const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);


export const Testimonials = () => {
    return (
        <section className="bg-white py-24 pb-32 relative overflow-hidden z-10 w-full">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sakura-pink/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-black tracking-tight mb-4">
                        What our <span className="text-sakura-pink">users</span> say
                    </h2>
                    <p className="text-lg text-black/80 font-medium max-w-xl">
                        See what focused people tell about Mizu.
                    </p>
                </motion.div>

                <div className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] h-[800px] overflow-hidden">
                    <TestimonialsColumn testimonials={firstColumn} duration={35} className="w-full sm:w-[350px]" />
                    <TestimonialsColumn testimonials={secondColumn} duration={45} className="w-full sm:w-[350px] hidden md:block" />
                    <TestimonialsColumn testimonials={thirdColumn} duration={40} className="w-full sm:w-[350px] hidden lg:block" />
                </div>
            </div>
        </section>
    );
};
