export const Footer = () => {
    return (
        <footer className="bg-[#111111] text-white pt-20 pb-12 border-t border-[#333]">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between gap-12 lg:gap-24">

                {/* Left Side: Logo and Badges */}
                <div className="flex flex-col gap-6 w-full max-w-sm">
                    {/* Logo Area */}
                    <div className="flex items-center gap-3">
                        <img src="/mizu-logo.png" alt="Mizu Logo" className="h-8 w-auto invert" />
                        <span className="font-extrabold text-xl tracking-tight">Mizu Inc.</span>
                    </div>

                </div>

                {/* Right Side: Link Columns */}
                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-sm font-medium text-[#888]">
                    {/* Column 1 */}
                    <div className="flex flex-col gap-3">
                        <a href="#" className="hover:text-white transition-colors">Home</a>
                        <a href="#" className="hover:text-white transition-colors">Pricing</a>
                        <a href="#" className="hover:text-white transition-colors">Apply for Beta</a>
                        <a href="#" className="hover:text-white transition-colors">MCP Server</a>
                        <a href="#" className="hover:text-white transition-colors">Chrome Extension</a>
                    </div>

                    {/* Column 2 */}
                    <div className="flex flex-col gap-3">
                        <a href="#" className="hover:text-white transition-colors">Blog</a>
                        <a href="#" className="hover:text-white transition-colors">Free Pomodoro Timer</a>
                        <a href="#" className="hover:text-white transition-colors">Machine Mode (LLMs)</a>
                        <a href="#" className="hover:text-white transition-colors">Contact Support</a>
                    </div>

                    {/* Column 3 */}
                    <div className="flex flex-col gap-3">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
                    </div>

                    {/* Column 4 */}
                    <div className="flex flex-col gap-3">
                        <a href="#" className="hover:text-white transition-colors">Dashboard</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                    </div>
                </div>

            </div>

            {/* Bottom Section */}
            <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-20 flex flex-col sm:flex-row items-center justify-between text-xs text-[#666] font-medium">
                <p>Copyright © 2026 Mizu. All rights reserved.</p>
                <div className="flex gap-4 mt-4 sm:mt-0">
                    <a href="#" className="hover:text-white transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                    </a>
                    <a href="#" className="hover:text-white transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    </a>
                    <a href="#" className="hover:text-white transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.24c0 1.2-.18 2.39-.68 3.51-.5 1.12-1.22 2.12-2.12 2.94-1.11.97-2.45 1.63-3.9 1.95-1.48.3-3.03.26-4.5-.16-1.44-.41-2.73-1.19-3.79-2.23-1.2-1.16-2.03-2.61-2.4-4.2-.38-1.59-.39-3.23-.08-4.8.34-1.74 1.13-3.32 2.27-4.63 1.23-1.4 2.81-2.43 4.54-3.03 1.76-.6 3.66-.75 5.5-.47V7.87c-1.92-.09-3.82.35-5.38 1.4-1.23.83-2.12 2.05-2.5 3.5-.32 1.27-.29 2.63.15 3.86.42 1.17 1.2 2.17 2.24 2.82 1.05.65 2.28 1 3.53 1.05 1.25.04 2.49-.24 3.6-.82 1.05-.56 1.92-1.4 2.45-2.46.54-1.07.82-2.26.83-3.48V4.02c-1.3-.04-2.6-.08-3.9-.12v-3.88z" /></svg>
                    </a>
                </div>
            </div>
        </footer>
    );
};
