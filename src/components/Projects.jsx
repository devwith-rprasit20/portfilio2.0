import projectsData from "../data/projectsData";
import { useMouseShadow } from "../hooks/useMouseShadow";
import ProjectWheel from "./ProjectWheel";
import { motion } from "framer-motion";

function Projects() {
  const projectsRef = useMouseShadow();

  const handleProjectClick = (link) => {
    window.open(link, '_blank');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <>
      <section id="projects" className="content-section card container py-12 md:py-24 relative" style={{ '--mouse-x': '50%', '--mouse-y': '50%' }} ref={projectsRef}>
        <div className="mouse-shadow" aria-hidden="true" />

        {/* New 'My Work' Featured Section */}
        <motion.div
          className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center mb-40 md:mb-48 pl-4 md:pl-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >

          {/* Left Column: Text Content */}
          <div className="flex flex-col gap-6 md:gap-8 order-2 lg:order-1 mt-12 lg:mt-0">
            <motion.h2
              className="font-extrabold text-[#f8f8f8] leading-[1.05] tracking-tight mb-0 origin-left"
              style={{ fontSize: 'clamp(3.5rem, 8vw, 6.5rem)', margin: 0 }}
              variants={itemVariants}
            >
              My<br />Work
            </motion.h2>
            <motion.p
              className="text-gray-200 md:text-lg lg:text-xl font-mono leading-relaxed"
              style={{ maxWidth: '34rem' }}
              variants={itemVariants}
            >
              Bolder AI is an intelligent, next-generation AI platform designed to deliver smart, fast, and personalized solutions. It leverages advanced machine learning to understand user needs, provide accurate responses, and enhance productivity. Built with a focus on innovation and real-world impact, Bolder AI aims to simplify complex tasks and empower users with intelligent automation.
            </motion.p>

            {/* Mentors Section */}
            <motion.div className="mt-2 flex flex-col gap-5 max-w-[34rem]" variants={itemVariants}>
              <h3 className="text-lg md:text-xl font-bold text-[#b05aff] tracking-wide uppercase">Project Mentors</h3>

              <div className="flex flex-col sm:flex-row gap-5">
                {/* Mentor 1 */}
                <motion.div
                  className="flex-1 flex flex-col gap-3 bg-white/5 p-5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors shadow-lg"
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="flex flex-col items-center text-center gap-3">
                    <img src="https://ui-avatars.com/api/?name=Ratna+Mandal&background=b05aff&color=fff&size=150" alt="Dr. Ratna Mandal" className="w-20 h-20 rounded-full object-cover border-2 border-[#b05aff] shadow-md" />
                    <h4 className="text-white font-bold text-base md:text-lg leading-tight">Dr. Ratna Mandal</h4>
                  </div>
                  <p className="text-gray-300 text-xs md:text-sm text-center leading-relaxed">
                    Assistant Professor @ Techno International New Town | PhD in Computer Science and Engineering | Co-BI Business Incubation Cell
                  </p>
                </motion.div>

                {/* Mentor 2 */}
                <motion.div
                  className="flex-1 flex flex-col gap-3 bg-white/5 p-5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors shadow-lg"
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="flex flex-col items-center text-center gap-3">
                    <img src="https://ui-avatars.com/api/?name=Ayan+Chakraborty&background=b05aff&color=fff&size=150" alt="Dr. Ayan Chakraborty" className="w-20 h-20 rounded-full object-cover border-2 border-[#b05aff] shadow-md" />
                    <h4 className="text-white font-bold text-base md:text-lg leading-tight">Dr. Ayan Chakraborty</h4>
                  </div>
                  <p className="text-gray-300 text-xs md:text-sm text-center leading-relaxed">
                    Principal, Techno International New Town (formerly known as Techno India College of Technology)
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Featured Project Mockup */}
          <motion.div
            className="relative flex justify-center lg:justify-end items-center w-full order-1 lg:order-2 lg:pr-12 xl:pr-24"
            variants={itemVariants}
          >
            {/* CSS Phone Mockup representing Bolder AI Mobile App */}
            <motion.div
              className="relative w-[300px] sm:w-[320px] md:w-[340px] h-[600px] sm:h-[640px] md:h-[680px] bg-[#f8f9fa] rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-[14px] border-[#1a1a1a] overflow-hidden flex flex-col z-10 mx-auto mt-4 mb-48 lg:mb-0 lg:mt-0 lg:rotate-[15deg]"
              animate={{
                y: [0, -15, 0],
                rotate: [15, 12, 15]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{ rotate: 10, scale: 1.02, transition: { duration: 0.3 } }}
            >
              {/* Dynamic Island / Notch */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-[100px] h-[30px] bg-black rounded-full z-30 flex items-center justify-between px-3">
                <div className="w-3 h-3 rounded-full bg-gray-800 border border-gray-700"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-blue-900 shadow-[inset_0_0_2px_rgba(0,0,0,1)]"></div>
              </div>

              {/* App UI */}
              <div className="flex-1 flex flex-col font-sans overflow-y-auto bg-gray-50 text-gray-800 scrollbar-hide">
                {/* Header Area */}
                <div className="pt-12 pb-4 px-5 bg-white border-b border-gray-100 flex items-center justify-between sticky top-0 z-20">
                  <div className="w-6 h-6 flex flex-col justify-center gap-1.5 cursor-pointer">
                    <div className="w-full h-0.5 bg-gray-800 rounded"></div>
                    <div className="w-full h-0.5 bg-gray-800 rounded"></div>
                    <div className="w-full h-0.5 bg-gray-800 rounded"></div>
                  </div>
                  <span className="font-bold text-lg text-gray-800 tracking-tight">Bolder AI</span>
                  <div className="w-5 h-5 opacity-60">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-4 flex flex-col gap-4">
                  {/* Forecasts Header */}
                  <div className="flex justify-between items-center px-1">
                    <h3 className="font-bold text-gray-800 text-[15px]">Forecasts & Risk Summary</h3>
                    <div className="bg-white px-2 py-1 rounded border border-gray-200 text-[10px] text-gray-600 font-medium flex items-center shadow-sm">
                      <span className="mr-1">📅</span> Next 24h <span className="ml-1 text-[8px]">▼</span>
                    </div>
                  </div>

                  {/* Stat Cards Grid */}
                  <div className="grid grid-cols-4 gap-2">
                    <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
                      <span className="text-[9px] text-gray-600 font-semibold mb-1 text-center leading-tight">Avg Risk</span>
                      <span className="text-sm font-bold text-yellow-600">49%</span>
                    </div>
                    <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
                      <span className="text-[9px] text-gray-600 font-semibold mb-1 text-center leading-tight">Max Risk</span>
                      <span className="text-sm font-bold text-red-700">75%</span>
                    </div>
                    <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
                      <span className="text-[9px] text-gray-600 font-semibold mb-1 text-center leading-tight">Avg Temp</span>
                      <span className="text-sm font-bold text-blue-700">28.3°C</span>
                    </div>
                    <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
                      <span className="text-[9px] text-gray-600 font-semibold mb-1 text-center leading-tight">Min Risk</span>
                      <span className="text-sm font-bold text-green-700">18%</span>
                    </div>
                  </div>

                  {/* Chart Card */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 flex flex-col">
                    <h4 className="text-[11px] font-bold text-gray-800 mb-4">Risk Probability Forecast</h4>
                    <div className="relative h-[80px] w-full mt-2">
                      {/* Decorative Y-axis */}
                      <div className="absolute left-0 top-0 bottom-0 w-4 flex flex-col justify-between items-end text-[8px] text-gray-400">
                        <span>100</span>
                        <span>75</span>
                        <span>50</span>
                      </div>
                      <div className="absolute left-5 right-0 top-0 bottom-0 border-l border-gray-300">
                        {/* Grid Lines */}
                        <div className="w-full border-t border-gray-100 border-dashed absolute top-0"></div>
                        <div className="w-full border-t border-gray-100 border-dashed absolute top-[25%]"></div>
                        <div className="w-full border-t border-gray-100 border-dashed absolute top-[50%]"></div>
                        <div className="w-full border-t border-gray-100 border-dashed absolute top-[75%]"></div>
                        <div className="w-full border-t border-gray-300 absolute bottom-0"></div>

                        {/* SVG Line Chart Area */}
                        <div className="absolute inset-0 z-10">
                          <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="w-full h-full">
                            <defs>
                              <linearGradient id="chartGradientMob" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.4)" />
                                <stop offset="100%" stopColor="rgba(59, 130, 246, 0.0)" />
                              </linearGradient>
                            </defs>
                            {/* Fill */}
                            <path d="M0,35 Q5,15 10,10 T20,25 T30,10 T40,20 T50,35 T60,40 T70,30 T80,25 T90,25 T100,28 L100,50 L0,50 Z" fill="url(#chartGradientMob)" />
                            {/* Line */}
                            <path d="M0,35 Q5,15 10,10 T20,25 T30,10 T40,20 T50,35 T60,40 T70,30 T80,25 T90,25 T100,28" stroke="#3b82f6" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <div className="absolute w-4 h-4 rounded-full border-2 border-gray-300 bg-white shadow-md left-[60%] top-[80%] transform -translate-x-1/2 -translate-y-1/2 z-20"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <h3 className="font-bold text-gray-800 text-[15px] mt-2 px-1">Zones</h3>

                  {/* Zone Cards */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 pb-4">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-bold text-sm text-gray-800">Zone 4 - Slope</h4>
                      <span className="bg-red-100 text-red-800 px-2 py-0.5 rounded text-[9px] font-bold">HIGH</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-2 flex-1 bg-gray-100 rounded-full overflow-hidden flex">
                        <div className="h-full w-[95%] bg-gradient-to-r from-yellow-500 to-red-600 rounded-full"></div>
                      </div>
                      <span className="text-xs font-bold text-gray-800 w-8 text-right">95%</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 mb-3">
                      <div>
                        <div className="text-[9px] text-gray-500 mb-0.5">Risk</div>
                        <div className="text-xs font-bold">95%</div>
                      </div>
                      <div>
                        <div className="text-[9px] text-gray-500 mb-0.5">Sensors</div>
                        <div className="text-xs font-bold">1</div>
                      </div>
                      <div>
                        <div className="text-[9px] text-gray-500 mb-0.5">Area</div>
                        <div className="text-xs font-bold">3,489m²</div>
                      </div>
                      <div>
                        <div className="text-[9px] text-gray-500 mb-0.5">Last Inspection</div>
                        <div className="text-xs font-bold">11/7/2025</div>
                      </div>
                    </div>
                    <button className="w-full py-2 border border-blue-200 text-blue-800 font-semibold rounded-lg text-xs bg-blue-50/50">
                      View Details
                    </button>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 pb-4">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-bold text-sm text-gray-800">Zone 3 - Slope</h4>
                      <span className="bg-red-100 text-red-800 px-2 py-0.5 rounded text-[9px] font-bold">HIGH</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-2 flex-1 bg-gray-100 rounded-full overflow-hidden flex">
                        <div className="h-full w-[84%] bg-gradient-to-r from-yellow-500 to-red-600 rounded-full"></div>
                      </div>
                      <span className="text-xs font-bold text-gray-800 w-8 text-right">84%</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 mb-3">
                      <div className="opacity-40">
                        <div className="text-[9px] text-gray-500 mb-0.5">Risk</div>
                      </div>
                      <div className="opacity-40">
                        <div className="text-[9px] text-gray-500 mb-0.5">Sensors</div>
                      </div>
                      <div className="opacity-40">
                        <div className="text-[9px] text-gray-500 mb-0.5">Area</div>
                      </div>
                      <div className="opacity-40">
                        <div className="text-[9px] text-gray-500 mb-0.5">Last Inspection</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Nav */}
              <div className="h-[60px] bg-white border-t border-gray-200 pb-2 px-6 flex justify-between items-center z-20 absolute bottom-0 left-0 right-0">
                <div className="flex flex-col items-center gap-1 cursor-pointer">
                  <span className="text-gray-400 text-lg">🏠</span>
                  <span className="text-[9px] text-gray-400">Dashboard</span>
                </div>
                <div className="flex flex-col items-center gap-1 cursor-pointer">
                  <span className="text-gray-400 text-lg">🗺️</span>
                  <span className="text-[9px] text-gray-400">Map</span>
                </div>
                <div className="flex flex-col items-center gap-1 cursor-pointer">
                  <span className="text-gray-400 text-lg">📈</span>
                  <span className="text-[9px] text-gray-400">Forecasts</span>
                </div>
                <div className="flex flex-col items-center gap-1 cursor-pointer">
                  <span className="text-gray-400 text-lg opacity-80">🔔</span>
                  <span className="text-[9px] text-gray-400">Alerts</span>
                </div>
                <div className="flex flex-col items-center gap-1 cursor-pointer">
                  <span className="text-blue-600 text-lg opacity-90">⊞</span>
                  <span className="text-[9px] text-blue-600 font-medium">Zones</span>
                </div>
              </div>

              {/* Home Indicator line */}
              <div className="absolute bottom-1.5 left-1/2 transform -translate-x-1/2 w-1/3 h-[3px] bg-gray-800 rounded-full z-30"></div>
            </motion.div>

            {/* Featured Label & Arrow - Adjusted for Mobile Mockup */}
            {/* On Mobile (lg and below): Moved to bottom entirely */}
            {/* On Desktop (lg and up): Positioned to right */}
            <div className="absolute z-20 
             top-auto bottom-[-140px] left-1/2 transform -translate-x-1/2 
             lg:top-[70%] lg:bottom-auto lg:left-auto lg:right-[-180px] xl:right-[-220px] lg:transform-none
             flex flex-col items-center lg:items-end gap-1 w-full lg:w-[240px]">
              {/* Hand-drawn Arrow SVG */}
              <motion.svg
                className="w-12 h-16 sm:w-16 sm:h-20 lg:w-28 lg:h-28 text-[#b05aff] mb-2 origin-center lg:origin-bottom-right"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.4))' }}
                initial={{ pathLength: 0, opacity: 0, rotate: -90, scaleX: 1 }}
                whileInView={{ pathLength: 1, opacity: 1, rotate: window.innerWidth >= 1024 ? -10 : -90, scaleX: window.innerWidth >= 1024 ? -1 : 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
              >
                <path d="M10,95 Q30,40 95,10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                <path d="M70,5 L97,8 L85,30" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </motion.svg>
              <motion.div
                className="text-center lg:text-right bg-black/40 lg:bg-transparent p-4 lg:p-0 rounded-xl lg:rounded-none backdrop-blur-md lg:backdrop-filter-none border border-white/10 lg:border-none shadow-xl lg:shadow-none w-[90%] sm:w-auto"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                <h4 className="text-white text-sm md:text-base font-bold tracking-wide mt-1 drop-shadow-md">Featured Project</h4>
                <h3 className="text-white text-3xl md:text-4xl font-mono font-bold mb-4 tracking-wide whitespace-nowrap drop-shadow-lg">Bolder AI</h3>
                <motion.button
                  className="bg-[#b05aff] hover:bg-[#9645de] text-white font-bold py-2.5 px-6 md:py-3 md:px-8 rounded shadow-[0_4px_15px_rgba(176,90,255,0.4)] transition-all hover:shadow-[0_6px_20px_rgba(176,90,255,0.6)] text-sm md:text-base border border-[#c689ff]"
                  whileHover={{ y: -4, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Project
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* SEPARATE CARD FOR OTHER WORKS */}
      <motion.section
        id="other-projects"
        className="content-section card container py-12 md:py-24 relative mt-12 mb-12"
        style={{ '--mouse-x': '50%', '--mouse-y': '50%' }}
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="mouse-shadow" aria-hidden="true" />
        <ProjectWheel />
      </motion.section>
    </>
  );
}

export default Projects;
