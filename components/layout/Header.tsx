import Link from "next/link";
import { navLinks, personalInfo } from "@/lib/data";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 backdrop-blur-md bg-black/80 border-b border-white/5 transition-all duration-300">
            <div className="px-6 lg:px-40 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="size-8 rounded bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
                        <span className="material-symbols-outlined text-xl">dark_mode</span>
                    </div>
                    <h2 className="text-white text-lg font-bold tracking-tight">{personalInfo.name}</h2>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <nav className="flex gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-slate-400 hover:text-primary transition-colors magnetic-btn"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                    <a
                        href={personalInfo.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-transparent hover:bg-primary/10 text-primary border border-primary/50 hover:border-primary text-sm font-bold py-2 px-5 rounded transition-all shadow-[0_0_15px_rgba(255,215,0,0.1)] hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] magnetic-btn"
                    >
                        Resume
                    </a>
                </div>

                {/* Mobile Hamburger */}
                <button className="md:hidden text-white magnetic-btn" aria-label="Open menu">
                    <span className="material-symbols-outlined">menu</span>
                </button>
            </div>
        </header>
    );
}
