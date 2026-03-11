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
    email: "riteshkr95929592@gmail.com",
    phone: "+91 7275959295",
    location: "Lucknow, 226016, India (UP)",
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
        company: "Tata Consultancy Services (TCS)",
        role: "Frontend Developer",
        period: "06/2023 - Present",
        bullets: [
            "Implemented a scalable frontend and backend architecture using **Next.js** with **Sitecore CMS**.",
            "Created reusable React components in a design system library using **Storybook** with an atomic approach.",
            "Designed and implemented robust job search functionality with location-based filtering and salary specifications.",
            "Optimized website's performance through code splitting and lazy loading to enhance loading speed and UX.",
        ],
        tags: [
            { label: "Next.js", highlight: true },
            { label: "Sitecore CMS" },
            { label: "React" },
            { label: "Storybook" },
        ],
        size: "large",
    },
    {
        company: "HCL Technologies Ltd.",
        role: "Software Engineer",
        period: "08/2022 - 06/2023",
        bullets: [
            "Worked on website development, optimizing all cross-browser and multi-platform compatibility.",
            "Performed account maintenance tasks, archiving credentials, monitoring login systems for suspicious trends.",
            "Worked on **Flexera** and **SNOW** Tool for optimisations.",
            "Deployed and managed cloud technologies like **Azure** and **AWS**.",
        ],
        tags: [{ label: "Flexera", highlight: true }, { label: "SNOW" }, { label: "Azure" }, { label: "AWS" }],
        size: "large",
    },
    {
        company: "Aimtron Electronics Pvt. Ltd.",
        role: "Application Developer - Intern",
        period: "04/2022 - 07/2022",
        bullets: [
            "Mobile App Development using **Flutter**.",
            "Created Flutter UI with Clean, Robust, and Reusable code.",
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
    { id: 1, symbol: "Nx", name: "Next.js", proficiency: 95, accentColor: "bg-white/20", proficiencyColor: "text-white", category: ["web"] },
    { id: 2, symbol: "Re", name: "ReactJS", proficiency: 95, accentColor: "bg-cyan-400/20", proficiencyColor: "text-cyan-400", category: ["web"] },
    { id: 3, symbol: "Ts", name: "TypeScript", proficiency: 90, accentColor: "bg-blue-500/20", proficiencyColor: "text-blue-400", category: ["web"] },
    { id: 4, symbol: "Nd", name: "Node.js", proficiency: 85, accentColor: "bg-green-500/20", proficiencyColor: "text-green-500", category: ["web"] },
    { id: 5, symbol: "Rt", name: "Redux RTK", proficiency: 88, accentColor: "bg-purple-500/20", proficiencyColor: "text-purple-400", category: ["web"] },
    { id: 6, symbol: "Tw", name: "Tailwind CSS", proficiency: 95, accentColor: "bg-teal-400/20", proficiencyColor: "text-teal-400", category: ["web"] },
    { id: 7, symbol: "Mu", name: "Material UI", proficiency: 85, accentColor: "bg-blue-600/20", proficiencyColor: "text-blue-500", category: ["web"] },
    { id: 8, symbol: "Ex", name: "Express.js", proficiency: 85, accentColor: "bg-gray-400/20", proficiencyColor: "text-gray-300", category: ["web"] },
    { id: 9, symbol: "Mg", name: "MongoDB", proficiency: 80, accentColor: "bg-green-600/20", proficiencyColor: "text-green-500", category: ["cloud"] },
    { id: 10, symbol: "Pg", name: "PostgreSQL", proficiency: 80, accentColor: "bg-blue-700/20", proficiencyColor: "text-blue-500", category: ["cloud"] },
    { id: 11, symbol: "Sp", name: "Supabase", proficiency: 85, accentColor: "bg-emerald-500/20", proficiencyColor: "text-emerald-500", category: ["cloud"] },
    { id: 12, symbol: "Fb", name: "Firebase", proficiency: 85, accentColor: "bg-yellow-500/20", proficiencyColor: "text-yellow-500", category: ["cloud"] },
    { id: 13, symbol: "Aw", name: "AWS (EC2)", proficiency: 75, accentColor: "bg-orange-600/20", proficiencyColor: "text-orange-500", category: ["cloud"] },
    { id: 14, symbol: "Rn", name: "React Native", proficiency: 80, accentColor: "bg-cyan-500/20", proficiencyColor: "text-cyan-500", category: ["mobile"] },
    { id: 15, symbol: "Sc", name: "Sitecore CMS", proficiency: 85, accentColor: "bg-red-500/20", proficiencyColor: "text-red-500", category: ["cloud"] },
    { id: 16, symbol: "Sn", name: "SNOW", proficiency: 70, accentColor: "bg-green-300/20", proficiencyColor: "text-green-300", category: ["cloud"] },
    { id: 17, symbol: "Cp", name: "C / C++", proficiency: 75, accentColor: "bg-blue-800/20", proficiencyColor: "text-blue-600", category: ["web"] },
    { id: 18, symbol: "Py", name: "Python Gen-AI", proficiency: 70, accentColor: "bg-yellow-400/20", proficiencyColor: "text-yellow-400", category: ["web"] },
];

export interface Project {
    id: number;
    title: string;
    description: string;
    category: string;
    categoryColor: string; // Tailwind bg class
    image: string;
    caseStudyUrl: string;
    techStack: string[];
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
        techStack: ["Next.js", "React", "Node.js"],
    },
    {
        id: 2,
        title: "Pontoon Solutions",
        description: "HR and workforce management platform optimization using React and Sitecore JSS integration.",
        category: "Enterprise",
        categoryColor: "bg-blue-600",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyS2M0NMhHyGkbqqiAcS1ojX8jZYyS38IRlIj37L-hJbJP-Wptadxn9txQMkUyH0apuoZNC5trh-2KlUneZsLLtLcLmBfmY64jzXYa2rqHrVKnDxuJ5UCCaADmy9gFiCkpFaGfs4rFYLVfSD4mnSEqtlzHV3Sv0dg8EDX1VFRLQHbZ3l1nT6Bjvvaj786qoukniaamadrnVQBhJ4Xpio-1llZbhd9cOiYFJQGGoFIrd99Q_3Wl82K_zfzANYSsJJEq0sFoELgwc0_v",
        caseStudyUrl: "#",
        techStack: ["React", "Sitecore JSS"],
    },
    {
        id: 3,
        title: "Real Estate WebApp",
        description: "Interactive property listing platform with advanced filtering and map integration.",
        category: "PropTech",
        categoryColor: "bg-green-600",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGc7z-ZSBPhqhbe861kl34A--_aIIb6PvgYIpPE_tgf1RQow2X6N9a2fOsTceG6EaIYZY5_oA1pC1RHOro4wC-qXUPrQlFjnZ0doWYVEaHHgWCGsAWRTYgKK8Txk5RP2aTKblKrDTVYo3HGy6HHq1BmaoeLz8cTExPGrYLMmnKN9tRb2mX4f2Q63xkQDrCer70PKvWqvDtGT7GQNUSk66aDNos6HMm7JIpYPStaATbTECqndH97tXSYrNIGIwnyE67DnNif9zRhKen",
        caseStudyUrl: "#",
        techStack: ["React", "Tailwind CSS", "Maps API"],
    },
    {
        id: 4,
        title: "Kripa Insulation",
        description: "Premier industrial contractor portal offering insulation, scaffolding & construction services.",
        category: "Construction",
        categoryColor: "bg-orange-600",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop",
        caseStudyUrl: "https://www.kripainsulation.com/",
        techStack: ["Next.js", "React", "Tailwind CSS"],
    },
    {
        id: 5,
        title: "ToastNmedia",
        description: "Digital marketing & web development agency website with comprehensive service showcases.",
        category: "Agency",
        categoryColor: "bg-purple-600",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
        caseStudyUrl: "https://www.toastnmedia.com/",
        techStack: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    },
    {
        id: 6,
        title: "GwalAmrit",
        description: "Direct-to-consumer dairy platform for pure & fresh milk delivery with a closed-loop supply chain.",
        category: "Ecommerce",
        categoryColor: "bg-blue-400",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop",
        caseStudyUrl: "https://gwalamritmilk.netlify.app/",
        techStack: ["React", "Tailwind CSS"],
    },
    {
        id: 7,
        title: "SoftToyz",
        description: "Premium handcrafted soft toys ecommerce portal designed to bring joy with colorful plushies.",
        category: "Ecommerce",
        categoryColor: "bg-pink-500",
        image: "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=800&auto=format&fit=crop",
        caseStudyUrl: "https://softtoyz.com/",
        techStack: ["React", "Tailwind CSS", "Node.js"],
    },
    {
        id: 8,
        title: "Maya Shakti Mills",
        description: "Platform for premium cold-pressed, stone-ground flour products.",
        category: "FMCG",
        categoryColor: "bg-yellow-600",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
        caseStudyUrl: "https://maya-shakti.netlify.app/",
        techStack: ["Next.js", "React", "Tailwind CSS"],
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
        title: "B.Tech-CSE",
        institution: "Parul University",
        description: "Specialized in Computer Science and Engineering. Graduated with 7.92/10 CGPA.",
        year: "2019 - 2023",
        side: "left",
    },
    {
        id: 2,
        title: "SSC - PCM",
        institution: "Anil Saraswati Vidhya M.",
        description: "Completed Senior Secondary Certification with CBSE Board - Eng-Medium. Scored 82.3%.",
        year: "2017 - 2019",
        side: "right",
    },
    {
        id: 3,
        title: "HSC",
        institution: "Devine Public School",
        description: "Completed Higher Secondary Certification with CBSE Board - Eng-Medium. Achieved 10/10 CGPA.",
        year: "2015 - 2017",
        side: "left",
    },
    {
        id: 4,
        title: "Kripa Insulation Portal",
        institution: "Freelance Project",
        description: "Developed an industrial contractor portfolio website. Tech Stack: Next.js, React, Tailwind CSS.",
        year: "2023",
        side: "right",
    },
    {
        id: 5,
        title: "ToastNmedia Agency Site",
        institution: "Freelance Project",
        description: "Built a fully responsive digital marketing agency platform. Tech Stack: Next.js, React, Tailwind CSS, Framer Motion.",
        year: "2023",
        side: "left",
    },
    {
        id: 6,
        title: "GwalAmrit Dairy Platform",
        institution: "Freelance Project",
        description: "Created a direct-to-consumer ecommerce platform for fresh milk delivery. Tech Stack: React, Tailwind CSS.",
        year: "2024",
        side: "right",
    },
    {
        id: 7,
        title: "SoftToyz Ecommerce",
        institution: "Freelance Project",
        description: "Developed an online store for premium handcrafted soft toys. Tech Stack: React, Tailwind CSS, Node.js.",
        year: "2024",
        side: "left",
    },
    {
        id: 8,
        title: "Maya Shakti Mills",
        institution: "Freelance Project",
        description: "Engineered a modern web presence for a heritage stone-ground flour mill. Tech Stack: Next.js, React, Tailwind CSS.",
        year: "2024",
        side: "right",
    },
];

export interface SocialLink {
    id: string;
    label: string;
    href: string;
    type: "github" | "dribbble" | "email" | "linkedin";
}

export const socialLinks: SocialLink[] = [
    { id: "github", label: "GitHub", href: "https://github.com/ritesh309", type: "github" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/ritesh-kumar-b240731a7/", type: "linkedin" },
    { id: "email", label: "Email", href: "mailto:ritesh@example.com", type: "email" },
];

export const skillFilterCategories: { label: string; value: SkillCategory }[] = [
    { label: "All", value: "all" },
    { label: "Web", value: "web" },
    { label: "Cloud", value: "cloud" },
    { label: "Mobile", value: "mobile" },
];
