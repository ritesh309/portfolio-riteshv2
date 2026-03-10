"use client";

import { useState } from "react";
import { skills, skillFilterCategories, SkillCategory } from "@/lib/data";
import PeriodicElement from "@/components/skills/PeriodicElement";

export default function SkillsSection() {
    const [activeFilter, setActiveFilter] = useState<SkillCategory>("all");

    const filteredSkills = skills.filter(
        (skill) =>
            activeFilter === "all" || skill.category.includes(activeFilter)
    );

    return (
        <section className="px-6 lg:px-40 py-12" id="skills">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-10">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Elemental Stack</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto mb-8">
                        An interactive periodic table of my technical expertise. Hover over elements to analyze composition.
                    </p>

                    {/* Filter Buttons */}
                    <div className="flex justify-center gap-4 mb-8 flex-wrap">
                        {skillFilterCategories.map((cat) => (
                            <button
                                key={cat.value}
                                onClick={() => setActiveFilter(cat.value)}
                                className={`px-4 py-2 rounded-full border text-sm font-bold transition-colors magnetic-btn ${activeFilter === cat.value
                                        ? "border-primary/50 text-primary bg-primary/10"
                                        : "border-white/10 text-slate-400 hover:border-white/30 hover:text-white"
                                    }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Periodic Table Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 select-none">
                    {filteredSkills.map((skill) => (
                        <PeriodicElement key={skill.id} skill={skill} />
                    ))}
                </div>
            </div>
        </section>
    );
}
