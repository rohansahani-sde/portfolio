import React, { useEffect, useRef, useState } from 'react'

const certificates = [
  { title: 'Smart Coder, Diamond (DSA)', issuer: 'Smart Interviews · 2025', detail: 'Top 2% globally', portrait: true, image: '/certificates/smart-coder.png' },
  { title: 'Internet of Things', issuer: 'NPTEL, IIT Kharagpur · 2026', detail: 'Elite + Silver · 76%', image: '/certificates/nptel-iot.jpg' },
  { title: 'Computer Networks & IP', issuer: 'NPTEL, IIT Kharagpur', detail: 'Certified', image: '/certificates/nptel-cn.jpg' },
  { title: 'Cloud Foundations', issuer: 'AWS Academy Graduate', detail: '20 hours', image: '/certificates/aws-cloud1.png' },
  { title: '3rd Place, Maths Quiz', issuer: 'Inter-College, Engineer’s Day', detail: 'Competition', image: '/certificates/maths-quiz.jpg' },
]

const levels = [
  { name: 'Easy', key: 'easy', color: 'bg-[#7fb8a4]' },
  { name: 'Medium', key: 'medium', color: 'bg-[#b59a72]' },
  { name: 'Hard', key: 'hard', color: 'bg-[#c9736b]' },
]

const card = 'rounded-2xl border border-white/10 bg-[#232839] p-5'
const serif = "font-['Lora',Georgia,serif]"

// Certificates shuffle like a deck, and open larger inside this page
const CertificateDeck = () => {
  const [active, setActive] = useState(0)
  const [missing, setMissing] = useState({})
  const dialog = useRef(null)
  const total = certificates.length
  const current = certificates[active]

  const picture = ({ title, detail, image }) =>
    missing[image] ? (
      <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center text-neutral-800">
        <p className={`${serif} text-xl`}>{title}</p>
        <p className="text-xs">{detail}</p>
        <p className="text-[10px] text-neutral-500">Add public{image}</p>
      </div>
    ) : (
      <img
        src={image}
        alt={`${title} certificate`}
        onError={() => setMissing((m) => ({ ...m, [image]: true }))}
        className="h-full w-full object-contain"
      />
    )

  return (
    <div className={`${card} flex flex-col justify-center gap-4`}>
      <div
        className={`relative mx-auto transition-all duration-500 motion-reduce:transition-none ${
          current.portrait ? 'aspect-[5/7] w-[54%]' : 'aspect-[4/3] w-[88%]'
        }`}
      >
        {certificates.map((cert, i) => {
          const pos = (i - active + total) % total // 0 = top of the deck
          return (
            <button
              key={cert.title}
              onClick={() => dialog.current.showModal()}
              inert={pos !== 0}
              aria-label={`Enlarge ${cert.title}`}
              style={{
                transform: `translate(${pos * 7}px, ${pos * -5}px) rotate(${pos * 2}deg)`,
                zIndex: total - pos,
                opacity: pos > 2 ? 0 : 1,
              }}
              className="absolute inset-0 cursor-zoom-in overflow-hidden rounded-lg border-4 border-[#b59a72] bg-[#f5efe6] shadow-xl transition-all duration-500 motion-reduce:transition-none"
            >
              {picture(cert)}
            </button>
          )
        })}
      </div>

      <div aria-live="polite" className="text-center">
        <p className="text-base text-[#b59a72]">{current.title}</p>
        <p className="text-xs text-white/50">{current.issuer} · {current.detail}</p>
      </div>

      <div className="flex justify-center gap-2">
        <button
          onClick={() => setActive((a) => (a - 1 + total) % total)}
          aria-label="Previous certificate"
          className="h-9 w-9 cursor-pointer text-xl text-white/60 transition hover:text-[#b59a72]"
        >
          ‹
        </button>
        {certificates.map((cert, i) => (
          <button
            key={cert.title}
            onClick={() => setActive(i)}
            aria-label={cert.title}
            aria-pressed={i === active}
            className={`h-9 w-9 cursor-pointer rounded-full border font-mono text-xs transition ${
              i === active
                ? 'border-[#b59a72] bg-[#b59a72] text-[#1b1f2e]'
                : 'border-white/20 text-white/60 hover:border-[#b59a72]'
            }`}
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={() => setActive((a) => (a + 1 + total) % total)}
          aria-label="Next certificate"
          className="h-9 w-9 cursor-pointer text-xl text-white/60 transition hover:text-[#b59a72]"
        >
          ›
        </button>
      </div>

      <dialog
        ref={dialog}
        onClick={() => dialog.current.close()}
        aria-label={current.title}
        className="m-auto h-[85vh] w-[min(92vw,1000px)] cursor-zoom-out rounded-xl bg-[#f5efe6] p-3 backdrop:bg-black/85"
      >
        {picture(current)}
      </dialog>
    </div>
  )
}

const Achievements = () => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [rating, setRating] = useState(0)
  const [stats, setStats] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    fetch('/api/leetcode')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setStats)
      .catch(() => setFailed(true))
  }, [])

  const target = stats?.rating ?? 0

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  // count the rating up each time the section appears
  useEffect(() => {
    if (!visible || !target) {
      setRating(0)
      return
    }
    let frame
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1400))
      setRating(Math.round(target * (1 - (1 - t) ** 3)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [visible, target])

  return (
    <section
      id="achievements"
      ref={ref}
      className="flex flex-col bg-[#1b1f2e] px-6 pb-6 pt-24 text-[#f1eadf] md:px-16 lg:h-svh lg:min-h-[580px]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col lg:min-h-0">
        <div className="flex items-center gap-4">
          <h2 className="shrink-0 font-['Instrument_Serif','Lora',Georgia,serif] text-3xl">
            <span className="mr-2 font-mono text-base text-[#b59a72]">05.</span>
            Achieve<em className="italic">ments</em>
          </h2>
          <div className="h-px flex-1 bg-[#f5efe6]/15" />
        </div>

        <div className="mt-4 grid flex-1 gap-4 lg:min-h-0 lg:grid-cols-[1fr_1fr_1.35fr]">
          {/* Rating ring */}
          <div
            className={`${card} flex flex-col items-center justify-center text-center`}
          >
            <div className="relative aspect-square w-full max-w-[240px]">
              <svg viewBox="0 0 120 120" className="-rotate-90" aria-hidden="true">
                <circle cx="60" cy="60" r="52" fill="none" strokeWidth="6" className="stroke-white/10" />
                <circle
                  cx="60" cy="60" r="52" fill="none" strokeWidth="6" strokeLinecap="round"
                  pathLength="100" strokeDasharray="100" strokeDashoffset={visible && stats ? stats.top : 100}
                  className="stroke-[#b59a72] transition-all duration-[1400ms] ease-out motion-reduce:transition-none"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className={`${serif} text-5xl tabular-nums`}>{stats ? rating : '—'}</p>
                <p className="text-xs uppercase tracking-widest text-white/50">{stats?.badge}</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-white/60">{stats
                ? `LeetCode contest rating · Top ${stats.top}% · ${stats.contests} contests`
                : failed
                  ? 'Live stats unavailable. Please check back later.'
                  : 'Loading live stats…'}</p>
          </div>

          {/* Problems and streak */}
          <div className="flex flex-col gap-4">
            <div className={`${card} flex items-center gap-4`}>
              <p className={`${serif} text-5xl text-[#b59a72]`}>{stats?.solved ?? '—'}</p>
              <p className="text-sm text-white/60">problems solved on LeetCode</p>
            </div>
            <div className={`${card} flex flex-1 flex-col justify-center gap-5`}>
              <p className="text-sm text-white/60">Solved by difficulty</p>
              {levels.map(({ name, key, color }) => {
                const count = stats?.[key]
                const share = stats && count ? (count / stats.solved) * 100 : 0
                return (
                  <div key={key}>
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm text-white/70">{name}</span>
                      <span className={`${serif} text-2xl`}>{count ?? '—'}</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        style={{ width: visible ? `${share}%` : '0%' }}
                        className={`h-full rounded-full transition-all duration-1000 ease-out motion-reduce:transition-none ${color}`}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <CertificateDeck />
        </div>
      </div>
    </section>
  )
}

export default Achievements