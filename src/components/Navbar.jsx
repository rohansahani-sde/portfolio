import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";

const links = ["About", "Projects", "Skills", "Education", "Contact"];

function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [offsetX, setOffsetX] = useState(0);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      // Hide pill + Résumé when scrolling down past 80px, show on scroll up
      if (Math.abs(delta) >= 6) {
        if (delta > 0 && currentY > 80) {
          setHidden(true);
        } else if (delta < 0) {
          setHidden(false);
        }
        lastScrollY.current = currentY;
      }

      // 0px at top -> slides left to -38.7188px as you scroll down
      const progress = Math.min(currentY / 120, 1);
      setOffsetX(-38.7188 * progress);
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Always-visible RS monogram */}
      <a
        href="#"
        aria-label="Rohan Sahani — Home"
        style={{
          top: "clamp(22px, 3.2vh, 34px)",
          left: "clamp(24px, 5vw, 72px)",
          transform: `translate3d(${offsetX}px, 0px, 0px)`,
        }}
        className="fixed z-50 pointer-events-auto cursor-pointer font-['Instrument_Serif','Instrument_Serif_Fallback',Georgia,serif] text-[26px] font-normal italic leading-[26px] tracking-tight text-[rgb(246,241,233)] will-change-transform "
      >
        R<em className="italic">S</em>
      </a>

      {/* Hideable nav pill + Résumé button */}
      <header
        className={`fixed inset-x-0 top-0 z-40 pointer-events-none transition-transform duration-300 ease-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <nav className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-16">
          {/* Center: Frosted glass pill nav */}
          <ul className="pointer-events-auto absolute left-1/2 hidden -translate-x-1/2 items-center gap-px rounded-full bg-black/30 px-1 py-1 text-[rgb(246,241,233)] backdrop-blur-md md:flex">
            {links.map((link, i) => (
              <li key={link} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden="true" className="px-1.5 text-[rgb(246,241,233)]/40">
                    ·
                  </span>
                )}
                <a
                  href={`#${link.toLowerCase()}`}
                  className="cursor-pointer rounded-full px-2 py-1 text-sm font-normal text-[rgb(246,241,233)]/90 transition-colors hover:text-[rgb(246,241,233)]"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Résumé button */}
          <a
            href="/Rohan_Sahani_resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="pointer-events-auto ml-auto cursor-pointer inline-flex items-center gap-1 border border-[#d6a65d] rounded-md bg-white/85 px-4 py-2 text-xs font-medium text-black transition-all duration-300 hover:bg-white hover:shadow-[0_0_20px_rgba(181,154,114,0.7)]"
          >
            Résumé <span><FiArrowUpRight /> </span>
          </a>
        </nav>
      </header>
    </>
  );
}

export default Navbar;
