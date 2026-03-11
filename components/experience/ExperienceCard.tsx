import { Experience } from "@/lib/data";

interface ExperienceCardProps {
    experience: Experience;
}

// Render bold text between ** markers
function renderBullet(text: string) {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, i) =>
        i % 2 === 1 ? <strong key={i}>{part}</strong> : part
    );
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
    const { company, role, period, bullets, tags, size } = experience;

    return (
        <div className="group relative glass-panel p-8 border border-white/5 hover:border-primary/50 transition-all duration-500 card-3d-hover overflow-hidden h-full">
            {/* Ambient inner glow overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="relative z-10 h-full flex flex-col justify-between transform-gpu transition-transform duration-500 group-hover:translate-z-10 text-shadow-sm">
                {/* Header */}
                <div>
                    <div
                        className={`flex ${size === "large"
                                ? "flex-col md:flex-row justify-between items-start"
                                : "justify-between items-start"
                            } mb-5`}
                    >
                        <div>
                            <h3
                                className={`font-black text-white mb-2 group-hover:text-primary transition-colors tracking-tight ${size === "large" ? "text-3xl" : "text-2xl"
                                    }`}
                            >
                                {company}
                            </h3>
                            <p className="text-primary/90 text-sm font-semibold uppercase tracking-wider">{role}</p>
                        </div>
                        <span
                            className={`mt-3 md:mt-0 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 font-mono font-medium text-primary shadow-inner ${size === "large" ? "text-xs" : "text-xs text-slate-400 bg-transparent border-0 shadow-none"
                                }`}
                        >
                            {period}
                        </span>
                    </div>

                    {/* Bullets */}
                    <ul className="space-y-2 text-slate-300 mb-6 list-disc list-inside marker:text-primary text-sm">
                        {bullets.map((bullet, i) => (
                            <li key={i}>{renderBullet(bullet)}</li>
                        ))}
                    </ul>
                </div>

                {/* Tags */}
                <div className="flex gap-2 flex-wrap mt-auto">
                    {tags.map((tag) => (
                        <span
                            key={tag.label}
                            className={`text-xs font-semibold px-2 py-1 rounded ${tag.highlight
                                    ? "text-black bg-primary"
                                    : "text-slate-300 bg-white/10"
                                }`}
                        >
                            {tag.label}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
