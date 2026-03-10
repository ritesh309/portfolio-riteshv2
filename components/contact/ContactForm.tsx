"use client";

import { useState } from "react";

export default function ContactForm() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [sent, setSent] = useState(false);

    function handleSubmit() {
        if (!email || !message) return;
        // In a real app, integrate with an email API here
        setSent(true);
        setTimeout(() => setSent(false), 4000);
        setEmail("");
        setMessage("");
    }

    return (
        <div className="space-y-4">
            <div>
                <label className="sr-only" htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent focus:outline-none transition-all"
                />
            </div>
            <div>
                <label className="sr-only" htmlFor="message">Message</label>
                <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project universe"
                    className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent focus:outline-none transition-all h-32 resize-none"
                />
            </div>
            <button
                type="button"
                onClick={handleSubmit}
                className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-primary transition-colors flex items-center justify-center gap-2 group magnetic-btn"
            >
                {sent ? "Transmission Sent! ✓" : "Send Transmission"}
                {!sent && (
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                        send
                    </span>
                )}
            </button>
        </div>
    );
}
