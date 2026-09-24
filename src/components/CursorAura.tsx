import { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  decay: number;
  hue: number;
}

/**
 * CursorAura — sharp solid-dot particle trail.
 * Cyan dots near the cursor → pink/magenta → purple as they trail behind.
 * No blur, no glow — just clean, solid circles.
 */
export function CursorAura() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Disable on touch devices and if user prefers reduced motion
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    if (isTouchDevice || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = window.devicePixelRatio || 1;

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const dots: Dot[] = [];
    let rafId = 0;

    const spawn = (mx: number, my: number) => {
      const count = 8 + Math.floor(Math.random() * 7);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.3 + Math.random() * 1.8;
        dots.push({
          x: mx + (Math.random() - 0.5) * 4,
          y: my + (Math.random() - 0.5) * 4,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.5 + Math.random() * 4.5,
          life: 0,
          decay: 0.008 + Math.random() * 0.014,
          // Born cyan (185) → ages to pink (330) → purple (280)
          hue: 185 + Math.random() * 20,
        });
      }
    };

    const onMove = (e: MouseEvent) => spawn(e.clientX, e.clientY);
    window.addEventListener("mousemove", onMove, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = dots.length - 1; i >= 0; i--) {
        const d = dots[i];
        d.life += d.decay;
        if (d.life >= 1) {
          dots.splice(i, 1);
          continue;
        }

        d.x += d.vx;
        d.y += d.vy;
        d.vy += 0.03;
        d.vx *= 0.985;
        d.vy *= 0.985;

        const t = d.life;
        const alpha = 1 - t * t;                       // fade gently
        const radius = d.size * (1 - t * 0.6);         // shrink

        // Hue shifts: cyan (185) → pink/magenta (330) → purple (280)
        // We go 185 → 330 in first half, then 330 → 280 in second half
        let hue: number;
        if (t < 0.5) {
          hue = d.hue + t * 2 * 145;  // 185 → ~330
        } else {
          hue = 330 - (t - 0.5) * 2 * 50; // 330 → ~280
        }

        const sat = 90 + Math.random() * 10;
        const lit = 55 + t * 10;

        // Just a solid filled circle — no gradients, no blur
        ctx.beginPath();
        ctx.arc(d.x, d.y, Math.max(radius, 0.5), 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue},${sat}%,${lit}%,${alpha})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 99999,
      }}
    />
  );
}
