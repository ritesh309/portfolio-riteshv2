import { personalInfo } from "@/lib/data";

export default function HeroSection() {
    return (
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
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

            {/* Name Display */}
            <div className="relative group cursor-default z-20">
                <div className="absolute -inset-4 bg-primary/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <h1 className="relative text-7xl md:text-9xl lg:text-[11rem] font-black tracking-tighter leading-[0.85] select-none p-4">
                    <span className="block glass-hero text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 rounded-xl px-4 transform hover:scale-105 transition-transform duration-500">
                        {personalInfo.firstName}
                    </span>
                    <span className="block text-outline mt-2 group-hover:text-primary/90 transition-colors duration-500 transform hover:translate-x-4">
                        {personalInfo.lastName}
                    </span>
                </h1>
            </div>

            {/* Tagline */}
            <h2 className="mt-8 text-xl md:text-2xl text-slate-400 max-w-2xl font-light tracking-wide z-20">
                {personalInfo.tagline}{" "}
                <span className="text-primary font-medium">{personalInfo.title}</span>{" "}
                {personalInfo.subtitle}
            </h2>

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
