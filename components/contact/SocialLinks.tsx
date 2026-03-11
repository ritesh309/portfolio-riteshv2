import { SocialLink } from "@/lib/data";

interface SocialLinksProps {
    links: SocialLink[];
}

function GithubIcon() {
    return (
        <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                fillRule="evenodd"
            />
        </svg>
    );
}

function LinkedinIcon() {
    return (
        <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    );
}

function DribbbleIcon() {
    return (
        <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path
                clipRule="evenodd"
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c.55 0 1.088.075 1.6.214-.51.19-2.091.738-3.956 1.956a12.31 12.31 0 013.911-3.398c-.105.166-.21.335-.315.508a14.92 14.92 0 00-1.24 2.015c-.463-.972-.942-1.92-1.393-2.617a8.5 8.5 0 011.393-2.17zM8.032 5.568c.288.706.592 1.459.907 2.215-2.583 1.39-5.32 1.488-5.594 1.483.21-1.636.906-3.107 1.95-4.275.14.288.75 1.34 2.737 3.577zM4.09 10.519c.422.017 3.018.066 5.86-1.554.437.953.84 1.91 1.209 2.775-2.91.492-5.962.062-6.57-.14a8.49 8.49 0 01-.499-1.08zM12 20.53a8.53 8.53 0 01-5.766-2.25c1.46-.774 3.737-2.31 4.777-5.592.516.485 1.047.933 1.586 1.335-.205 3.09-.45 5.92-.597 6.507zm1.192-7.51a15.7 15.7 0 01-1.626-1.428c.557-1.155 1.022-2.35 1.383-3.526 2.656.405 5.437.892 7.025.688a8.513 8.513 0 01-2.167 4.295c-.326-.014-.72-.023-1.127-.023-1.583 0-2.83.226-3.488.375z"
                fillRule="evenodd"
            />
        </svg>
    );
}

function EmailIcon() {
    return <span className="material-symbols-outlined">mail</span>;
}

const iconMap: Record<SocialLink["type"], React.ReactNode> = {
    github: <GithubIcon />,
    linkedin: <LinkedinIcon />,
    dribbble: <DribbbleIcon />,
    email: <EmailIcon />,
};

export default function SocialLinks({ links }: SocialLinksProps) {
    return (
        <div className="flex gap-6">
            {links.map((link) => (
                <a
                    key={link.id}
                    href={link.href}
                    aria-label={link.label}
                    target={link.type !== "email" ? "_blank" : undefined}
                    rel={link.type !== "email" ? "noopener noreferrer" : undefined}
                    className="magnetic-btn size-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black hover:border-primary hover:scale-110 transition-all duration-300"
                >
                    {iconMap[link.type]}
                </a>
            ))}
        </div>
    );
}
