import { useCallback, useRef } from "react";

export interface TiltHandlers {
  onMouseMove: (e: React.MouseEvent<HTMLElement>) => void;
  onMouseLeave: () => void;
}

/**
 * Returns event handlers that apply a CSS 3D tilt + glare to the bound element ref.
 * The element must have `style` position set appropriately and a .tilt-glare child.
 */
export function useTilt(): [
  React.RefObject<HTMLDivElement | null>,
  TiltHandlers,
] {
  const ref = useRef<HTMLDivElement>(null);
  const rafId = useRef<number | null>(null);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    if (rafId.current) cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -12;
      const rotateY = ((x - cx) / cx) * 12;
      const glare = el.querySelector<HTMLElement>(".tilt-glare");
      const pctX = (x / rect.width) * 100;
      const pctY = (y / rect.height) * 100;
      el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03,1.03,1.03)`;
      el.style.transition = "transform 0.08s ease-out";
      if (glare) {
        glare.style.background = `radial-gradient(circle at ${pctX}% ${pctY}%, rgba(255,255,255,0.28) 0%, transparent 65%)`;
        glare.style.opacity = "1";
      }
    });
  }, []);

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
    el.style.transition = "transform 0.55s cubic-bezier(0.23, 1, 0.32, 1)";
    const glare = el.querySelector<HTMLElement>(".tilt-glare");
    if (glare) glare.style.opacity = "0";
  }, []);

  return [ref, { onMouseMove, onMouseLeave }];
}
