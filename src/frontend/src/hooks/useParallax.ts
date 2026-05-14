import { useEffect, useRef } from "react";

/**
 * Attaches scroll-driven parallax depth to elements with data-parallax="<speed>"
 * where speed is a float like 0.2 or 0.5 (fraction of scrollY to offset).
 * Call once at the App root.
 */
export function useParallax() {
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const update = () => {
      const scrollY = window.scrollY;
      for (const el of document.querySelectorAll<HTMLElement>(
        "[data-parallax]",
      )) {
        const speed = Number.parseFloat(
          el.getAttribute("data-parallax") ?? "0",
        );
        el.style.transform = `translateY(${scrollY * speed}px)`;
      }
    };

    const onScroll = () => {
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    };
  }, []);
}
