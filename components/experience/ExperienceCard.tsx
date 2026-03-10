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
        <div className="group relative bg-charcoal rounded-2xl p-8 border border-white/5 hover:border-primary/50 transition-all duration-500 tilt-card overflow-hidden h-full">
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="relative z-10 h-full flex flex-col justify-between">
                {/* Header */}
                <div>
                    <div
                        className={`flex ${size === "large"
                                ? "flex-col md:flex-row justify-between items-start"
                                : "justify-between items-start"
                            } mb-4`}
                    >
                        <div>
                            <h3
                                className={`font-bold text-white mb-1 group-hover:text-primary transition-colors ${size === "large" ? "text-3xl" : "text-2xl"
                                    }`}
                            >
                                {company}
                            </h3>
                            <p className="text-slate-400 text-sm font-medium">{role}</p>
                        </div>
                        <span
                            className={`mt-2 md:mt-0 px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-primary ${size === "large" ? "text-xs" : "text-xs text-slate-500 bg-transparent border-0"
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
