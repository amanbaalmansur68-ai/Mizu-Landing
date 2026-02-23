export const Demo = () => {
    return (
        <section className="py-32 bg-white border-t-[0.5px] border-black/10 relative overflow-hidden">
            {/* Decorative Shuriken in background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="w-[800px] h-[800px] fill-mizu-pink animate-[spin_60s_linear_infinite]"
                >
                    <path d="M50 0 C60 30, 70 40, 100 50 C70 60, 60 70, 50 100 C40 70, 30 60, 0 50 C30 40, 40 30, 50 0 Z" />
                    <polygon points="50,20 60,40 50,60 40,40" fill="white" />
                    <polygon points="20,50 40,60 60,50 40,40" fill="white" />
                    <path d="M50 35 L53 47 L65 50 L53 53 L50 65 L47 53 L35 50 L47 47 Z" fill="white" />
                </svg>
            </div>

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-12 text-black uppercase tracking-tight">
                    Experience True Power
                </h2>

                <button className="group w-full md:w-auto inline-flex items-center justify-center px-10 py-6 text-2xl font-black text-black bg-mizu-pink border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:translate-y-2 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-4 active:shadow-none transition-all uppercase tracking-widest">
                    Launch Terminal Experience
                    <span className="ml-4 group-hover:animate-pulse">_</span>
                </button>
            </div>
        </section>
    );
};
