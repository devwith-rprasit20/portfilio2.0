import heroImage from "../assets/images/hero-bg.jpeg";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const ROLE_WORDS = [

  "Blockchain Enthusiast",
  "App Developer",
  "Web Developer",
  "UI/UX Designer",
  "Student",
  "Guitarist",
  "Innovator",
  "Software Engineer",


];

function Hero() {
  const heroRef = useRef(null);
  const [showScrollHint, setShowScrollHint] = useState(true);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return undefined;

    const updateMouseShadow = (event) => {
      const rect = heroEl.getBoundingClientRect();
      const mouseX = event.clientX - rect.left;
      const mouseY = event.clientY - rect.top;
      heroEl.style.setProperty("--mouse-x", `${mouseX}px`);
      heroEl.style.setProperty("--mouse-y", `${mouseY}px`);
      heroEl.classList.add("has-pointer-shadow");
    };

    const hideMouseShadow = () => {
      heroEl.classList.remove("has-pointer-shadow");
    };

    heroEl.addEventListener("mousemove", updateMouseShadow);
    heroEl.addEventListener("mouseenter", updateMouseShadow);
    heroEl.addEventListener("mouseleave", hideMouseShadow);

    return () => {
      heroEl.removeEventListener("mousemove", updateMouseShadow);
      heroEl.removeEventListener("mouseenter", updateMouseShadow);
      heroEl.removeEventListener("mouseleave", hideMouseShadow);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollHint(window.scrollY < 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const currentRole = ROLE_WORDS[roleIndex];
    const completedTyping = !isDeleting && typedText === currentRole;
    const completedDeleting = isDeleting && typedText === "";

    if (completedDeleting) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLE_WORDS.length);
      return undefined;
    }

    let delay = 100;
    if (completedTyping) {
      delay = 1200;
    } else if (isDeleting) {
      delay = 55;
    }

    const timer = setTimeout(() => {
      if (completedTyping) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting) {
        setTypedText((prev) => prev.slice(0, -1));
      } else {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  const scrollToNextSection = () => {
    const nextSection = document.getElementById("about");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="hero-section" ref={heroRef}>
      <motion.div
        className="hero-bg"
        style={{ backgroundImage: `url(${heroImage})` }}
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.1, filter: "blur(8px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="mouse-shadow" aria-hidden="true" />
      <motion.div
        className="container hero-content"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
      >
        <p className="eyebrow typewriter" aria-label="Roles">
          <span className="typewriter-text">{typedText || "\u00A0"}</span>
        </p>
      </motion.div>
      <motion.button
        type="button"
        className={`scroll-popup${showScrollHint ? " is-visible" : ""}`}
        onClick={scrollToNextSection}
        aria-label="Scroll down"
        animate={{
          y: showScrollHint ? [0, 8, 0] : 0
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
          ease: "easeInOut"
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span>Scroll Down</span>
        <span className="arrow" aria-hidden="true">
          ↓
        </span>
      </motion.button>
    </section>
  );
}

export default Hero;
