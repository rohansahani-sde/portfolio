import { useEffect, useRef, useState } from "react";

const ScrollType = ({ text, className = "" }) => {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const { top } = ref.current.getBoundingClientRect();
      const start = window.innerHeight * 0.9; // typing begins
      const end = window.innerHeight * 0.4; // typing finishes
      setProgress(Math.min(1, Math.max(0, (start - top) / (start - end))));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const typed = Math.round(progress * text.length);

  return (
    <h2 ref={ref} aria-label={text} className={className} style={{ opacity: 0.2 + progress * 0.8 }}>
      <span aria-hidden="true">
        {text.slice(0, typed)}
        {typed > 0 && typed < text.length && <span className="border-r border-current" />}
        <span className="invisible">{text.slice(typed)}</span>
      </span>
    </h2>
  );
};

export default ScrollType;