interface Stat {
    icon: string;
    value: string;
    label: string;
}

interface StatsCardProps {
    stats: Stat[];
}

export default function StatsCard({ stats }: StatsCardProps) {
    return (
        <div className="group bg-obsidian rounded-2xl p-8 border border-white/5 hover:border-primary/50 transition-all duration-500 tilt-card flex flex-col md:flex-row items-center justify-around text-center relative overflow-hidden h-full">
            {/* Glow blob */}
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/20 blur-[50px] rounded-full group-hover:bg-primary/30 transition-colors pointer-events-none" />

            {stats.map((stat, index) => (
                <div key={stat.label} className="flex items-center">
                    {/* Divider between stats */}
                    {index > 0 && (
                        <div className="hidden md:block w-px h-24 bg-gradient-to-b from-transparent via-white/20 to-transparent mx-8" />
                    )}

                    <div className="relative z-10 flex flex-col items-center mt-8 md:mt-0">
                        <span className="material-symbols-outlined text-5xl text-primary mb-2">{stat.icon}</span>
                        <div className="text-5xl font-bold text-white mb-1">{stat.value}</div>
                        <p className="text-slate-400 text-sm uppercase tracking-widest">{stat.label}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
