import { useMouseShadow } from "../hooks/useMouseShadow";
import { motion } from "framer-motion";

function Contact() {
  const contactRef = useMouseShadow();

  return (
    <section id="contact" className="content-section card container relative py-8 md:py-12" style={{ '--mouse-x': '50%', '--mouse-y': '50%' }} ref={contactRef}>
      <div className="mouse-shadow" aria-hidden="true" />
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="text-2xl md:text-3xl lg:text-4xl mb-4 md:mb-6">Contact</h2>
        <p className="text-base md:text-lg">
          Let&apos;s work together. Reach me at{" "}
          <motion.a
            href="mailto:hello@prasit.dev"
            className="hover:underline inline-block text-orange-300"
            whileHover={{ scale: 1.05, textShadow: "0px 0px 8px rgb(255,255,255)" }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            hello@prasit.dev
          </motion.a>
        </p>
      </motion.div>
    </section>
  );
}

export default Contact;
