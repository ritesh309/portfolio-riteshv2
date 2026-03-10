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
                    <div className="bg-charcoal p-6 rounded-2xl border border-white/5 hover:border-primary/50 transition-all shadow-lg max-w-sm tilt-card text-right">
                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                            {item.title}
                        </h3>
                        <p className="text-primary text-sm font-mono mb-2">{item.institution}</p>
                        <p className="text-slate-400 text-sm">{item.description}</p>
                    </div>
                ) : (
                    <span className="text-slate-500 font-mono text-sm bg-black/50 px-2 py-1 rounded">
                        {item.year}
                    </span>
                )}
            </div>

            {/* Center dot */}
            <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 top-0 size-4 bg-black border-2 border-primary rounded-full z-10 shadow-[0_0_10px_#FFD700] order-1 md:order-2" />

            {/* Right side */}
            <div className="md:w-1/2 order-3 md:order-3 pl-12 md:pl-0">
                {isLeft ? (
                    <span className="text-slate-500 font-mono text-sm bg-black/50 px-2 py-1 rounded">
                        {item.year}
                    </span>
                ) : (
                    <div className="bg-charcoal p-6 rounded-2xl border border-white/5 hover:border-primary/50 transition-all shadow-lg max-w-sm tilt-card">
                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                            {item.title}
                        </h3>
                        <p className="text-primary text-sm font-mono mb-2">{item.institution}</p>
                        <p className="text-slate-400 text-sm">{item.description}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
