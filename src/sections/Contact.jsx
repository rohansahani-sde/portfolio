import React, { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiCheck, FiCopy, FiMail, FiSend } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { SiLeetcode } from 'react-icons/si'
import ScrollType from '../components/ScrollType'

const EMAIL = 'sahanirohan313@gmail.com'

const inquiryModes = [
  { id: 'role', label: '2027 Role / Intern', subject: 'Role / Internship Inquiry', placeholder: 'Share the team, stack, location and interview timeline…' },
  { id: 'project', label: 'Build / Collab', subject: 'Project Collaboration', placeholder: 'Outline the product, architecture and target ship date…' },
  { id: 'sysdesign', label: 'System / AI Chat', subject: 'Architecture & AI Discussion', placeholder: 'RAG pipelines, agents, realtime apps or backend scaling…' },
]

const channels = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, icon: FiMail },
  { label: 'GitHub', value: 'github.com/rohansahani-sde', href: 'https://github.com/rohansahani-sde', icon: FaGithub },
  { label: 'LinkedIn', value: 'linkedin.com/in/rohansahani', href: 'https://linkedin.com/in/rohansahani', icon: FaLinkedinIn },
  { label: 'LeetCode', value: 'leetcode.com/u/sahanirohan313', href: 'https://leetcode.com/u/sahanirohan313/', icon: SiLeetcode },
]

const serif = "font-['Instrument_Serif','Lora',Georgia,serif] font-normal"
const field =
  'w-full rounded-lg border border-[#f5efe6]/12 bg-[#1b1f2e] px-4 py-2.5 text-sm text-[#f5efe6] placeholder-[#f5efe6]/35 outline-none transition-colors focus:border-[#b59a72]'
const labelStyle = 'mb-1 block font-mono text-[11px] uppercase tracking-widest text-[#f5efe6]/60'

const Contact = () => {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [copied, setCopied] = useState(false)
  const [modeId, setModeId] = useState('role')
  const [spot, setSpot] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const mode = inquiryModes.find((m) => m.id === modeId)

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 })
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`${mode.subject} — ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  const trackPointer = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="flex flex-col bg-[#1b1f2e] px-6 pb-6 pt-24 text-[#f1eadf] md:px-16 lg:h-svh lg:min-h-[600px]"
    >
      <div
        className={`mx-auto flex w-full max-w-6xl flex-1 flex-col transition duration-700 motion-reduce:transition-none lg:min-h-0 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="flex items-center gap-4">
          <h2 className={`${serif} shrink-0 text-3xl`}>
            <span className="mr-2 font-mono text-base text-[#b59a72]">06.</span>
            Get in <em>touch</em>
          </h2>
          <div className="h-px flex-1 bg-[#f5efe6]/15" />
        </div>

        <div className="mt-5 grid flex-1 gap-8 lg:min-h-0 lg:grid-cols-2">
          {/* Left: intro and direct channels */}
          <div className="flex flex-col justify-between gap-5">
            <div>
              <p className={`${serif} text-4xl leading-tight xl:text-5xl`}>
                Start a <em>conversation.</em>
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#f5efe6]/70">
                <ScrollType text="Hiring for Software, Full-Stack or AI roles, or want to talk through an engineering problem? My inbox is open." />
              </p>
            </div>

            <ul className="divide-y divide-[#f5efe6]/10 border-y border-[#f5efe6]/10">
              {channels.map(({ label, value, href, icon: Icon }) => (
                <li key={label} className="flex items-center gap-2">
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="group flex min-w-0 flex-1 items-center gap-4 py-3"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#f5efe6]/15 text-[#b59a72] transition duration-300 group-hover:bg-[#b59a72] group-hover:text-[#1b1f2e]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-[#f5efe6]/50">{label}</span>
                      <span className="block truncate text-sm group-hover:text-[#b59a72]">{value}</span>
                    </span>
                    <FiArrowUpRight aria-hidden="true" className="shrink-0 text-[#f5efe6]/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#b59a72] duration-300" />
                  </a>
                  {label === 'Email' && (
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label={copied ? 'Email copied' : 'Copy email address'}
                      title={copied ? 'Copied' : 'Copy email'}
                      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#f5efe6]/15 transition hover:border-[#b59a72]"
                    >
                      {copied ? <FiCheck className="text-[#b59a72]" /> : <FiCopy />}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: note composer */}
          <form
            onSubmit={handleSubmit}
            onPointerMove={trackPointer}
            onPointerLeave={() => setSpot(null)}
            style={{
              backgroundImage: spot
                ? `radial-gradient(380px circle at ${spot.x}px ${spot.y}px, rgba(181,154,114,0.14), transparent 65%)`
                : undefined,
            }}
            className="flex flex-col gap-3 rounded-2xl border border-[#f5efe6]/12 bg-[#232839] p-5 md:p-6"
          >
            <div role="group" aria-label="Inquiry type" className="flex flex-wrap gap-2">
              {inquiryModes.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={m.id === modeId}
                  onClick={() => setModeId(m.id)}
                  className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] transition ${
                    m.id === modeId
                      ? 'border-[#b59a72] bg-[#b59a72] text-[#1b1f2e]'
                      : 'border-[#f5efe6]/15 text-[#f5efe6]/65 hover:border-[#b59a72]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label>
                <span className={labelStyle}>Name</span>
                <input name="name" type="text" required value={form.name} onChange={update} placeholder="Your name" className={field} />
              </label>
              <label>
                <span className={labelStyle}>Email</span>
                <input name="email" type="email" required value={form.email} onChange={update} placeholder="you@company.com" className={field} />
              </label>
            </div>

            <label className="flex min-h-32 flex-1 flex-col">
              <span className={labelStyle}>Message</span>
              <textarea name="message" required value={form.message} onChange={update} placeholder={mode.placeholder} className={`${field} flex-1 resize-none`} />
            </label>

            <button
              type="submit"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#b59a72] px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[#1b1f2e] transition hover:bg-[#c8ae87]"
            >
              Send note <FiSend aria-hidden="true" />
            </button>
            <p className="text-center text-[11px] text-[#f5efe6]/50">Opens your email app with the note filled in.</p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact