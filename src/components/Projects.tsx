import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects, type Category, type Project } from '../data'
import { CoverIcons, External, GitHub } from './icons'
import Tilt from './Tilt'
import { btnPrimary, btnSecondary, Section, Tag } from './ui'

const FILTERS: ('All' | Category)[] = ['All', 'Cloud & Backend', 'AI', 'Quant Finance', 'Frontend', 'Mobile']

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

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const shown = projects.filter((p) => filter === 'All' || p.categories.includes(filter))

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

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.article
              layout
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="h-full"
            >
              <Tilt max={5} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-[border-color,box-shadow,translate] hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-700/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-600">
              <a href={p.demo ?? p.github} target="_blank" rel="noreferrer" className="block aspect-[16/9] overflow-hidden" aria-label={`Open ${p.title}`}>
                <Cover p={p} />
              </a>
              <div className="flex flex-1 flex-col p-6">
                {p.metric && (
                  <span className="mb-3 self-start rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100 dark:bg-brand-900/50 dark:text-brand-200 dark:ring-brand-800">
                    {p.metric}
                  </span>
                )}
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-1.5 text-sm font-semibold text-brand-700 dark:text-brand-300">{p.subtitle}</p>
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
                <div className="mt-auto flex gap-3 pt-7">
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
              </Tilt>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  )
}
