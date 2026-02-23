export const ShurikenLogo = ({ className = "" }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        className={`w-8 h-8 fill-sakura-pink ${className}`}
    >
        <path d="M50 0 C60 30, 70 40, 100 50 C70 60, 60 70, 50 100 C40 70, 30 60, 0 50 C30 40, 40 30, 50 0 Z" />
        <polygon points="50,20 60,40 50,60 40,40" fill="white" />
        <polygon points="20,50 40,60 60,50 40,40" fill="white" />
        {/* Inner star cutout to resemble reference */}
        <path d="M50 35 L53 47 L65 50 L53 53 L50 65 L47 53 L35 50 L47 47 Z" fill="white" />
    </svg>
);
