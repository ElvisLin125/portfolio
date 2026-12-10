import { useEffect, useRef, type RefObject } from "react";

const motes = [
  [66, 19], [83, 15], [91, 30], [75, 39], [87, 51], [70, 62],
  [91, 68], [79, 26], [56, 24], [94, 18], [79, 56], [64, 76],
  [82, 72], [91, 42], [69, 51], [47, 15], [58, 34], [64, 46],
  [76, 13], [88, 23], [96, 36], [80, 45], [60, 55], [49, 66],
  [53, 82], [74, 80], [90, 83], [95, 59], [84, 62], [72, 28],
  [36, 26], [30, 71],
];

export function HeroAtmosphere({ surfaceRef }: { surfaceRef: RefObject<HTMLElement> }) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const surface = surfaceRef.current;
    const layer = layerRef.current;
    if (!surface || !layer) return;

    const elements = layer.querySelectorAll<HTMLSpanElement>(".hero-mote");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const repelMotes = () => {
      frame = 0;
      const { left, top, width, height } = layer.getBoundingClientRect();
      const radius = Math.min(150, width * 0.26);

      elements.forEach((element, index) => {
        const [x, y] = motes[index];
        const dx = left + width * x / 100 - pointerX;
        const dy = top + height * y / 100 - pointerY;
        const distance = Math.hypot(dx, dy);
        if (distance >= radius) {
          element.style.removeProperty("translate");
          return;
        }

        const offset = 32 * (1 - distance / radius) ** 2;
        const angle = Math.atan2(dy, dx);
        element.style.translate = `${Math.cos(angle) * offset}px ${Math.sin(angle) * offset}px`;
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reducedMotion.matches) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = requestAnimationFrame(repelMotes);
    };

    const resetMotes = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      elements.forEach((element) => element.style.removeProperty("translate"));
    };

    surface.addEventListener("pointermove", handlePointerMove);
    surface.addEventListener("pointerleave", resetMotes);
    reducedMotion.addEventListener("change", resetMotes);

    return () => {
      surface.removeEventListener("pointermove", handlePointerMove);
      surface.removeEventListener("pointerleave", resetMotes);
      reducedMotion.removeEventListener("change", resetMotes);
      resetMotes();
    };
  }, [surfaceRef]);

  return (
    <div aria-hidden="true" className="hero-atmosphere">
      <div ref={layerRef} className="hero-particles">
        {motes.map(([x, y], index) => (
          <span
            key={`${x}:${y}`}
            className="hero-mote"
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-index * 1.7}s` }}
          />
        ))}
      </div>
    </div>
  );
}
