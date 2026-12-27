// import React, { useEffect, useRef, useState } from 'react'

// const educationEntries = [
//   {
//     period: 'Expected 2027',
//     degree: 'B.Tech in Computer Science & Engineering',
//     institution: 'Parul University',
//     location: 'Vadodara, Gujarat',
//     status: 'Current',
//     summary:
//       'Focused on full-stack web systems, applied generative AI, and core computer science foundations alongside campus placement drives and GATE preparation.',
//     highlights: [
//       'Full-Stack MERN & Backend Architecture',
//       'RAG, LangChain & Agentic Workflows',
//       '700+ LeetCode Problems · 1742 Rating',
//     ],
//   },
//   {
//     period: 'Verified Credentials',
//     degree: 'Certifications & Academic Recognition',
//     institution: 'AWS Academy · NPTEL (IIT Kharagpur) · Smart Interviews',
//     location: 'Online & Institutional',
//     status: 'Completed',
//     summary:
//       'Supplementary coursework and competitive problem-solving credentials reinforcing cloud fundamentals, algorithms, and technical quiz performance.',
//     highlights: [
//       'AWS Academy Graduate',
//       'NPTEL Certification (IIT Kharagpur)',
//       'Smart Interviews Certification',
//       '3rd Place Award Certificate',
//     ],
//   },
// ]

// const clamp01 = (v) => Math.min(1, Math.max(0, v))

// const Education = () => {
//   const sectionRef = useRef(null)
//   const [progress, setProgress] = useState(0)

//   useEffect(() => {
//     const el = sectionRef.current
//     if (!el) return

//     let rafId = null

//     const update = () => {
//       rafId = null
//       const rect = el.getBoundingClientRect()
//       const vh = window.innerHeight || 1

//       const enter = clamp01((vh * 0.92 - rect.top) / (vh * 0.45))
//       const exit = clamp01((rect.bottom - vh * 0.12) / (vh * 0.32))
//       const next = rect.top > vh ? 0 : Math.min(enter, exit)

//       setProgress((prev) => (Math.abs(prev - next) < 0.004 ? prev : next))
//     }

//     const onScroll = () => {
//       if (rafId === null) {
//         rafId = window.requestAnimationFrame(update)
//       }
//     }

//     update()
//     window.addEventListener('scroll', onScroll, { passive: true })
//     window.addEventListener('resize', onScroll, { passive: true })

//     return () => {
//       if (rafId !== null) window.cancelAnimationFrame(rafId)
//       window.removeEventListener('scroll', onScroll)
//       window.removeEventListener('resize', onScroll)
//     }
//   }, [])

//   const headerOpacity = clamp01(progress * 1.25)
//   const headerY = (1 - progress) * 28

//   return (
//     <section
//       id="education"
//       ref={sectionRef}
//       className="relative overflow-hidden bg-[#1b1f2e] px-6 py-24 text-[#f1eadf] md:px-16 lg:py-28"
//     >
//       {/* Subtle dotted field matching Skills */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(245,239,230,0.28)_1px,transparent_1px)] [background-size:28px_28px]"
//       />

//       <div className="relative z-10 mx-auto max-w-6xl">
//         {/* Section header */}
//         <div
//           style={{
//             opacity: headerOpacity,
//             transform: `translate3d(0, ${headerY}px, 0)`,
//           }}
//           className="flex flex-col justify-between gap-6 border-b border-[#f5efe6]/15 pb-8 will-change-transform motion-reduce:transform-none motion-reduce:opacity-100 md:flex-row md:items-end"
//         >
//           <div className="space-y-3">
//             <div className="flex items-center gap-4">
//               <span className="font-mono text-sm tracking-widest text-[#b59a72]">03.</span>
//               <span className="font-['Inter','Inter_Fallback',sans-serif] text-[12.48px] font-normal uppercase tracking-[0.2em] text-[#f5efe6]/70">
//                 Academic Foundation
//               </span>
//             </div>
//             <h2 className="font-['Instrument_Serif','Lora',Georgia,serif] text-5xl font-normal leading-none text-[#f5efe6] md:text-6xl">
//               Education &amp; <em className="italic">Credentials.</em>
//             </h2>
//           </div>

//           <p className="max-w-md font-['Inter','Inter_Fallback',sans-serif] text-sm leading-relaxed text-[#f5efe6]/75">
//             Degree coursework, technical certifications, and problem-solving milestones behind my
//             engineering work.
//           </p>
//         </div>

//         {/* Editorial timeline entries */}
//         <div className="mt-12 space-y-6">
//           {educationEntries.map((entry, idx) => {
//             const cardP = clamp01((progress - idx * 0.14) / 0.65)
//             const cardY = (1 - cardP) * 32

//             return (
//               <article
//                 key={entry.degree}
//                 style={{
//                   opacity: cardP,
//                   transform: `translate3d(0, ${cardY}px, 0)`,
//                 }}
//                 className="group rounded-xl border border-[#f5efe6]/12 bg-[#252c40]/75 p-6 transition-[border-color,background-color] duration-300 hover:border-[#b59a72]/55 hover:bg-[#252c40] will-change-transform motion-reduce:transform-none motion-reduce:opacity-100 md:p-8"
//               >
//                 <div className="flex flex-col justify-between gap-4 border-b border-[#f5efe6]/10 pb-5 md:flex-row md:items-start">
//                   <div>
//                     <div className="flex flex-wrap items-center gap-3">
//                       <span className="font-mono text-xs uppercase tracking-widest text-[#b59a72]">
//                         {entry.period}
//                       </span>
//                       <span className="rounded-full border border-[#b59a72]/35 bg-[#1b1f2e]/80 px-2.5 py-0.5 font-mono text-[11px] text-[#f5efe6]/80">
//                         {entry.status}
//                       </span>
//                     </div>

//                     <h3 className="mt-2 font-['Instrument_Serif','Lora',Georgia,serif] text-3xl font-normal text-[#f5efe6] md:text-4xl">
//                       {entry.degree}
//                     </h3>

//                     <p className="mt-1 font-['Inter','Inter_Fallback',sans-serif] text-sm text-[#f5efe6]/80">
//                       {entry.institution}
//                       <span className="mx-2 text-[#f5efe6]/35">·</span>
//                       <span className="text-[#f5efe6]/60">{entry.location}</span>
//                     </p>
//                   </div>
//                 </div>

//                 <p className="mt-5 max-w-3xl font-['Inter','Inter_Fallback',sans-serif] text-sm leading-relaxed text-[#f5efe6]/75">
//                   {entry.summary}
//                 </p>

//                 <ul className="mt-5 flex flex-wrap gap-2">
//                   {entry.highlights.map((item) => (
//                     <li
//                       key={item}
//                       className="rounded-full border border-[#f5efe6]/12 bg-[#1b1f2e]/85 px-3.5 py-1.5 font-['Inter','Inter_Fallback',sans-serif] text-xs font-normal text-[#f5efe6]/90 transition-colors duration-200 hover:border-[#b59a72] hover:text-[#f5efe6]"
//                     >
//                       {item}
//                     </li>
//                   ))}
//                 </ul>
//               </article>
//             )
//           })}
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Education
import React, { useEffect, useRef, useState } from 'react'

const semesters = [8.38, 7.75, 8.55, 7.0, 7.73, 8.13] // SGPA, Sem 1 to 6
const grades = { O: 5, 'A+': 17, A: 17, 'B+': 14, B: 3 }

const education = [
  {
    years: '2023 – 2027',
    title: 'B.Tech, Computer Science & Engineering',
    place: 'Parul University, Vadodara',
    score: '7.90',
    unit: 'CGPA',
    max: 10,
    note: '56 of 56 subjects passed · 0 backlogs',
    rows: semesters.map((value, i) => [`Semester ${i + 1}`, value]),
  },
  {
    years: '2022',
    title: 'Class XII (Senior Secondary), CBSE',
    place: 'Central Public School, Azamgarh',
    score: '68.2%',
    unit: 'Five main subjects',
    max: 100,
    rows: [['English', 79], ['Hindi', 85], ['Mathematics', 45], ['Physics', 63], ['Chemistry', 69]],
  },
  {
    years: '2020',
    title: 'Class X (Secondary), CBSE',
    place: 'Central Public School, Azamgarh',
    score: '77.6%',
    unit: 'Five subjects',
    max: 100,
    rows: [['English', 72], ['Hindi', 85], ['Mathematics', 81], ['Science', 71], ['Social Science', 79]],
  },
]

const serif = "font-['Lora',Georgia,serif]"

const Education = () => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(0)
  const current = education[active]

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="education"
      ref={ref}
      className="flex flex-col bg-[#1b1f2e] px-6 pb-6 pt-20 text-[#f1eadf] md:px-16 lg:h-svh lg:min-h-[580px]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col lg:min-h-0">
        <div className="flex items-center gap-4">
          <h2 className="shrink-0 font-['Instrument_Serif','Lora',Georgia,serif] text-3xl">
            <span className="mr-2 font-mono text-base text-[#b59a72]">04.</span>
            Edu<em className="italic">cation</em>
          </h2>
          <div className="h-px flex-1 bg-[#f5efe6]/15" />
        </div>

        <div className="mt-4 grid flex-1 gap-6 lg:min-h-0 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Timeline */}
          <ol className="flex flex-col justify-center gap-3 border-l border-white/15 pl-6">
            {education.map((item, i) => (
              <li key={item.title} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] top-6 h-[11px] w-[11px] rounded-full transition ${
                    i === active ? 'bg-[#b59a72] ring-4 ring-[#b59a72]/25' : 'bg-white/30'
                  }`}
                />
                <button
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition ${
                    i === active ? 'border-[#b59a72] bg-[#232839]' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <span className="font-mono text-xs text-[#b59a72]">{item.years}</span>
                  <span className={`${serif} mt-1 block text-lg`}>{item.title}</span>
                  <span className="block text-sm text-white/50">{item.place}</span>
                </button>
              </li>
            ))}
          </ol>

          {/* Result panel */}
          <div className="flex flex-col rounded-2xl border border-white/10 bg-[#232839] p-6">
            <div aria-live="polite" className="flex flex-wrap items-end justify-between gap-2">
              <p>
                <span className={`${serif} text-5xl text-[#b59a72]`}>{current.score}</span>
                <span className="ml-3 text-sm text-white/60">{current.unit}</span>
              </p>
              {current.note && <p className="text-xs text-white/60">{current.note}</p>}
            </div>

            {/* One bar per semester or subject */}
            <div key={active} className="mt-6 flex min-h-[220px] flex-1 items-stretch gap-2 md:gap-4">
              {current.rows.map(([label, value], i) => (
                <div key={label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
                  <span className="font-mono text-xs">{current.max === 10 ? value.toFixed(2) : value}</span>
                  <div className="relative w-full max-w-14 flex-1 overflow-hidden rounded-t-lg bg-white/5">
                    <div
                      style={{
                        height: visible ? `${(value / current.max) * 100}%` : '0%',
                        transitionDelay: `${i * 90}ms`,
                      }}
                      className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#b59a72]/40 to-[#b59a72] transition-all duration-700 ease-out starting:!h-0 motion-reduce:transition-none"
                    />
                  </div>
                  <span className="w-full truncate text-center text-[11px] text-white/55" title={label}>
                    {current.max === 10 ? `Sem ${i + 1}` : label}
                  </span>
                </div>
              ))}
            </div>

            {active === 0 && (
              <ul aria-label="Grades obtained" className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {Object.entries(grades).map(([grade, count]) => (
                  <li key={grade} className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs">
                    <span className="text-[#b59a72]">{grade}</span> × {count}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education