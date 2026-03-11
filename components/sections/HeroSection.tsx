"use client";

import { useEffect, useRef } from "react";
import { personalInfo } from "@/lib/data";

export default function HeroSection() {
    const heroRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    // 3D Parallax Mouse Tracking
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!heroRef.current || !textRef.current) return;
            
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            
            // Calculate mouse position relative to center (-1 to 1)
            const x = (clientX / innerWidth - 0.5) * 2;
            const y = (clientY / innerHeight - 0.5) * 2;
            
            // Apply 3D rotation to the text container
            textRef.current.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(20px)`;
        };

        const handleMouseLeave = () => {
            if (textRef.current) {
                textRef.current.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0deg)`;
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseleave", handleMouseLeave);
        
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    return (
        <section ref={heroRef} className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
            {/* Orbiting Rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
                {/* Inner orbit */}
                <div className="w-[500px] h-[500px] rounded-full border border-primary/20 animate-[orbit_30s_linear_infinite] absolute">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 size-3 bg-primary rounded-full shadow-[0_0_10px_#FFD700]" />
                </div>
                {/* Middle orbit */}
                <div className="w-[700px] h-[700px] rounded-full border border-dashed border-white/10 animate-[orbit_45s_linear_infinite_reverse] absolute">
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 size-2 bg-white rounded-full" />
                </div>
                {/* Outer ring */}
                <div className="w-[900px] h-[900px] rounded-full border border-white/5 absolute" />
            </div>

            {/* Floating Tech Labels */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 left-1/4 text-white/10 text-4xl font-bold animate-[float_6s_ease-in-out_infinite]">JS</div>
                <div className="absolute bottom-1/3 right-1/4 text-white/10 text-4xl font-bold animate-[float_6s_ease-in-out_3s_infinite]">TS</div>
                <div className="absolute top-1/3 right-1/3 text-primary/10 text-6xl font-bold animate-[float_6s_ease-in-out_infinite]">React</div>
                <div className="absolute bottom-1/4 left-1/3 text-primary/10 text-5xl font-bold animate-[float_6s_ease-in-out_3s_infinite]">{"</>"}</div>
            </div>

            {/* Open to Work Badge */}
            <div className="mb-8 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md z-20 magnetic-btn cursor-pointer hover:bg-white/10 transition-colors">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                <span className="text-xs font-semibold text-primary uppercase tracking-widest">
                    {personalInfo.availabilityText}
                </span>
            </div>

            {/* Name Display with 3D Parallax */}
            <div 
                ref={textRef}
                className="relative z-20 transition-transform duration-200 ease-out"
                style={{ transformStyle: 'preserve-3d' }}
            >
                <div className="absolute -inset-10 bg-primary/10 blur-[80px] rounded-full opacity-50 transition-opacity duration-700 pointer-events-none" />
                <h1 className="relative text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[1.1] select-none p-4 group">
                    <span 
                        className="inline-block glass-hero text-transparent bg-clip-text bg-gradient-to-br from-white via-primary/80 to-slate-400 rounded-3xl px-10 py-6 transform transition-all duration-500 border border-white/20 shadow-[0_0_50px_rgba(212,175,55,0.15)] group-hover:shadow-[0_0_80px_rgba(212,175,55,0.3)] group-hover:scale-105 group-hover:border-primary/50"
                        style={{ transform: 'translateZ(50px)' }}
                    >
                        {personalInfo.name}
                    </span>
                </h1>
            </div>

            {/* Tagline */}
            <div className="mt-8 relative z-20 group">
                <h2 className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto font-light tracking-wide leading-relaxed glass-panel p-6 rounded-2xl border border-white/5 group-hover:border-primary/30 transition-all duration-500 hover:-translate-y-2">
                    {personalInfo.tagline}{" "}
                    <span className="text-primary font-bold underline decoration-primary/50 underline-offset-4">{personalInfo.title}</span>{" "}
                    {personalInfo.subtitle}
                    <div className="mt-4 flex flex-wrap justify-center gap-3">
                        <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-primary font-mono hover:bg-primary/20 transition-colors duration-300 cursor-default">
                            <span className="material-symbols-outlined text-[12px] align-middle mr-1">location_on</span>
                            {personalInfo.location}
                        </span>
                        <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-primary font-mono hover:bg-primary/20 transition-colors duration-300 cursor-default">
                            <span className="material-symbols-outlined text-[12px] align-middle mr-1">mail</span>
                            Contact Direct
                        </span>
                    </div>
                </h2>
            </div>

            {/* CTA Buttons */}
            <div className="mt-12 flex flex-col sm:flex-row gap-6 z-20">
                <a
                    href="#experience"
                    className="magnetic-btn bg-primary hover:bg-yellow-400 text-black text-lg font-bold py-3.5 px-8 rounded-full transition-all shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] flex items-center justify-center gap-2"
                >
                    View Portfolio
                    <span className="material-symbols-outlined text-sm">arrow_downward</span>
                </a>
                <a
                    href="#contact"
                    className="magnetic-btn bg-transparent border border-white/20 text-white hover:bg-white/5 text-lg font-medium py-3.5 px-8 rounded-full transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
                >
                    Contact Me
                </a>
            </div>
        </section>
    );
}
