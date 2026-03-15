import React, { useEffect } from 'react';

const OrbitalSkills = () => {
    // Add CSS variables for responsive scaling of radii
    useEffect(() => {
        const handleResize = () => {
            const scale = window.innerWidth < 640 ? 0.65 : (window.innerWidth < 1024 ? 0.8 : 1);
            document.documentElement.style.setProperty('--orbital-scale', scale);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="w-full bg-transparent overflow-hidden my-10 relative">
            <div className="flex flex-col lg:flex-row items-center justify-between w-full p-8 md:p-12 lg:p-16 gap-12 lg:gap-0 relative z-10">

                {/* Left Content Area */}
                <div className="flex flex-col items-start w-full lg:w-1/3 text-left z-20">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1a1a1a] dark:text-[#f8f8f8] mb-6">
                        My <span className="text-[#b05aff]">Stack</span>
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed max-w-sm">
                        Technologies I work with daily across frontend, backend, data, and security.
                    </p>
                </div>

                {/* Right Content Area (Orbital Visualization) */}
                <div className="w-full lg:w-2/3 flex justify-center items-center relative min-h-[400px] sm:min-h-[500px] lg:min-h-[600px]">

                    <div className="relative w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] lg:w-[550px] lg:h-[550px] flex items-center justify-center">

                        {/* Center FULL STACK node */}
                        <div className="absolute z-50 flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#f43f5e] text-white font-bold text-[10px] sm:text-xs text-center shadow-[0_0_50px_rgba(244,63,94,0.6)] border-4 border-transparent flex-col leading-tight transform hover:scale-110 transition-transform cursor-default">
                            <span>FULL</span>
                            <span>STACK</span>
                        </div>

                        {/* Orbit 1: Inner Orbit */}
                        <div className="absolute w-[calc(240px*var(--orbital-scale,1))] h-[calc(240px*var(--orbital-scale,1))] animate-[spin_20s_linear_infinite] border border-gray-700/60 rounded-full flex items-center justify-center">
                            <OrbitalNode name="flutter" color="#f87171" rotate={0} radius={120} duration="20s" forward={true} />
                            <OrbitalNode name="Node.js" color="#38bdf8" rotate={90} radius={120} duration="20s" forward={true} />
                            <OrbitalNode name="Python" color="#10b981" rotate={180} radius={120} duration="20s" forward={true} />
                            <OrbitalNode name="SQL" color="#facc15" rotate={270} radius={120} duration="20s" forward={true} />
                        </div>

                        {/* Orbit 2: Middle Orbit */}
                        <div className="absolute w-[calc(360px*var(--orbital-scale,1))] h-[calc(360px*var(--orbital-scale,1))] animate-[spin_25s_linear_infinite_reverse] border border-gray-700/60 rounded-full flex items-center justify-center">
                            <OrbitalNode name="React.js" color="#22d3ee" rotate={30} radius={180} duration="25s" forward={false} />
                            <OrbitalNode name="JavaScript" color="#fbbf24" rotate={102} radius={180} duration="25s" forward={false} />
                            <OrbitalNode name="HTML" color="#f43f5e" rotate={174} radius={180} duration="25s" forward={false} />
                            <OrbitalNode name="CSS" color="#38bdf8" rotate={246} radius={180} duration="25s" forward={false} />
                            <OrbitalNode name="Bootstrap" color="#a78bfa" rotate={318} radius={180} duration="25s" forward={false} />

                        </div>

                        {/* Orbit 3: Outer Orbit */}
                        <div className="absolute w-[calc(500px*var(--orbital-scale,1))] h-[calc(500px*var(--orbital-scale,1))] animate-[spin_35s_linear_infinite] border border-gray-700/60 rounded-full flex items-center justify-center">
                            <OrbitalNode name="Firebase" color="#facc15" rotate={0} radius={250} duration="35s" forward={true} />
                            <OrbitalNode name="solidity" color="#a78bfa" rotate={50} radius={250} duration="35s" forward={true} />
                            <OrbitalNode name="Antigravity" color="#a78bfa" rotate={100} radius={250} duration="35s" forward={true} />
                            <OrbitalNode name="PyTorch" color="#2dd4bf" rotate={150} radius={250} duration="35s" forward={true} />
                            <OrbitalNode name="Matplotlib" color="#f87171" rotate={210} radius={250} duration="35s" forward={true} />
                            <OrbitalNode name="Smart Contract" color="#38bdf8" rotate={270} radius={250} duration="35s" forward={true} />
                            <OrbitalNode name="Agentic AI" color="#f43f5e" rotate={315} radius={250} duration="35s" forward={true} />
                        </div>

                    </div>
                </div>
            </div>

            {/* Background styling to match the dark theme */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f43f5e]/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>
        </div>
    );
};

const OrbitalNode = ({ name, color, rotate, radius, duration, forward }) => {
    return (
        <div
            className="absolute flex items-center justify-center transform-gpu"
            style={{
                transform: `rotate(${rotate}deg) translateX(calc(${radius}px * var(--orbital-scale, 1)))`,
            }}
        >
            {/* Wrapper for the initial counter-rotation so it isn't overwritten by the spin animation */}
            <div style={{ transform: `rotate(-${rotate}deg)` }}>
                {/* Inner div for the actual counter-spin animation */}
                <div
                    className={`flex items-center gap-2 ${forward ? `animate-[spin_${duration}_linear_infinite_reverse]` : `animate-[spin_${duration}_linear_infinite]`}`}
                >
                    <div
                        className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shadow-lg relative"
                        style={{ backgroundColor: color, boxShadow: `0 0 10px ${color}` }}
                    >
                        <div className="absolute inset-0 rounded-full animate-ping opacity-50" style={{ backgroundColor: color }}></div>
                    </div>
                    <span className="text-gray-300 text-[9px] sm:text-[10px] lg:text-xs font-medium bg-[#161b22] px-2 py-1.5 rounded-md border border-gray-700/80 whitespace-nowrap shadow-xl">
                        {name}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default OrbitalSkills;
