import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
// import img from '/projects/two.png'

const projects = [
  {
    title: "AI Mock Test Platform",
    category: "Web app · AI Assessment",
    description: "A full-stack platform for placement practice. It generates role-based MCQ and DSA questions, runs code in four languages against hidden test cases and grades it automatically.",
    image: "/projects/one.png",
    tech: ["React", "Node.js", "Express.js", "FastAPI", "MongoDB", "Groq LLM"],
    live: "",
    github: "https://github.com/rohansahani-sde/AI_Mock_Test_Platform",
  },
  {
    title: "LeetPush",
    category: "Browser extension · Developer Tool",
    description: "An Edge extension that syncs accepted LeetCode solutions to GitHub in one click, organized by problem and approach so earlier solutions are never overwritten. Used by 50+ people.",
    image: "/projects/two.png",
    tech: ["JavaScript", "Node.js", "Express.js", "GitHub API", "OAuth 2.0"],
    live: "https://microsoftedge.microsoft.com/addons/detail/leetpush/dllaoogleglgdlhnbknckgdiakmnbgcc",
    github: "",
  },
  {
    title: "Event Ticket Booking",
    category: "Web app · Booking System",
    description: "A MERN app where users search events and book or cancel tickets, and admins manage events and seats. Atomic database updates stop simultaneous bookings from overselling.",
    image: "/projects/three.png",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Jest"],
    live: "https://drive.google.com/file/d/1da2sdYgD9Iv2sYF35bWVdIcsDxix14CO/view",
    github: "https://github.com/rohansahani-sde/event-ticket-booking",
  },
  {
    title: "AI Revision Master",
    category: "Web app · DSA Study Planner",
    description: "A study planner that uses the Gemini API to build day-wise DSA roadmaps, with saved plans, revision reminders and flashcard quizzes for topic-wise practice.",
    image: "/projects/four.png",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Gemini API", "Tailwind CSS"],
    live: "",
    github: "https://github.com/rohansahani-sde/revision-master",
  },
];

const GITHUB_PROFILE = "https://github.com/rohansahani-sde";
const serif = "font-['Lora']";
const num = (i) => String(i + 1).padStart(2, "0");

const Projects = () => {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);
  const total = projects.length;

  // fade and rise when the section scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const go = (step) => setActive((a) => (a + step + total) % total);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="flex flex-col overflow-hidden bg-[#1b1f2e] px-6 py-20 text-[#f1eadf] md:px-14 lg:h-svh lg:min-h-[600px] lg:pb-20 "
    >
      <div
        className={`grid min-h-0 flex-1 items-center gap-10 transition duration-700 motion-reduce:transition-none lg:grid-cols-[345px_1fr] lg:grid-rows-[minmax(0,1fr)] ${
          visible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
        }`}
      >
        {/* Left side */}
        <div>
          <h2 className={`${serif} text-5xl leading-tight`}>
            <span className="mr-2 font-mono text-base text-[#b59a72] md:text-lg">02.</span>
            Selected
            <br />
            <em>Work.</em>
          </h2>

          <div className="mt-6 flex items-center gap-4">
            <button
              onClick={() => go(-1)}
              aria-label="Previous project"
              className="h-10 w-10 cursor-pointer rounded-full border border-white/20 transition hover:border-white/60"
            >
              ‹
            </button>
            <span className="text-sm text-white/40">
              <span className="text-base text-[#b59a72]">{num(active)}</span> / {num(total - 1)}
            </span>
            <button
              onClick={() => go(1)}
              aria-label="Next project"
              className="h-10 w-10 cursor-pointer rounded-full border border-white/20 transition hover:border-white/60"
            >
              ›
            </button>
          </div>

          <ul className="mt-4 border-t border-white/10">
            {projects.map((p, i) => (
              <li key={p.title} className="border-b border-white/10">
                <button
                  onClick={() => setActive(i)}
                  className={`flex w-full cursor-pointer items-center gap-6 border-l-2 py-3 pl-4 text-left transition-colors ${
                    i === active
                      ? "border-[#b59a72] font-semibold text-[#f1eadf]"
                      : "border-transparent text-white/50 hover:text-white/80"
                  }`}
                >
                  <span className="text-xs text-white/40">{num(i)}</span>
                  {p.title}
                </button>
              </li>
            ))}
          </ul>

          <a
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block border-b border-white/20 pb-1 text-xs tracking-widest text-white/70 hover:text-white"
          >
            MORE ON GITHUB ↗
          </a>
        </div>

        {/* Stacked cards */}
        <div className="relative h-[600px] min-h-0 [--step:0px] lg:mr-[190px] lg:h-140 lg:[--step:68px]">
          {projects.map((p, i) => {
            const pos = (i - active + total) % total; // 0 = front card
            const front = pos === 0;

            return (
              <article
                key={p.title}
                style={{
                  transform: `translate(calc(var(--step) * ${pos}), calc(var(--step) * ${pos * 0.3}))`,
                  zIndex: total - pos,
                }}
                className="absolute inset-x-0 bottom-0 top-0 overflow-hidden rounded-2xl border border-white/15 bg-[#252c40] shadow-2xl transition-transform duration-500 ease-out motion-reduce:transition-none lg:bottom-[60px]"
              >
                {/* Card content, only on the front card */}
                <div
                  inert={!front}
                  className={`flex h-full flex-col p-2 transition-opacity motion-reduce:transition-none ${
                    front ? "opacity-100 delay-300 duration-500 border border-[#b59a72] rounded-2xl" : "opacity-0 duration-100"
                  }`}
                >
                  <img
                    src={p.image}
                    alt={`${p.title} screenshot`}
                    className="min-h-0 w-full flex-1 basis-0 rounded-xl bg-black/30 object-cover object-top"
                  />

                  <div className="shrink-0 px-3 pt-4">
                    <p className="text-xs uppercase tracking-widest text-white/40">{p.category}</p>
                    <h3 className={`${serif} mt-1 text-4xl`}>{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">{p.description}</p>

                    <div className="mt-4 flex items-center gap-6 text-sm font-semibold">
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer" className="rounded-md bg-[#f1eadf] px-5 py-2.5 inline-flex items-center gap-2 text-neutral-900 hover:bg-white">
                          View live <FiArrowUpRight />
                        </a>
                      )}
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noreferrer" className="border-b border-white/20 pb-1 hover:border-white inline-flex items-center">
                          GitHub <FiArrowUpRight /> 
                        </a>
                      )}
                    </div>

                    <p className="mt-4 border-t border-white/10 pt-3 text-xs text-white/40">
                      {p.tech.join(" · ")}
                    </p>
                  </div>
                </div>

                {/* Vertical label on the cards behind */}
                {!front && (
                  <button
                    onClick={() => setActive(i)}
                    aria-label={`Show ${p.title}`}
                    className="absolute inset-y-0 right-0 flex w-[68px] cursor-pointer flex-col items-center justify-center gap-5 text-white/60 hover:text-white"
                  >
                    <span className="text-xs text-[#b59a72]">{num(i)}</span>
                    <span className="text-xs font-semibold uppercase tracking-widest [writing-mode:vertical-rl]">
                      {p.title}
                    </span>
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;