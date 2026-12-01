import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { projects } from '../data'
import { External } from './icons'
import { Reveal } from './ui'

const live = projects.filter((p) => p.image && p.demo)

const host = (url: string) => new URL(url).host

/** Live projects shown as browser windows lying on a tilted 3D plane that rises toward the viewer as you scroll. */
export default function Showcase() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], reduce ? [32, 32] : [62, 26])
  const rotateZ = useTransform(scrollYProgress, [0, 1], reduce ? [-18, -18] : [-40, -16])
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.86, 1])

  // position of each window on the plane: [left %, top %, base height px]
  const spots: [number, number, number][] = [
    [0, 0, 30],
    [40, 34, 90],
  ]

  return (
    <section aria-labelledby="showcase-title" className="relative overflow-hidden pt-6 pb-4 sm:pb-8">
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700 dark:text-brand-300">Shipped &amp; live</p>
          <h2 id="showcase-title" className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Projects you can open right now
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-600 dark:text-slate-400"><span className="hidden sm:inline">Hover a window to lift it, click</span><span className="sm:hidden">Tap a window</span> to open the live site.</p>
        </Reveal>
      </div>

      <div ref={ref} className="mx-auto -mb-6 grid h-[280px] max-w-6xl place-items-center px-5 sm:-mt-10 sm:mb-0 sm:h-[560px]" style={{ perspective: '1800px' }}>
        <motion.div
          style={{ rotateX, rotateZ, scale, transformStyle: 'preserve-3d' }}
          className="relative aspect-[16/10] w-[78%] max-w-3xl"
        >
          {/* the floor the windows sit on */}
          <div
            aria-hidden
            className="absolute -inset-[12%] rounded-[2.5rem] bg-[radial-gradient(circle_at_1px_1px,rgb(31_74_142/0.22)_1.2px,transparent_0)] [background-size:22px_22px] dark:bg-[radial-gradient(circle_at_1px_1px,rgb(148_163_184/0.18)_1.2px,transparent_0)]"
            style={{ maskImage: 'radial-gradient(closest-side, black 55%, transparent)', WebkitMaskImage: 'radial-gradient(closest-side, black 55%, transparent)' }}
          />

          {live.map((p, i) => {
            const [left, top, z] = spots[i % spots.length]
            return (
              <motion.div
                key={p.title}
                className="absolute w-[60%]"
                style={{ left: `${left}%`, top: `${top}%`, transformStyle: 'preserve-3d' }}
                initial={{ z }}
                animate={reduce ? { z } : { z: [z, z + 16, z] }}
                transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
              >
                <motion.a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${p.title} live site`}
                  whileHover={reduce ? undefined : { z: 70 }}
                  whileFocus={reduce ? undefined : { z: 70 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="group block rounded-xl bg-white shadow-[0_40px_60px_-20px_rgb(15_23_42/0.45)] ring-1 ring-slate-200 outline-none focus-visible:ring-4 focus-visible:ring-brand-500 dark:bg-slate-800 dark:shadow-[0_40px_60px_-20px_rgb(0_0_0/0.8)] dark:ring-slate-700"
                >
                  <span className="flex items-center gap-1.5 border-b border-slate-200 px-3 py-2 dark:border-slate-700">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="ml-2 hidden truncate rounded bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500 sm:block dark:bg-slate-900 dark:text-slate-400">
                      {host(p.demo!)}
                    </span>
                  </span>
                  <img src={p.image} alt={`${p.title} live site`} loading="lazy" className="block aspect-[16/10] w-full rounded-b-xl object-cover object-top" />
                  <span
                    className="absolute -top-4 left-4 inline-flex items-center gap-1 rounded-full bg-brand-700 px-2 py-1 text-[10px] sm:gap-1.5 sm:px-3 sm:py-1.5 font-semibold whitespace-nowrap text-white shadow-lg transition group-hover:bg-brand-800 sm:text-sm dark:bg-brand-400 dark:text-slate-950"
                    style={{ transform: 'translateZ(40px)' }}
                  >
                    {p.title.length > 20 ? p.subtitle.split(' —')[0] : p.title} <External className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </span>
                </motion.a>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
