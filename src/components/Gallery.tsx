import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gallery } from '../data'
import { ArrowLeft, ArrowRight, Close } from './icons'
import Tilt from './Tilt'
import { Reveal, Section } from './ui'

export default function Gallery() {
  const [idx, setIdx] = useState<number | null>(null)
  const close = useCallback(() => setIdx(null), [])
  const step = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), [])

  useEffect(() => {
    if (idx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [idx, close, step])

  return (
    <Section id="photography" eyebrow="Beyond the keyboard" title="Photography" className="bg-slate-50 dark:bg-slate-900/40">
      <Reveal>
        <p className="-mt-4 mb-10 max-w-2xl text-slate-600 dark:text-slate-400">
          Birds and nature I’ve photographed. As a core member of the Photography &amp; Movie Making Club, I lead photowalks and editing sessions on campus.
        </p>
      </Reveal>

      <div className="columns-2 gap-3 sm:gap-4 lg:columns-3">
        {gallery.map((g, i) => (
          <Reveal key={g.src} delay={(i % 3) * 0.06} className="mb-3 break-inside-avoid sm:mb-4">
            <Tilt max={6} className="rounded-2xl">
            <button
              onClick={() => setIdx(i)}
              className="group relative block w-full overflow-hidden rounded-2xl focus-visible:outline-3 focus-visible:outline-brand-500"
              aria-label={`View photo: ${g.caption}`}
            >
              <img
                src={`${g.src}-sm.jpg`}
                alt={g.caption}
                loading="lazy"
                style={{ aspectRatio: `${g.w} / ${g.h}` }}
                className="w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 translate-y-full bg-slate-900/75 px-4 py-3 text-left backdrop-blur-sm transition duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                <span className="block text-sm font-semibold text-white">{g.caption}</span>
                <span className="block text-xs text-white/70">Photographed by Kavya · click to expand</span>
              </span>
            </button>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {idx !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={gallery[idx].caption}
          >
            <motion.figure
              key={idx}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative flex max-h-full w-full max-w-5xl flex-col rounded-3xl bg-slate-900 p-4 shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between gap-4 sm:mb-6">
                <p className="font-semibold text-white">
                  {gallery[idx].caption} <span className="font-normal text-white/50">· {idx + 1} / {gallery.length}</span>
                </p>
                <button aria-label="Close" onClick={close} className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white hover:bg-white/10">
                  <Close className="h-6 w-6" />
                </button>
              </div>
              <div className="flex items-center gap-2 sm:gap-6">
                {[-1, 1].map((d) => {
                  const Icon = d < 0 ? ArrowLeft : ArrowRight
                  return (
                    <button
                      key={d}
                      aria-label={d < 0 ? 'Previous photo' : 'Next photo'}
                      onClick={() => step(d)}
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-white hover:bg-white/10 ${d > 0 ? 'order-last' : ''}`}
                    >
                      <Icon className="h-6 w-6" />
                    </button>
                  )
                })}
                <img src={`${gallery[idx].src}.jpg`} alt={gallery[idx].caption} className="mx-auto max-h-[70vh] min-w-0 flex-1 rounded-2xl object-contain" />
              </div>
              <figcaption className="mt-4 text-sm text-white/70 sm:mt-6">Use ← → to browse, Esc to close.</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
