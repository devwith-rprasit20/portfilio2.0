import { useMouseShadow } from "../hooks/useMouseShadow";
import { useTypingEffect } from "../hooks/useTypingEffect";
import { motion } from "framer-motion";

function About() {
  const aboutRef = useMouseShadow();

  const aboutText = `Hi, I'm Prasit Chakraborty, a second-year B.Tech student in Information Technology at Techno International Newtown.
I am passionate about building technology-driven solutions that solve real-world problems. Currently, I am working on an innovative Ayurvedic-based personalized health application that provides remedies based on individual body types, symptom severity, and gender, integrating traditional healthcare knowledge with modern technology.
I enjoy participating in hackathons, innovation challenges, and case study competitions to sharpen my problem-solving and analytical skills. I am particularly interested in database systems, intelligent applications, and scalable backend architectures, and I am exploring technologies like Neo4j for advanced data modeling.
My long-term goal is to build impactful tech products and secure internship and career opportunities at leading technology companies like Google.
I believe in continuous learning, consistency, and turning ideas into practical solutions..`;

  const displayedText = useTypingEffect(aboutText, 15);

  return (
    <section id="about" className="content-section container relative py-12 md:py-16" style={{ '--mouse-x': '50%', '--mouse-y': '50%' }} ref={aboutRef}>
      <div className="mouse-shadow" aria-hidden="true" />
      <motion.div
        className="relative z-10"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h2
          style={{ fontSize: 'clamp(3.5rem, 5vw, 6.75rem)' }}
          className="mb-6 md:mb-8 transition-all duration-500 ease-out"
          initial={{ x: -20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          About Me
        </motion.h2>
        <motion.div
          className="min-h-80"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.125rem)' }} className="leading-relaxed transition-all duration-500 ease-out transform hover:scale-105 whitespace-pre-wrap origin-left">
            {displayedText}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default About;
