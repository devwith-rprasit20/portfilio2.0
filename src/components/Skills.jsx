import { useMouseShadow } from "../hooks/useMouseShadow";
import OrbitalSkills from "./OrbitalSkills";
import { motion } from "framer-motion";

const skillsData = [

];

function Skills() {
  const skillsRef = useMouseShadow();

  // Calculate statistics
  const stats = {
    total: skillsData.length,
    average: skillsData.length > 0 ? Math.round(skillsData.reduce((sum, skill) => sum + skill.level, 0) / skillsData.length) : 0,
    expert: skillsData.filter(s => s.level >= 90).length,
    intermediate: skillsData.filter(s => s.level >= 70 && s.level < 90).length,
  };

  const categories = [...new Set(skillsData.map(s => s.category))];

  // Prepare pie chart data by individual skill level
  const totalSkillLevel = skillsData.reduce((sum, skill) => sum + skill.level, 0);
  const pieChartData = skillsData.map(skill => ({
    label: skill.name,
    percentage: (skill.level / (totalSkillLevel || 1)) * 100,
    actualLevel: skill.level,
    color: `hsla(${360 - skill.level * 3}, 70%, 50%, 0.8)` // Dynamic color based on skill level, adjusted for background
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="skills" className="content-section card container relative py-8 md:py-12" style={{ '--mouse-x': '50%', '--mouse-y': '50%' }} ref={skillsRef}>
      <div className="mouse-shadow" aria-hidden="true" />
      <div className="relative z-10">
        <motion.h2
          className="text-2xl md:text-3xl lg:text-4xl mb-8 md:mb-10 relative z-10"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          Skills
        </motion.h2>

        {/* Orbital Skills Section */}
        <motion.div
          className="mb-12 md:mb-16 relative z-10"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <OrbitalSkills />
        </motion.div>

        {/* Skills by Category */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="relative z-10"
        >
          {categories.map((category) => (
            <motion.div key={category} className="mb-8 md:mb-10" variants={itemVariants}>
              <h3 className="text-lg md:text-xl font-semibold mb-4 text-orange-300">{category}</h3>
              <div className="space-y-5 md:space-y-6">
                {skillsData.filter(s => s.category === category).map((skill) => (
                  <motion.div
                    key={skill.name}
                    className="skill-item relative block w-full opacity-100"
                    variants={itemVariants}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-base md:text-lg font-semibold">{skill.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs md:text-sm font-bold text-orange-300 bg-orange-900 bg-opacity-30 px-2 py-1 rounded">
                          {skill.level}%
                        </span>
                      </div>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
                      />
                    </div>
                    <div className="skill-bar-bg-circle" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
