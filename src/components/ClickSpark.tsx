import { useRef, useEffect, useCallback, ReactNode } from "react";

interface ClickSparkProps {
  sparkColor?: string;
  sparkSize?: number;
  sparkRadius?: number;
  sparkCount?: number;
  duration?: number;
  extraScale?: number;
  easing?: "linear" | "ease-in" | "ease-out" | "ease-in-out";
  children?: ReactNode;
  className?: string;
}

interface Spark {
  x: number;
  y: number;
  angle: number;
  startTime: number;
}

const ClickSpark = ({
  sparkColor = "#fff",
  sparkSize = 10,
  sparkRadius = 15,
  sparkCount = 8,
  duration = 400,
  extraScale = 1.0,
  easing = "ease-out",
  children,
  className = "",
}: ClickSparkProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sparksRef = useRef<Spark[]>([]);
  const animationRef = useRef<number | null>(null);

  // Easing function corresponding to 'ease-out' (easeOutQuart)
  const easeOutQuart = (x: number): number => {
    return 1 - Math.pow(1 - x, 4);
  };

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let activeSparks = false;
    const now = performance.now();

    ctx.strokeStyle = sparkColor;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";

    sparksRef.current = sparksRef.current.filter((spark) => {
      const elapsed = now - spark.startTime;
      if (elapsed >= duration) return false;
      
      activeSparks = true;
      const progress = elapsed / duration;
      const eased = easeOutQuart(progress);
      
      const distance = eased * sparkRadius * extraScale;
      const lineLength = sparkSize * (1 - eased);

      const x1 = spark.x + Math.cos(spark.angle) * distance;
      const y1 = spark.y + Math.sin(spark.angle) * distance;
      const x2 = spark.x + Math.cos(spark.angle) * (distance + lineLength);
      const y2 = spark.y + Math.sin(spark.angle) * (distance + lineLength);

      ctx.globalAlpha = 1 - progress;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      return true;
    });

    if (activeSparks) {
      animationRef.current = requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, [sparkColor, sparkSize, sparkRadius, extraScale, duration]);

  const handleClick = useCallback((e: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const now = performance.now();
    // Offset the rotation randomly so the spark pattern feels organic on each click
    const startAngle = Math.random() * Math.PI * 2;
    for (let i = 0; i < sparkCount; i++) {
      const angle = startAngle + (i * 2 * Math.PI) / sparkCount;
      sparksRef.current.push({ x, y, angle, startTime: now });
    }

    if (!animationRef.current || sparksRef.current.length === sparkCount) {
      animationRef.current = requestAnimationFrame(draw);
    }
  }, [sparkCount, draw]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleContainerClick = (e: MouseEvent) => {
      handleClick(e);
    };
    
    // Use capture phase to ensure it records clicks even if children stop propagation
    container.addEventListener("click", handleContainerClick, true);
    return () => {
      container.removeEventListener("click", handleContainerClick, true);
    };
  }, [handleClick]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    
    resizeCanvas();
    const ro = new ResizeObserver(resizeCanvas);
    ro.observe(container);
    return () => {
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`} style={{ width: '100%', height: '100%' }}>
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-[9999]"
      />
      {children}
    </div>
  );
};

export default ClickSpark;
