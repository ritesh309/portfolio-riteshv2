import { timelineItems } from "@/lib/data";
import TimelineItem from "@/components/timeline/TimelineItem";

export default function TimelineSection() {
    return (
        <section className="px-6 lg:px-40 py-20 relative" id="education">
            <div className="max-w-5xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Stellar Timeline</h2>
                    <p className="text-slate-400">
                        The academic and professional milestones that shaped my orbit.
                    </p>
                </div>

                {/* Timeline list */}
                <div className="relative timeline-line space-y-12">
                    {timelineItems.map((item) => (
                        <TimelineItem key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}
