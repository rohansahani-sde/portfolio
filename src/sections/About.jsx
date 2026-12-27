import React, { useEffect, useRef, useState } from 'react'
import rohan from '/Rohan_2027.jpeg'

const focusAreas = [
  'Full-Stack MERN & APIs',
  'LangChain & RAG Agents',
  'Java, Python & DSA',
  'System Design & Cloud',
]

const headingParts = [
  { text: 'About ', className: 'italic' },
  { text: 'Me', className: 'italic' },
]
const headingLength = headingParts.reduce((sum, part) => sum + part.text.length, 0)

const clamp = (value) => Math.min(1, Math.max(0, value))

// 0 → 1 as the element moves up the screen, and back to 0 when scrolling up
const useScrollProgress = (ref) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1)
      return
    }

    const update = () => {
      const { top } = ref.current.getBoundingClientRect()
      const start = window.innerHeight * 0.9
      const end = window.innerHeight * 0.3
      setProgress(clamp((start - top) / (start - end)))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ref])

  return progress
}

const About = () => {
  const textRef = useRef(null)
  const progress = useScrollProgress(textRef)

  // heading types first, then each paragraph fades in
  const typed = Math.round(clamp(progress / 0.45) * headingLength)
  const reveal = (from, to) => {
    const amount = clamp((progress - from) / (to - from))
    return { opacity: amount, transform: `translateY(${(1 - amount) * 12}px)` }
  }

  let index = 0

  return (
    <section
      id="about"
      className="bg-[#1b1f2e] px-6 py-12 text-[#f1eadf]/85 md:px-16 lg:py-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* Left: Editorial copy */}
        <div ref={textRef} className="space-y-6">
          <div className="flex items-center gap-4">
            <h2
              aria-label="About Me"
              className="shrink-0 font-['Instrument_Serif','Lora',Georgia,serif] text-3xl font-normal text-[#f5efe6] md:text-4xl"
            >
              <span className="mr-2 font-mono text-base text-[#b59a72] md:text-lg">01.</span>
              <span aria-hidden="true">
                {headingParts.map((part) => (
                  <span key={part.text} className={part.className}>
                    {part.text.split('').map((char) => {
                      const i = index++
                      const cursor = i === typed - 1 && typed < headingLength
                      return (
                        <span key={i} className="relative">
                          <span className={i < typed ? 'opacity-100' : 'opacity-0'}>{char}</span>
                          {cursor && (
                            <span className="absolute -right-px top-[10%] h-[80%] w-px bg-[#f5efe6]" />
                          )}
                        </span>
                      )
                    })}
                  </span>
                ))}
              </span>
            </h2>
            <div className="h-px flex-1 bg-[#f5efe6]/15" />
          </div>

          <div className="space-y-4 font-['Inter','Inter_Fallback',sans-serif] text-[15px] leading-relaxed text-[#f5efe6]/85">
            <p style={reveal(0.4, 0.7)}>
              I&apos;m Rohan Sahani, a B.Tech Computer Science student at Parul University
              (Class of 2027) building full-stack web applications and applied AI tools. My work
              centers on the MERN stack, Java, Python, and clean backend APIs—turning ideas into
              reliable products with real workflows.
            </p>
            <p style={reveal(0.65, 1)}>
              Outside of shipping apps like LeetPush and AI-assisted study tools, I spend time
              sharpening fundamentals through competitive programming (700+ LeetCode problems) and
              architecting LLM/RAG systems with LangChain and LangGraph.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-x-8 gap-y-3 pt-2 font-mono text-xs tracking-wide text-[#f5efe6]/80 sm:grid-cols-2">
            {focusAreas.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="text-[#b59a72]">
                  ▹
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Framed portrait (exact block kept) */}
        <div style={reveal(0.45, 0.7)} className="mt-10 flex justify-center lg:mt-0 lg:justify-end duration-300">
          <div className="group relative h-[440px] w-[320px]">
            {/* Warm sand/gold backing that shifts inward and turns into a border on hover */}
            <div className="absolute left-0 top-0 z-0 h-[420px] w-[300px] border-0 border-[#b59a72] bg-[#b59a72] transition-all duration-300 group-hover:left-[20px] group-hover:top-[20px] group-hover:border-2" />

            {/* Offset frame that aligns on hover */}
            <div className="absolute left-[20px] top-[20px] z-0 h-[420px] w-[300px] border-2 border-[#b59a72]/70 transition-all duration-300 group-hover:left-0 group-hover:top-0" />

            {/* Main Image stays on top */}
            <div  className="relative left-[10px] top-[10px] z-10">
              <img
                src={rohan}
                loading="lazy"
                alt="Rohan Sahani"
                className="h-[420px] w-[300px] object-cover shadow-2xl grayscale transition duration-300 hover:grayscale-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About