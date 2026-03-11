"use client";

import { useRef, useEffect, useState } from "react";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/projects/ProjectCard";

export default function ProjectsSection() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    // Auto-scroll functionality
    useEffect(() => {
        if (!scrollContainerRef.current || isHovered) return;

        const scrollContainer = scrollContainerRef.current;
        let animationFrameId: number;

        const autoScroll = () => {
            if (!scrollContainer) return;
            
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;
            
            // Loop back to start if reached the end smoothly
            if (scrollLeft >= scrollWidth - clientWidth - 1) {
                scrollContainer.scrollLeft = 0;
            } else {
                scrollContainer.scrollLeft += 1;
            }
            
            animationFrameId = requestAnimationFrame(autoScroll);
        };

        animationFrameId = requestAnimationFrame(autoScroll);

        return () => cancelAnimationFrame(animationFrameId);
    }, [isHovered]);

    const scroll = (direction: "left" | "right") => {
        if (scrollContainerRef.current) {
            // Get the width of one card plus gap roughly
            const scrollAmount = direction === "left" ? -450 : 450;
            scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    };

    return (
        <section className="py-20 overflow-hidden relative" id="projects">
            {/* Section Header */}
            <div className="px-6 lg:px-40 mb-10 flex justify-between items-end">
                <div>
                    <h2 className="text-5xl font-bold text-white mb-2">Constellations</h2>
                    <p className="text-slate-400">Selected works that gravity pulls you towards.</p>
                </div>
                {/* Scroll nav arrows */}
                <div 
                    className="hidden md:flex gap-2 relative z-10"
                    onMouseEnter={() => setIsHovered(true)} 
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <button 
                        onClick={() => scroll("left")}
                        className="size-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors magnetic-btn cursor-pointer" 
                        aria-label="Previous">
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <button 
                        onClick={() => scroll("right")}
                        className="size-10 rounded-full bg-primary text-black flex items-center justify-center hover:bg-primary/80 transition-colors magnetic-btn cursor-pointer" 
                        aria-label="Next">
                        <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                </div>
            </div>

            {/* Horizontal Scroll Carousel */}
            <div 
                ref={scrollContainerRef}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="flex overflow-x-auto gap-8 px-6 lg:px-40 pb-12 hide-scrollbar"
            >
                {projects.map((project) => (
                    <div key={project.id} className="shrink-0 w-[85vw] md:w-[450px] py-4">
                        <ProjectCard project={project} />
                    </div>
                ))}

                {/* View All Archive link */}
                <div className="shrink-0 w-[300px] flex items-center justify-center py-4">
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
