import { experiences, stats } from "@/lib/data";
import ExperienceCard from "@/components/experience/ExperienceCard";
import StatsCard from "@/components/experience/StatsCard";

export default function ExperienceSection() {
    const large = experiences.filter((e) => e.size === "large");
    const small = experiences.filter((e) => e.size === "small");

    return (
        <section className="px-6 lg:px-40" id="experience">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="flex items-end gap-4 mb-12 border-b border-white/10 pb-4">
                    <h2 className="text-4xl font-bold text-white tracking-tight">Mission Log</h2>
                    <span className="text-primary/60 font-mono text-sm mb-1.5">:: Experience Data</span>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-auto">
                    {/* Large card (TCS) — 8 cols */}
                    {large.map((exp) => (
                        <div key={exp.company} className="md:col-span-8">
                            <ExperienceCard experience={exp} />
                        </div>
                    ))}

                    {/* Small cards (HCL + Aimtron) — 4 cols each */}
                    {small.map((exp) => (
                        <div key={exp.company} className="md:col-span-4">
                            <ExperienceCard experience={exp} />
                        </div>
                    ))}

                    {/* Stats card — 8 cols */}
                    <div className="md:col-span-8">
                        <StatsCard stats={stats} />
                    </div>
                </div>
            </div>
        </section>
    );
}
