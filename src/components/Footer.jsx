import { useEffect, useState } from "react";
import { FiArrowUp, FiArrowUpRight, FiCheck, FiCopy, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import footerImg from "../assets/footerImg.jpg";
import ScrollType from "./ScrollType";

const EMAIL = "sahanirohan313@gmail.com";

const socials = [
  { name: "Mail", icon: FiMail, href: `mailto:${EMAIL}`, color: "hover:text-[#b59a72]" },
  { name: "LinkedIn", icon: FaLinkedinIn, href: "https://linkedin.com/in/rohansahani", color: "hover:text-[#4c9be8]" },
  { name: "X", icon: FaXTwitter, href: "https://x.com/sahanirohan313", color: "hover:text-white" },
  { name: "GitHub", icon: FaGithub, href: "https://github.com/rohansahani-sde", color: "hover:text-white" },
  { name: "LeetCode", icon: SiLeetcode, href: "https://leetcode.com/u/sahanirohan313/", color: "hover:text-[#ffa116]" },
];

const targetRoles = [
  "Full-Stack Engineering",
  "Backend & APIs",
  "Generative AI & Agents",
  "Software Engineer (SDE)",
];

const getTime = () =>
  new Date().toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
  });

const Footer = () => {
  const [time, setTime] = useState(getTime);
  const [roleIdx, setRoleIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setTime(getTime()), 1000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer className="relative flex flex-col overflow-hidden bg-[#1b1f2e] text-[#f5efe6] lg:h-svh lg:min-h-[600px]">
      {/* Photo: banner on phones, right side on laptops */}
      <div className="relative h-60 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%]">
        <img src={footerImg} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1b1f2e] via-transparent to-[#1b1f2e]/60 lg:bg-gradient-to-r lg:from-[#1b1f2e] lg:via-[#1b1f2e]/20 lg:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 hidden h-48 bg-gradient-to-t from-[#1b1f2e] to-transparent lg:block" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-8 md:px-14 lg:pt-20 xl:px-0">
        <div className="lg:max-w-[48%]">
          <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-[#b59a72]">
            <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
              <span className="absolute h-full w-full animate-ping rounded-full bg-[#b59a72] opacity-60 motion-reduce:hidden" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-[#b59a72]" />
            </span>
            Available for 2027 roles
          </p>

          <h2 className="mt-3 font-['Instrument_Serif','Lora',Georgia,serif] text-[clamp(2.5rem,9svh,4.5rem)] leading-none">
             {/* Let&apos;s build something <em>worth shipping.</em> */}
             <ScrollType text="Let's build something worth shipping." /> 
          </h2>

          <button
            type="button"
            onClick={() => setRoleIdx((i) => (i + 1) % targetRoles.length)}
            title="Click to see my other focus areas"
            className="mt-4 cursor-pointer text-left text-sm text-[#f5efe6]/70"
          >
            Focus:{" "}
            <span className="border-b border-[#b59a72] pb-0.5 text-[#f5efe6] hover:text-[#b59a72]">{targetRoles[roleIdx]}</span>
            {/* <span aria-hidden="true" className="ml-2 text-[#b59a72]">↻</span> */}
          </button>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#f5efe6] px-5 py-3 text-sm font-medium text-[#1b1f2e] transition hover:bg-[#b59a72]"
            >
              Say hello <FiArrowUpRight aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-w-0 cursor-pointer items-center gap-2 rounded-full border border-[#f5efe6]/25 px-5 py-3 text-sm transition hover:border-[#b59a72]"
            >
              <span aria-live="polite" className="truncate">{copied ? "Email copied" : EMAIL}</span>
              {copied ? <FiCheck className="shrink-0 text-[#b59a72]" /> : <FiCopy className="shrink-0" />}
            </button>
          </div>

          <p className="mt-5 font-mono text-xs text-[#f5efe6]/55">Vadodara, India · {time} IST</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-4 md:px-14 xl:px-0">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#f5efe6]/15 pt-4">
          <ul className="flex flex-wrap gap-6">
            {socials.map(({ name, icon: Icon, href, color }) => (
              <li key={name}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className={`flex items-center gap-2 text-sm text-[#f5efe6]/70 transition hover:-translate-y-0.5 ${color}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {name}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/Rohan_Sahani_resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#f5efe6]/25 px-5 py-2 font-mono text-xs transition hover:border-[#b59a72]"
          >
            Résumé <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="mt-4 flex items-center justify-center font-mono text-[11px] text-[#d6a65d]">
          <p>Rohan Sahani · © {new Date().getFullYear()}</p>
          {/* <a href="#top" className="inline-flex items-center gap-1 uppercase tracking-widest hover:text-[#b59a72]">
            Back to top <FiArrowUp aria-hidden="true" />
          </a> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;