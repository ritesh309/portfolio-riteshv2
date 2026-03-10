export default function AnimatedBackground() {
    return (
        <>
            {/* Solar gradient base */}
            <div className="fixed inset-0 z-0 bg-[image:var(--background-image-solar-gradient)] pointer-events-none" />

            {/* Star pattern overlay */}
            <div
                className="fixed inset-0 z-0 opacity-20 animate-[pulse-slow_8s_cubic-bezier(0.4,0,0.6,1)_infinite] pointer-events-none"
                style={{
                    backgroundImage: "radial-gradient(white 1px, transparent 1px)",
                    backgroundSize: "100px 100px",
                }}
            />

            {/* Eclipse glow */}
            <div
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] opacity-60 pointer-events-none z-0"
                style={{
                    backgroundImage:
                        "radial-gradient(circle at center, rgba(255, 215, 0, 0.15) 0%, rgba(5, 5, 5, 0) 70%)",
                }}
            />
        </>
    );
}
