// ============================================================
// SINGLE SOURCE OF TRUTH — ALL PORTFOLIO DATA LIVES HERE
// ============================================================

export const personalInfo = {
    name: "Ritesh Kumar",
    firstName: "RITESH",
    lastName: "KUMAR",
    title: "Frontend Developer",
    tagline: "Eclipse the ordinary.",
    subtitle: "crafting luminous digital experiences in the void.",
    availabilityText: "Open to Work",
    bio: "I'm currently available for freelance projects and open to new full-time opportunities. Let's create something that outshines the rest.",
    email: "ritesh@example.com",
    resumeUrl: "/Ritesh_Resume_Feb.pdf",
    copyrightYear: "2024",
};

export const navLinks = [
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Timeline", href: "#education" },
    { label: "Contact", href: "#contact" },
];

export const stats = [
    { icon: "rocket_launch", value: "4+", label: "Years Experience" },
    { icon: "code_blocks", value: "25+", label: "Projects Deployed" },
    { icon: "stars", value: "10+", label: "Tech Stack Mastery" },
];

export interface Experience {
    company: string;
    role: string;
    period: string;
    bullets: string[];
    tags: { label: string; highlight?: boolean }[];
    size: "large" | "small";
}

export const experiences: Experience[] = [
    {
        company: "TCS",
        role: "System Engineer (Frontend)",
        period: "2020 - Present",
        bullets: [
            "Architected scalable frontend solutions using **Next.js** for high-traffic enterprise portals.",
            "Integrated **Sitecore** JSS for seamless content management and dynamic page rendering.",
            "Maintained a comprehensive component library using **Storybook**, improving dev velocity by 30%.",
        ],
        tags: [
            { label: "Next.js", highlight: true },
            { label: "Sitecore" },
            { label: "Storybook" },
            { label: "React" },
        ],
        size: "large",
    },
    {
        company: "HCL Tech",
        role: "Software Engineer",
        period: "2018-2020",
        bullets: [
            "Managed IT assets using **Flexera** & **SNOW**.",
            "Deployed cloud resources on **Azure** & **AWS**.",
            "Automated reporting workflows.",
        ],
        tags: [{ label: "Flexera" }, { label: "Azure" }],
        size: "small",
    },
    {
        company: "Aimtron",
        role: "Mobile Developer Intern",
        period: "Internship",
        bullets: [
            "Developed cross-platform mobile prototypes using **Flutter**.",
            "Implemented responsive UI designs for iOS and Android.",
        ],
        tags: [
            { label: "Flutter", highlight: true },
            { label: "Dart" },
        ],
        size: "small",
    },
];

export type SkillCategory = "all" | "web" | "cloud" | "mobile";

export interface Skill {
    id: number;
    symbol: string;
    name: string;
    proficiency: number;
    accentColor: string;
    proficiencyColor: string;
    category: SkillCategory[];
}

export const skills: Skill[] = [
    { id: 1, symbol: "Js", name: "JavaScript", proficiency: 95, accentColor: "bg-yellow-300/20", proficiencyColor: "text-yellow-300", category: ["web"] },
    { id: 2, symbol: "Ts", name: "TypeScript", proficiency: 90, accentColor: "bg-blue-500/20", proficiencyColor: "text-blue-400", category: ["web"] },
    { id: 3, symbol: "Re", name: "React", proficiency: 95, accentColor: "bg-cyan-400/20", proficiencyColor: "text-cyan-400", category: ["web"] },
    { id: 4, symbol: "Nx", name: "Next.js", proficiency: 85, accentColor: "bg-white/20", proficiencyColor: "text-white", category: ["web"] },
    { id: 5, symbol: "Ht", name: "HTML5", proficiency: 98, accentColor: "bg-orange-500/20", proficiencyColor: "text-orange-500", category: ["web"] },
    { id: 6, symbol: "Cs", name: "CSS3", proficiency: 95, accentColor: "bg-blue-600/20", proficiencyColor: "text-blue-500", category: ["web"] },
    { id: 7, symbol: "Tw", name: "Tailwind", proficiency: 92, accentColor: "bg-teal-400/20", proficiencyColor: "text-teal-400", category: ["web"] },
    { id: 8, symbol: "Nd", name: "Node.js", proficiency: 75, accentColor: "bg-green-500/20", proficiencyColor: "text-green-500", category: ["web"] },
    { id: 9, symbol: "Sc", name: "Sitecore", proficiency: 80, accentColor: "bg-red-500/20", proficiencyColor: "text-red-500", category: ["web"] },
    { id: 10, symbol: "Aw", name: "AWS", proficiency: 70, accentColor: "bg-yellow-600/20", proficiencyColor: "text-yellow-600", category: ["cloud"] },
    { id: 11, symbol: "Gi", name: "Git", proficiency: 90, accentColor: "bg-red-600/20", proficiencyColor: "text-red-600", category: ["web"] },
    { id: 12, symbol: "Fl", name: "Flutter", proficiency: 65, accentColor: "bg-cyan-500/20", proficiencyColor: "text-cyan-500", category: ["mobile"] },
];

export interface Project {
    id: number;
    title: string;
    description: string;
    category: string;
    categoryColor: string; // Tailwind bg class
    image: string;
    caseStudyUrl: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Single Web Platform",
        description: "Unified banking interface for global clients utilizing Next.js micro-frontends and real-time data streaming.",
        category: "Fintech",
        categoryColor: "bg-yellow-400",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDdPqhovX0iFKQI7-t_knKMoh3kpmGl3CznDKm9xfBeiUJCyt2wWic0Cc5VhY6l8n8fZugYnM49uUyigz3UQYUE02Tr2vCuIN8l52mz1ip0g6iRY6_wndM1788dkZbOvcoGgJgDmuJg3ca1EMRT30hJdGHZURPX4Z2k1PIrfVGsD6G6-D4v4D3aLbgw7u53As6D74zY4HTBo8s5467UFSN_3ayUeIng4Y7LWJs-_L4eB84JX6eol38rVk2DJ6ceYeOexvb2HyQQxbXx",
        caseStudyUrl: "#",
    },
    {
        id: 2,
        title: "Pontoon Solutions",
        description: "HR and workforce management platform optimization using React and Sitecore JSS integration.",
        category: "Enterprise",
        categoryColor: "bg-blue-600",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyS2M0NMhHyGkbqqiAcS1ojX8jZYyS38IRlIj37L-hJbJP-Wptadxn9txQMkUyH0apuoZNC5trh-2KlUneZsLLtLcLmBfmY64jzXYa2rqHrVKnDxuJ5UCCaADmy9gFiCkpFaGfs4rFYLVfSD4mnSEqtlzHV3Sv0dg8EDX1VFRLQHbZ3l1nT6Bjvvaj786qoukniaamadrnVQBhJ4Xpio-1llZbhd9cOiYFJQGGoFIrd99Q_3Wl82K_zfzANYSsJJEq0sFoELgwc0_v",
        caseStudyUrl: "#",
    },
    {
        id: 3,
        title: "Real Estate WebApp",
        description: "Interactive property listing platform with advanced filtering and map integration.",
        category: "PropTech",
        categoryColor: "bg-green-600",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGc7z-ZSBPhqhbe861kl34A--_aIIb6PvgYIpPE_tgf1RQow2X6N9a2fOsTceG6EaIYZY5_oA1pC1RHOro4wC-qXUPrQlFjnZ0doWYVEaHHgWCGsAWRTYgKK8Txk5RP2aTKblKrDTVYo3HGy6HHq1BmaoeLz8cTExPGrYLMmnKN9tRb2mX4f2Q63xkQDrCer70PKvWqvDtGT7GQNUSk66aDNos6HMm7JIpYPStaATbTECqndH97tXSYrNIGIwnyE67DnNif9zRhKen",
        caseStudyUrl: "#",
    },
];

export interface TimelineItem {
    id: number;
    title: string;
    institution: string;
    description: string;
    year: string;
    side: "left" | "right";
}

export const timelineItems: TimelineItem[] = [
    {
        id: 1,
        title: "B.Tech in Computer Science",
        institution: "Parul University",
        description: "Specialized in Web Technologies and Cloud Computing. Graduated with distinction.",
        year: "2016 - 2020",
        side: "left",
    },
    {
        id: 2,
        title: "TCS Digital Certified",
        institution: "Tata Consultancy Services",
        description: "Advanced proficiency in modern web frameworks and digital transformation strategies.",
        year: "2021",
        side: "right",
    },
    {
        id: 3,
        title: "AWS Certified Cloud Practitioner",
        institution: "Amazon Web Services",
        description: "Validated expertise in cloud fluency and foundational AWS knowledge.",
        year: "2022",
        side: "left",
    },
];

export interface SocialLink {
    id: string;
    label: string;
    href: string;
    type: "github" | "dribbble" | "email";
}

export const socialLinks: SocialLink[] = [
    { id: "github", label: "GitHub", href: "https://github.com/riteshkumar", type: "github" },
    { id: "dribbble", label: "Dribbble", href: "#", type: "dribbble" },
    { id: "email", label: "Email", href: "mailto:ritesh@example.com", type: "email" },
];

export const skillFilterCategories: { label: string; value: SkillCategory }[] = [
    { label: "All", value: "all" },
    { label: "Web", value: "web" },
    { label: "Cloud", value: "cloud" },
    { label: "Mobile", value: "mobile" },
];
