"use client";

import { useState } from "react";
import { personalInfo, socialLinks } from "@/lib/data";
import SocialLinks from "@/components/contact/SocialLinks";
import ContactForm from "@/components/contact/ContactForm";

export default function Footer() {
    return (
        <footer className="mt-12 border-t border-white/5 bg-black" id="contact">
            <div className="px-6 lg:px-40 py-24">
                <div className="flex flex-col lg:flex-row justify-between gap-16">
                    {/* Left: Contact Info */}
                    <div className="max-w-xl">
                        <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">
                            Communication Link
                        </span>
                        <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
                            Ready to start your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">
                                next expedition?
                            </span>
                        </h2>
                        <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                            {personalInfo.bio}
                        </p>
                        <SocialLinks links={socialLinks} />
                    </div>

                    {/* Right: Contact Form */}
                    <div className="flex-1 max-w-lg bg-charcoal p-8 rounded-3xl border border-white/5 tilt-card">
                        <ContactForm />
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
                    <p>© {personalInfo.copyrightYear} {personalInfo.name}. All rights reserved.</p>
                    <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-green-500 animate-pulse"></span>
                        <p>Systems Operational</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
