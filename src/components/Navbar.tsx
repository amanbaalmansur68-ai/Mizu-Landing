

export const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b-[0.5px] border-black/10">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img src="/logo.png.png" alt="Mizu Logo" className="w-10 h-10 object-contain drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]" />
                    <span className="text-xl font-bold tracking-tight text-sakura-pink text-outline">
                        mizu
                    </span>
                </div>

                <div className="hidden md:flex items-center gap-8 text-black text-sm font-medium">
                    <a href="#product" className="hover:text-sakura-pink transition-colors">Product</a>
                    <a href="#features" className="hover:text-sakura-pink transition-colors">Features</a>
                    <a href="#technology" className="hover:text-sakura-pink transition-colors">Technology</a>
                </div>

                <div>
                    <a href="https://mizu-kage.vercel.app/#" target="_blank" rel="noopener noreferrer" className="inline-block bg-sakura-pink text-black px-6 py-2.5 font-bold text-sm tracking-wide border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-2 active:shadow-none transition-all">
                        Get Started
                    </a>
                </div>
            </div>
        </nav>
    );
};
