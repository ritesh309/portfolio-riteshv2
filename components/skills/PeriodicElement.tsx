import { Skill } from "@/lib/data";

interface PeriodicElementProps {
    skill: Skill;
}

export default function PeriodicElement({ skill }: PeriodicElementProps) {
    return (
        <div className="periodic-element aspect-square bg-charcoal border border-white/10 p-2 flex flex-col justify-between cursor-pointer relative group overflow-hidden">
            {/* Atomic number */}
            <span className="text-primary text-xs font-mono font-bold z-10">
                {String(skill.id).padStart(2, "0")}
            </span>

            {/* Symbol + Name */}
            <div className="text-center z-10">
                <span className="block text-2xl font-bold text-white mb-1">{skill.symbol}</span>
                <span className="block text-[10px] text-slate-400 uppercase tracking-wider">{skill.name}</span>
            </div>

            {/* Fill animation from bottom */}
            <div
                className={`absolute inset-x-0 bottom-0 h-0 ${skill.accentColor} group-hover:h-full transition-all duration-500 ease-out z-0`}
            />

            {/* Proficiency % on hover */}
            <div
                className={`absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold ${skill.proficiencyColor} z-10`}
            >
                {skill.proficiency}%
            </div>
        </div>
    );
}
