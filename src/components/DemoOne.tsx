import { LogoCloud } from "./ui/logo-cloud-4";

export const DemoOne = () => {
    return (
        <section className="pt-24 pb-12 bg-white relative border-t-2 border-black overflow-hidden z-10 w-full place-content-center px-4">
            <div className="max-w-7xl mx-auto w-full relative z-10">
                <div className="mb-12 text-center">
                    <span className="font-medium text-sm text-black/50 uppercase tracking-[0.2em]">
                        TRUSTED BY TEAMS & STUDENTS AT
                    </span>
                </div>

                <LogoCloud logos={logos} />
            </div>
        </section>
    );
}

const logos = [
    {
        src: "https://svgl.app/library/nvidia-wordmark-light.svg",
        alt: "Nvidia Logo",
    },
    {
        src: "https://svgl.app/library/supabase_wordmark_light.svg",
        alt: "Supabase Logo",
    },
    {
        src: "https://svgl.app/library/openai_wordmark_light.svg",
        alt: "OpenAI Logo",
    },
    {
        src: "https://svgl.app/library/turso-wordmark-light.svg",
        alt: "Turso Logo",
    },
    {
        src: "https://svgl.app/library/vercel_wordmark.svg",
        alt: "Vercel Logo",
    },
    {
        src: "https://svgl.app/library/github_wordmark_light.svg",
        alt: "GitHub Logo",
    },
    {
        src: "https://svgl.app/library/claude-ai-wordmark-icon_light.svg",
        alt: "Claude AI Logo",
    },
    {
        src: "https://svgl.app/library/clerk-wordmark-light.svg",
        alt: "Clerk Logo",
    },
];
