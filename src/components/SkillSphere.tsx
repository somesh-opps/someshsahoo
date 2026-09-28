import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { useInView } from "framer-motion";

interface SkillNode {
  name: string;
  icon?: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  mark?: string;
  tone: string;
  color?: string;
}

const TONE_CSS: Record<string, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  accent: "text-accent",
  orange: "text-project-orange",
  green: "text-project-green",
  muted: "text-muted-foreground",
  foreground: "text-foreground",
  project: "text-project-orange",
  teal: "text-accent",
};

/** Fibonacci sphere — distributes N points evenly on a unit sphere */
function fibSphere(n: number): [number, number, number][] {
  const pts: [number, number, number][] = [];
  const ga = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    const t = ga * i;
    pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
  }
  return pts;
}

/** Rotate a point: Y-axis then X-axis */
function rot3(x: number, y: number, z: number, rx: number, ry: number): [number, number, number] {
  const x1 = x * Math.cos(ry) + z * Math.sin(ry);
  const z1 = -x * Math.sin(ry) + z * Math.cos(ry);
  const y1 = y * Math.cos(rx) - z1 * Math.sin(rx);
  const z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
  return [x1, y1, z2];
}

export function SkillSphere({ skills }: { skills: SkillNode[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);

  const isInView = useInView(wrapRef, { once: true, amount: 0.1 });
  const isInViewRef = useRef(false);
  useEffect(() => { isInViewRef.current = isInView; }, [isInView]);
  const introProgress = useRef(0);

  const basePos = useMemo(() => fibSphere(skills.length), [skills.length]);

  const rotation = useRef({ x: -0.3, y: 0 });
  const AUTO_SPEED = 0.003; // constant Y rotation per frame
  const drag = useRef({ on: false, x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const wrap = wrapRef.current!;
    let W = 0, H = 0, R = 0;
    let rafId = 0;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      R = Math.min(W, H) * 0.40;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const drawWire = (cx: number, cy: number, rx: number, ry: number, p: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = `hsla(264, 80%, 60%, ${0.18 * p})`;
      ctx.lineWidth = 0.8;

      const isMobile = W < 768;
      const latCount = isMobile ? 8 : 14;
      const lonCount = isMobile ? 10 : 18;
      const segments = isMobile ? 36 : 72;

      // Latitude lines (more lines = denser grid)
      for (let i = 0; i <= latCount; i++) {
        const phi = (Math.PI * i) / latCount;
        ctx.beginPath();
        for (let j = 0; j <= segments; j++) {
          const theta = (2 * Math.PI * j) / segments;
          const [px, py] = rot3(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta), rx, ry);
          j === 0 ? ctx.moveTo(cx + px * R, cy + py * R) : ctx.lineTo(cx + px * R, cy + py * R);
        }
        ctx.stroke();
      }

      // Longitude lines (more lines = denser grid)
      for (let i = 0; i < lonCount; i++) {
        const theta = (2 * Math.PI * i) / lonCount;
        ctx.beginPath();
        for (let j = 0; j <= segments; j++) {
          const phi = (Math.PI * j) / segments;
          const [px, py] = rot3(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta), rx, ry);
          j === 0 ? ctx.moveTo(cx + px * R, cy + py * R) : ctx.lineTo(cx + px * R, cy + py * R);
        }
        ctx.stroke();
      }
    };

    const tick = () => {
      if (isInViewRef.current) {
        introProgress.current += (1 - introProgress.current) * 0.04;
      }
      const p = introProgress.current;

      const r = rotation.current;

      // Always rotate at a constant speed
      if (!drag.current.on) {
        r.y += AUTO_SPEED;
      }

      const cx = W / 2, cy = H / 2;
      drawWire(cx, cy, r.x, r.y, p);

      for (let i = 0; i < basePos.length; i++) {
        const [bx, by, bz] = basePos[i];
        const [rx, ry, rz] = rot3(bx, by, bz, r.x, r.y);

        const depth = (rz + 1) / 2; // 0 = back, 1 = front
        const scale = 0.4 + depth * 1.1;
        const opacity = (0.12 + depth * 0.88) * p;

        const el = nodeRefs.current[i];
        if (el) {
          const scatterScale = 1 + 3 * (1 - p);
          el.style.left = `${cx + rx * R * scatterScale}px`;
          el.style.top = `${cy + ry * R * scatterScale}px`;
          el.style.transform = `translate(-50%, -50%) scale(${scale})`;
          el.style.opacity = `${opacity}`;
          el.style.zIndex = `${Math.round(depth * 100)}`;
          
          const dist2D = Math.sqrt(rx * rx + ry * ry);
          const autoOpacity = rz > 0 ? Math.max(0, 1 - dist2D * 1.5) : 0;
          el.style.setProperty('--auto-opacity', (autoOpacity * p).toFixed(3));
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    // Mouse drag
    const onDown = (e: MouseEvent) => { drag.current = { on: true, x: e.clientX, y: e.clientY }; };
    const onMove = (e: MouseEvent) => {
      if (!drag.current.on) return;
      const dx = e.clientX - drag.current.x;
      const dy = e.clientY - drag.current.y;
      rotation.current.y += dx * 0.002;
      rotation.current.x += dy * 0.002;
      drag.current.x = e.clientX;
      drag.current.y = e.clientY;
    };
    const onUp = () => { drag.current.on = false; };

    // Touch drag
    const onTS = (e: TouchEvent) => { const t = e.touches[0]; drag.current = { on: true, x: t.clientX, y: t.clientY }; };
    const onTM = (e: TouchEvent) => {
      if (!drag.current.on) return;
      const t = e.touches[0];
      const dx = t.clientX - drag.current.x;
      const dy = t.clientY - drag.current.y;
      rotation.current.y += dx * 0.002;
      rotation.current.x += dy * 0.002;
      drag.current.x = t.clientX;
      drag.current.y = t.clientY;
    };
    const onTE = () => { drag.current.on = false; };

    wrap.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    wrap.addEventListener("touchstart", onTS, { passive: true });
    window.addEventListener("touchmove", onTM, { passive: true });
    window.addEventListener("touchend", onTE);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      wrap.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      wrap.removeEventListener("touchstart", onTS);
      window.removeEventListener("touchmove", onTM);
      window.removeEventListener("touchend", onTE);
    };
  }, [basePos]);

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto aspect-square w-full max-w-[620px] cursor-grab select-none active:cursor-grabbing"
    >
      <canvas ref={canvasRef} className="absolute inset-0" />
      {skills.map((skill, i) => {
        const Icon = skill.icon;
        const tone = skill.color ? "" : (TONE_CSS[skill.tone] || "text-primary");
        const isHov = hovered === i;

        return (
          <div
            key={skill.name}
            ref={(el) => { nodeRefs.current[i] = el; }}
            className="absolute will-change-[transform,opacity]"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-200 ${tone} ${
                isHov
                  ? "scale-125 border border-primary/40 bg-card/80 shadow-[0_0_28px_var(--hov-glow)]"
                  : "bg-transparent"
              }`}
              style={{
                // @ts-ignore
                "--hov-glow": skill.color ? `${skill.color}72` : 'hsl(var(--primary)/0.45)'
              }}
            >
              {Icon ? (
                // @ts-ignore
                <Icon className="h-7 w-7" color={skill.color} aria-label={skill.name} role="img" />
              ) : (
                <span className="text-xl font-black" style={skill.color ? { color: skill.color } : {}}>{skill.mark}</span>
              )}
            </div>
            <div 
              className={`absolute left-1/2 top-full pointer-events-none whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary transition-all duration-300 ${isHov ? "-translate-x-1/2 -translate-y-1 scale-110 border border-primary/30 bg-primary/20 shadow-[0_0_20px_hsl(var(--primary)/0.3)] backdrop-blur-sm" : "-translate-x-1/2 -translate-y-1 border border-transparent bg-transparent"}`}
              style={{ opacity: isHov ? 1 : "var(--auto-opacity, 0)" }}
            >
              {skill.name}
            </div>
          </div>
        );
      })}
    </div>
  );
}
