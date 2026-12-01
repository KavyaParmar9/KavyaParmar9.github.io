import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { projects, type Category, type Project } from '../data'
import { CoverIcons, External, GitHub } from './icons'
import { btnPrimary, btnSecondary, Section, Tag } from './ui'

const FILTERS: ('All' | Category)[] = ['All', 'Cloud & Backend', 'AI', 'Quant Finance', 'Frontend', 'Mobile']

function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setMatch(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [query])
  return match
}

function Cover({ p }: { p: Project }) {
  if (p.image) {
    return <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
  }
  const Icon = CoverIcons[p.cover.icon]
  return (
    <div className="relative grid h-full w-full place-items-center" style={{ background: `linear-gradient(135deg, ${p.cover.from}, ${p.cover.to})` }}>
      <span className="grid h-24 w-24 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/30 backdrop-blur-sm transition duration-500 group-hover:scale-110">
        <Icon className="h-10 w-10 text-white" />
      </span>
    </div>
  )
}

/**
 * One card in the stack. On wide screens every card sticks a little below the previous one;
 * as later cards slide over it, it shrinks, tips back in 3D and dims.
 */
function StackCard({ p, i, n, progress, stack }: { p: Project; i: number; n: number; progress: MotionValue<number>; stack: boolean }) {
  const under = n - 1 - i // how many cards will end up on top of this one
  const start = i / n
  const scale = useTransform(progress, [start, 1], [1, 1 - under * 0.045])
  const rotateX = useTransform(progress, [start, 1], [0, under * 3])
  const shade = useTransform(progress, [start, 1], [0, Math.min(under * 0.12, 0.45)])

  return (
    <div className="md:sticky" style={stack ? { top: `calc(6.5rem + ${i * 1.25}rem)` } : undefined}>
      <motion.article
        style={stack ? { scale, rotateX, transformPerspective: 1400, transformOrigin: '50% 0%' } : undefined}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_-12px_40px_-18px_rgb(0_0_0/0.25)] md:min-h-[25rem] md:flex-row dark:border-slate-800 dark:bg-slate-900"
      >
        <a href={p.demo ?? p.github} target="_blank" rel="noreferrer" className="block aspect-[16/9] shrink-0 overflow-hidden md:aspect-auto md:w-[44%]" aria-label={`Open ${p.title}`}>
          <Cover p={p} />
        </a>
        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-semibold text-brand-700 dark:text-brand-300">{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
            {p.metric && (
              <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100 dark:bg-brand-900/50 dark:text-brand-200 dark:ring-brand-800">
                {p.metric}
              </span>
            )}
          </div>
          <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">{p.title}</h3>
          <p className="mt-1 text-sm font-semibold text-brand-700 dark:text-brand-300">{p.subtitle}</p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {p.points.map((pt) => (
              <li key={pt} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                {pt}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {p.tech.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <div className="mt-auto flex gap-3 pt-6">
            <a href={p.github} target="_blank" rel="noreferrer" className={btnSecondary}>
              Code <GitHub className="h-4 w-4" />
            </a>
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noreferrer" className={btnPrimary}>
                Live demo <External className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
        {stack && <motion.span aria-hidden style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-slate-950" />}
      </motion.article>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const shown = projects.filter((p) => filter === 'All' || p.categories.includes(filter))
  const wide = useMedia('(min-width: 768px)')
  const reduce = useReducedMotion()
  const stack = wide && !reduce && shown.length > 1

  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 104px', 'end end'] })

  return (
    <Section id="projects" eyebrow="Selected work" title="Projects" className="bg-slate-50 dark:bg-slate-900/40">
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              filter === f
                ? 'bg-brand-700 text-white shadow dark:bg-brand-400 dark:text-slate-950'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-slate-900 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700 dark:hover:text-white'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div ref={ref} key={filter} className="space-y-6 md:space-y-10">
        {shown.map((p, i) => (
          <StackCard key={p.title} p={p} i={i} n={shown.length} progress={scrollYProgress} stack={stack} />
        ))}
      </div>
    </Section>
  )
}
