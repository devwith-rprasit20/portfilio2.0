import React, { useState, useRef } from 'react';

const projects = [
    {
        id: '01',
        type: 'Smart Tech',
        title: 'Cyber Flora',
        description: 'Cyber Flora is an innovative smart-tech project that blends nature with technology to create intelligent plant monitoring and care solutions. It uses sensors and automation to track plant health, optimize growth conditions, and promote sustainable green living through real-time data and smart insights. 🌿💡',
        tags: ['Sensors', 'Automation', 'IoT'],
        demo: '#'
    },
    {
        id: '02',
        type: 'Smart System',
        title: 'Smart Food Waste Management',
        description: 'Smart Food Waste Management is an intelligent system designed to monitor, track, and reduce food waste using real-time data and smart analytics. It helps households, restaurants, and organizations optimize food usage, minimize waste, and promote sustainable living through automation and actionable insights. ♻️🍽️',
        tags: ['Analytics', 'Real-time', 'Automation'],
        demo: '#'
    },
    {
        id: '03',
        type: 'AI Tool',
        title: 'SAVEMATE AI',
        description: 'SaveMate AI is a smart AI tool that analyzes expenses and provides personalized saving suggestions to improve financial discipline.',
        tags: ['AI', 'Finance', 'Analytics'],
        demo: '#'
    },
    {
        id: '04',
        type: 'Safety Analytics',
        title: 'Women Safety Analytics',
        description: 'Women Safety Analytics is an AI-powered safety solution designed to enhance women’s security through real-time monitoring, predictive risk analysis, and smart emergency response systems. It leverages data analytics and location intelligence to detect potential threats, send instant alerts, and create safer environments. 🚨💜',
        tags: ['AI', 'Analytics', 'Location'],
        demo: '#'
    }
];

const ProjectWheel = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    // Add touch tracking refs
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);
    const [isSwiping, setIsSwiping] = useState(false);

    const nextProject = () => {
        setActiveIndex((prev) => (prev + 1) % projects.length);
    };

    const prevProject = () => {
        setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
    };

    // Touch event handlers for manual swiping
    const handleTouchStart = (e) => {
        touchStartX.current = e.targetTouches[0].clientX;
        setIsSwiping(true);
    };

    const handleTouchMove = (e) => {
        touchEndX.current = e.targetTouches[0].clientX;
    };

    const handleTouchEnd = () => {
        setIsSwiping(false);
        const swipeThreshold = 50; // Minimum distance to trigger swipe

        if (touchStartX.current - touchEndX.current > swipeThreshold) {
            // Swiped left (next)
            nextProject();
        } else if (touchEndX.current - touchStartX.current > swipeThreshold) {
            // Swiped right (previous)
            prevProject();
        }

        // Reset values
        touchStartX.current = 0;
        touchEndX.current = 0;
    };

    // Mouse event handlers for desktop dragging
    const handleMouseDown = (e) => {
        touchStartX.current = e.clientX;
        setIsSwiping(true);
    };

    const handleMouseMove = (e) => {
        if (!isSwiping) return;
        touchEndX.current = e.clientX;
    };

    const handleMouseUp = () => {
        if (!isSwiping) return;
        handleTouchEnd(); // Reuse touch end logic
    };

    const handleMouseLeave = () => {
        if (isSwiping) {
            handleTouchEnd();
        }
    };

    // Calculate position classes based on diff
    const getPositionStyle = (index) => {
        const diff = (index - activeIndex + projects.length) % projects.length;

        // Mobile layout (stack or simple scale) vs Desktop layout (wheel)
        // We\'ll use CSS transforms. The base is absolute centered.

        if (diff === 0) { // Active (Top Center)
            return {
                transform: 'translate(-50%, -200px) scale(1)',
                zIndex: 30,
                opacity: 1,
            };
        } else if (diff === 1) { // Next (Bottom Right)
            return {
                transform: 'translate(20%, 60px) scale(0.85)',
                zIndex: 20,
                opacity: 0.9,
            };
        } else if (diff === projects.length - 1) { // Prev (Bottom Left)
            return {
                transform: 'translate(-120%, 60px) scale(0.85)',
                zIndex: 20,
                opacity: 0.9,
            };
        } else { // Hidden / Back
            return {
                transform: 'translate(-50%, 150px) scale(0.5)',
                zIndex: 10,
                opacity: 0,
                pointerEvents: 'none'
            };
        }
    };

    const getMobilePositionStyle = (index) => {
        const diff = (index - activeIndex + projects.length) % projects.length;
        if (diff === 0) {
            return { transform: 'translate(-50%, -50px) scale(1)', zIndex: 30, opacity: 1 };
        } else if (diff === 1) {
            return { transform: 'translate(-50%, 180px) scale(0.85)', zIndex: 20, opacity: 0.5 };
        } else if (diff === projects.length - 1) {
            return { transform: 'translate(-50%, -280px) scale(0.85)', zIndex: 20, opacity: 0.5 };
        } else {
            return { transform: 'translate(-50%, 0) scale(0.5)', zIndex: 10, opacity: 0, pointerEvents: 'none' };
        }
    }

    return (
        <div
            className="w-full relative min-h-[700px] md:min-h-[800px] overflow-hidden py-12 select-none"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
        >
            {/* Header section matching the image design */}
            <div className="text-left mb-16 relative z-40 pl-4 md:pl-10 lg:pl-20 max-w-2xl">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1a1a1a] dark:text-[#f8f8f8] mb-4">
                    MY OTHER <span className="text-[#b05aff]">WORKS</span>
                </h2>
            </div>

            {/* Container for the Wheel (Desktop) */}
            <div className="hidden md:block absolute top-[60%] left-1/2 w-full max-w-5xl h-[500px] transform -translate-x-1/2 -translate-y-1/2">

                {/* Arc/Path graphic in background */}
                <svg className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] -z-10 pointer-events-none opacity-20 dark:opacity-10" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.2" strokeDasharray="1 2" className="text-gray-400" />
                </svg>

                {/* Cards */}
                {projects.map((project, index) => (
                    <div
                        key={project.id}
                        className="absolute top-1/2 left-1/2 w-[340px] transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)]"
                        style={getPositionStyle(index)}
                    >
                        <ProjectCard project={project} />
                    </div>
                ))}

                {/* Center Controls Removed for purely manual swiping */}
            </div>

            {/* Mobile Layout (Vertical swipe-like mapping) */}
            <div className="md:hidden relative w-full h-[600px] mt-10">
                {projects.map((project, index) => (
                    <div
                        key={`${project.id}-mobile`}
                        className="absolute top-1/2 left-1/2 w-[90%] max-w-[340px] transition-all duration-500 ease-out"
                        style={getMobilePositionStyle(index)}
                    >
                        <ProjectCard project={project} />
                    </div>
                ))}

                {/* Mobile Navigation Controls Removed for purely manual swiping */}
            </div>

        </div>
    );
};

const ProjectCard = ({ project }) => {
    return (
        <div className="bg-white dark:bg-[#111827] rounded-3xl p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-gray-100 dark:border-[#2a2a2a] flex flex-col h-full relative overflow-hidden group">
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#b05aff]" />

            <div className="flex justify-between items-center mb-6 mt-2">
                <span className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full text-xs font-semibold tracking-wide border border-gray-200 dark:border-gray-700">
                    {project.type}
                </span>
                <span className="text-gray-200 dark:text-gray-700 text-4xl font-extrabold font-mono opacity-50 select-none">
                    {project.id}
                </span>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-3">
                {project.title}
            </h3>

            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 line-clamp-4">
                {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] md:text-xs bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-2.5 py-1 rounded border border-gray-200 dark:border-gray-700 font-medium whitespace-nowrap">
                        {tag}
                    </span>
                ))}
            </div>

            <button
                onClick={() => window.open(project.demo, '_blank')}
                className="self-start bg-[#b05aff] hover:bg-[#9645de] text-white text-sm font-bold py-2.5 px-6 rounded-full transition-transform hover:-translate-y-1 shadow-[0_4px_14px_0_rgba(176,90,255,0.39)] hover:shadow-[0_6px_20px_rgba(176,90,255,0.23)] border border-[#c689ff]"
            >
                Live Demo ↗
            </button>
        </div>
    );
};

export default ProjectWheel;
