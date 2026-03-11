import Image from "next/image";
import { Project } from "@/lib/data";

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <div className="tilt-card group relative h-[320px] rounded-2xl overflow-hidden border border-white/10 bg-charcoal">
            {/* Project Image */}
            <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                sizes="(max-width: 768px) 85vw, 600px"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

            {/* Content overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                {/* Category badge */}
                <div className="flex items-center gap-2 mb-2">
                    <span
                        className={`px-3 py-1 ${project.categoryColor} text-[10px] font-bold uppercase tracking-widest rounded-full ${project.categoryColor === "bg-yellow-400" ? "text-black" : "text-white"
                            }`}
                    >
                        {project.category}
                    </span>
                    <span className="text-primary material-symbols-outlined">north_east</span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-1.5">{project.title}</h3>

                {/* Description (revealed on hover) */}
                <p className="text-slate-300 text-sm mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-2">
                    {project.description}
                </p>

                {/* Tech Stack (revealed on hover) */}
                <div className="flex flex-wrap gap-1.5 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
                    {project.techStack?.map((tech, i) => (
                        <span key={i} className="px-1.5 py-0.5 text-[9px] sm:text-[10px] font-medium text-white/80 bg-white/10 rounded border border-white/5 uppercase tracking-wide">
                            {tech}
                        </span>
                    ))}
                </div>

                {/* CTA button (revealed on hover) */}
                <a
                    href={project.caseStudyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 inline-flex bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold py-1.5 px-3 rounded-lg items-center gap-1.5 cursor-pointer"
                >
                    View Case Study{" "}
                    <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
                </a>
            </div>
        </div>
    );
}
