import React, { useEffect, useRef, useState } from 'react'
import { FaAws, FaBolt, FaCloud, FaCode, FaDatabase, FaJava, FaKey, FaLock, FaMicrochip, FaNetworkWired, FaPlug, FaRobot, FaSearch, FaSitemap, FaTerminal, FaCubes, FaDesktop } from 'react-icons/fa'
import { SiCplusplus, SiDocker, SiExpress, SiFastapi, SiGit, SiGithub, SiGooglegemini, SiJavascript, SiLangchain, SiMongodb, SiMongoose, SiNodedotjs, SiPostman, SiPython, SiReact, SiTailwindcss, SiVercel } from 'react-icons/si'

const groups = [
  {
    name: 'Languages',
    skills: [['Java', FaJava], ['Python', SiPython], ['JavaScript', SiJavascript], ['SQL', FaDatabase], ['C / C++', SiCplusplus]],
  },
  {
    name: 'Core CS',
    skills: [['OOP', FaCubes], ['DSA', FaSitemap], ['DBMS', FaDatabase], ['Operating Systems', FaDesktop], ['Computer Networks', FaNetworkWired], ['IoT', FaMicrochip]],
  },
  {
    name: 'Web & Backend',
    skills: [['React.js', SiReact], ['Node.js', SiNodedotjs], ['Express.js', SiExpress], ['FastAPI', SiFastapi], ['REST APIs', FaPlug], ['JWT', FaKey], ['OAuth 2.0', FaLock], ['Tailwind CSS', SiTailwindcss]],
  },
  {
    name: 'Databases & Tools',
    skills: [['MongoDB', SiMongodb], ['Mongoose', SiMongoose], ['Git', SiGit], ['GitHub', SiGithub], ['Postman', SiPostman], ['Vercel', SiVercel]],
  },
  {
    name: 'AI & Cloud',
    skills: [['LangChain', SiLangchain], ['LangGraph', FaCode], ['RAG', FaSearch], ['Gemini API', SiGooglegemini], ['Groq API', FaBolt], ['Prompt Engineering', FaTerminal], ['AWS Foundations', FaAws], ['Docker', SiDocker]],
  },
]

const brand = {
  Java: '#f89820', Python: '#4b8bbe', JavaScript: '#f7df1e', 'React.js': '#61dafb', 'Node.js': '#83cd29',
  FastAPI: '#009688', 'Tailwind CSS': '#38bdf8', MongoDB: '#47a248', Git: '#f05032', Postman: '#ff6c37',
  'Gemini API': '#8e75ff', 'AWS Foundations': '#ff9900', Docker: '#2496ed',
}

const Skills = () => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} id="skills" className="flex flex-col justify-center bg-[#1b1f2e] px-6 pb-8 pt-24 text-[#f1eadf] md:px-16 lg:min-h-svh">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex items-center gap-4">
          <h2 className="shrink-0 font-['Instrument_Serif','Lora',Georgia,serif] text-3xl">
            <span className="mr-2 font-mono text-base text-[#b59a72]">03.</span>
            Technical <em>Skills</em>
          </h2>
          <div className="h-px flex-1 bg-[#f5efe6]/15" />
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {groups.map((group, column) => (
            <div key={group.name}>
              <h3 className="border-b border-[#b59a72] pb-3 font-['Lora',Georgia,serif] text-lg">{group.name}</h3>
              <ul className="mt-4 space-y-2">
                {group.skills.map(([name, Icon], row) => (
                  <li
                    key={name}
                    style={{ transitionDelay: visible ? `${column * 100 + row * 60}ms` : '0ms' }}
                    className={`transition duration-500 motion-reduce:transition-none ${visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                  >
                    <span style={{ '--brand': brand[name] ?? '#b59a72' }} className="group flex items-center gap-3 rounded-lg py-1 text-sm text-white/75 transition-all duration-200 hover:translate-x-2 hover:text-white">
                      <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-white/45 transition duration-300 group-hover:rotate-12 group-hover:scale-125 group-hover:text-[var(--brand)]" />
                      {name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills