import { useEffect, useRef } from "react";

const Snowfall = ({ density = 1 }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let width, height, flakes, frame;
    let last = performance.now();

    const makeFlake = () => {
      const depth = Math.random(); // 0 = far away, 1 = close
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.5 + depth * depth * 2.2,
        speed: 25 + depth * 55, // pixels per second
        drift: 6 + Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.2 + depth * 0.6,
      };
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(((width * height) / 8000) * density);
      flakes = Array.from({ length: count }, makeFlake);
    };

    const draw = (now) => {
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;

      // a slow breeze that changes direction over time
      const wind = Math.sin(now / 7000) * 12 + Math.sin(now / 2900) * 5;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#ffffff";

      for (const f of flakes) {
        f.y += f.speed * delta;
        f.x += (Math.sin(now / 1500 + f.phase) * f.drift + wind * f.radius * 0.5) * delta;
        f.x = (f.x + width) % width; // leave one side, return on the other
        if (f.y > height + 5) {
          f.y = -5;
          f.x = Math.random() * width;
        }
        ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 h-full w-full" />;
};

export default Snowfall;