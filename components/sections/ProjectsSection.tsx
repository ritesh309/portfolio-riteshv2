import { projects } from "@/lib/data";
import ProjectCard from "@/components/projects/ProjectCard";

export default function ProjectsSection() {
    return (
        <section className="py-20 overflow-hidden relative" id="projects">
            {/* Section Header */}
            <div className="px-6 lg:px-40 mb-10 flex justify-between items-end">
                <div>
                    <h2 className="text-5xl font-bold text-white mb-2">Constellations</h2>
                    <p className="text-slate-400">Selected works that gravity pulls you towards.</p>
                </div>
                {/* Scroll nav arrows (decorative) */}
                <div className="hidden md:flex gap-2">
                    <button className="size-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors magnetic-btn" aria-label="Previous">
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <button className="size-10 rounded-full bg-primary text-black flex items-center justify-center hover:bg-primary/80 transition-colors magnetic-btn" aria-label="Next">
                        <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                </div>
            </div>

            {/* Horizontal Scroll Carousel */}
            <div className="flex overflow-x-auto gap-8 px-6 lg:px-40 pb-12 hide-scrollbar snap-x snap-mandatory">
                {projects.map((project) => (
                    <div key={project.id} className="snap-center shrink-0 w-[85vw] md:w-[600px]">
                        <ProjectCard project={project} />
                    </div>
                ))}

                {/* View All Archive link */}
                <div className="snap-center shrink-0 w-[300px] flex items-center justify-center">
                    <a
                        href="#"
                        className="group flex flex-col items-center gap-4 text-slate-400 hover:text-primary transition-colors magnetic-btn"
                    >
                        <div className="size-20 rounded-full border border-white/10 group-hover:border-primary flex items-center justify-center transition-colors">
                            <span className="material-symbols-outlined text-3xl">arrow_forward</span>
                        </div>
                        <span className="font-bold tracking-widest uppercase text-sm">View All Archives</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
