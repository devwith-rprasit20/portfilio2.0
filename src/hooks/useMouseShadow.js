import { useEffect, useRef } from "react";

export function useMouseShadow() {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    const updateMouseShadow = (event) => {
      const rect = element.getBoundingClientRect();
      const mouseX = event.clientX - rect.left;
      const mouseY = event.clientY - rect.top;
      element.style.setProperty("--mouse-x", `${mouseX}px`);
      element.style.setProperty("--mouse-y", `${mouseY}px`);
      element.classList.add("has-pointer-shadow");
    };

    const hideMouseShadow = () => {
      element.classList.remove("has-pointer-shadow");
    };

    element.addEventListener("mousemove", updateMouseShadow);
    element.addEventListener("mouseenter", updateMouseShadow);
    element.addEventListener("mouseleave", hideMouseShadow);

    return () => {
      element.removeEventListener("mousemove", updateMouseShadow);
      element.removeEventListener("mouseenter", updateMouseShadow);
      element.removeEventListener("mouseleave", hideMouseShadow);
    };
  }, []);

  return elementRef;
}
