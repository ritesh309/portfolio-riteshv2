import { TimelineItem as TItem } from "@/lib/data";

interface TimelineItemProps {
    item: TItem;
}

export default function TimelineItem({ item }: TimelineItemProps) {
    const isLeft = item.side === "left";

    return (
        <div className="relative flex flex-col md:flex-row gap-8 items-center md:items-start group">
            {/* Left side */}
            <div className="md:w-1/2 flex justify-end order-2 md:order-1">
                {isLeft ? (
                    <div className="glass-panel p-6 border border-white/5 hover:border-primary/50 transition-all shadow-lg max-w-sm card-3d-hover text-right z-10 w-full relative">
                        <div className="absolute inset-0 bg-gradient-to-l from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors tracking-tight">
                            {item.title}
                        </h3>
                        <p className="text-primary/90 text-sm font-mono mb-2 uppercase tracking-wide">{item.institution}</p>
                        <p className="text-slate-300 text-sm leading-relaxed">{item.description}</p>
                    </div>
                ) : (
                    <span className="text-slate-500 font-mono text-sm bg-black/50 px-2 py-1 rounded">
                        {item.year}
                    </span>
                )}
            </div>

            {/* Center dot */}
            <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 top-1/2 md:top-0 -translate-y-1/2 md:-translate-y-0 size-4 bg-black border-2 border-primary rounded-full z-20 shadow-[0_0_15px_rgba(212,175,55,0.6)] order-1 md:order-2 group-hover:scale-125 group-hover:bg-primary transition-all duration-300" />

            {/* Right side */}
            <div className="md:w-1/2 order-3 md:order-3 pl-12 md:pl-0">
                {isLeft ? (
                    <span className="text-slate-500 font-mono text-sm bg-black/50 px-2 py-1 rounded">
                        {item.year}
                    </span>
                ) : (
                    <div className="glass-panel p-6 border border-white/5 hover:border-primary/50 transition-all shadow-lg max-w-sm card-3d-hover z-10 w-full relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors tracking-tight">
                            {item.title}
                        </h3>
                        <p className="text-primary/90 text-sm font-mono mb-2 uppercase tracking-wide">{item.institution}</p>
                        <p className="text-slate-300 text-sm leading-relaxed">{item.description}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
