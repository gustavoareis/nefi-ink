'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const BASE = process.env.__NEXT_ROUTER_BASEPATH ?? ''
const TATTOOS = [
  `${BASE}/images/tattoos/12.jpg`, `${BASE}/images/tattoos/13.jpg`, `${BASE}/images/tattoos/14.jpg`,
  `${BASE}/images/tattoos/15.jpg`, `${BASE}/images/tattoos/16.jpg`, `${BASE}/images/tattoos/17.jpg`,
  `${BASE}/images/tattoos/18.png`, `${BASE}/images/tattoos/19.png`, `${BASE}/images/tattoos/20.png`,
  `${BASE}/images/tattoos/21.jpg`, `${BASE}/images/tattoos/22.jpg`, `${BASE}/images/tattoos/23.jpg`,
  `${BASE}/images/tattoos/24.jpg`, `${BASE}/images/tattoos/25.jpg`, `${BASE}/images/tattoos/26.jpg`,
]

const EASE = [0.16, 1, 0.3, 1] as const

/* ── Card do portfólio ─────────────────────────────────────── */
function TattooCard({
  src,
  index,
  total,
  onClick,
}: {
  src: string
  index: number
  total: number
  onClick: () => void
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-20px' })

  return (
    <motion.button
      ref={ref}
      type="button"
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: EASE }}
      className="masonry-item group relative overflow-hidden cursor-zoom-in"
      onClick={onClick}
      aria-label={`Ampliar tatuagem ${index + 1} de ${total}`}
    >
      <Image
        src={src}
        alt=""
        width={600}
        height={800}
        sizes="(max-width: 1024px) 50vw, 33vw"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        className="grayscale transition-[filter,transform] duration-700 ease-out group-hover:grayscale-0 group-hover:scale-[1.03] group-focus-visible:grayscale-0"
        loading="lazy"
      />

      {/* Traço vermelho no hover */}
      <span
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#c41e1e] scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-500 origin-left"
      />
    </motion.button>
  )
}

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden>
      <path d={direction === 'left' ? 'M15 4 7 12l8 8' : 'm9 4 8 8-8 8'} />
    </svg>
  )
}

/* ── Lightbox ──────────────────────────────────────────────── */
function Lightbox({
  images,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  images: string[]
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    return () => previouslyFocused?.focus()
  }, [])

  useEffect(() => {
    document.body.classList.add('lightbox-open')
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft')  onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('lightbox-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, onPrev, onNext])

  const navBtn =
    'absolute top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-[#958a78] hover:text-[#e8e0d0] transition-colors'

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Portfólio em tela cheia"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080808] cursor-zoom-out"
      onClick={onClose}
    >
      <motion.div
        key={index}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="relative max-w-2xl w-full mx-16 cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        {[
          '-top-2 -left-2 border-t-2 border-l-2',
          '-top-2 -right-2 border-t-2 border-r-2',
          '-bottom-2 -left-2 border-b-2 border-l-2',
          '-bottom-2 -right-2 border-b-2 border-r-2',
        ].map((cls) => (
          <div key={cls} aria-hidden className={`absolute w-5 h-5 border-[#c41e1e] pointer-events-none ${cls}`} />
        ))}

        <Image
          src={images[index]}
          alt={`Tatuagem ${index + 1} de ${images.length}, por Ramon Néfi`}
          width={800}
          height={900}
          style={{ width: '100%', height: 'auto', maxHeight: '80vh', objectFit: 'contain' }}
          priority
        />

        <p className="absolute -bottom-9 left-0 font-serif text-base text-[#958a78]" aria-live="polite">
          {index + 1} de {images.length}
        </p>
      </motion.div>

      <button
        ref={closeRef}
        type="button"
        className="absolute top-5 right-6 px-2 py-1 font-serif font-semibold text-lg text-[#958a78] hover:text-[#e8e0d0] transition-colors cursor-pointer"
        onClick={onClose}
      >
        Fechar
      </button>

      <button
        type="button"
        className={`${navBtn} left-2 md:left-8 cursor-pointer`}
        onClick={(e) => { e.stopPropagation(); onPrev() }}
        aria-label="Tatuagem anterior"
      >
        <Chevron direction="left" />
      </button>
      <button
        type="button"
        className={`${navBtn} right-2 md:right-8 cursor-pointer`}
        onClick={(e) => { e.stopPropagation(); onNext() }}
        aria-label="Próxima tatuagem"
      >
        <Chevron direction="right" />
      </button>
    </motion.div>
  )
}

/* ── Seção ─────────────────────────────────────────────────── */
export default function Portfolio() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(headerRef, { once: true, margin: '-60px' })

  const openLightbox  = useCallback((i: number) => setLightboxIndex(i), [])
  const closeLightbox = useCallback(() => setLightboxIndex(null), [])
  const prevImage = useCallback(() =>
    setLightboxIndex((i) => (i === null ? null : (i - 1 + TATTOOS.length) % TATTOOS.length)), [])
  const nextImage = useCallback(() =>
    setLightboxIndex((i) => (i === null ? null : (i + 1) % TATTOOS.length)), [])

  return (
    <section id="portfolio" className="relative py-24 md:py-36 px-4 sm:px-6 md:px-10 scroll-mt-16">
      <div className="max-w-7xl mx-auto">

        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2
            className="font-display text-[#e8e0d0] leading-tight"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 3.75rem)' }}
          >
            Portfólio
          </h2>
          <motion.div
            aria-hidden
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-14 h-px bg-[#c41e1e] mx-auto mt-5"
          />
          <p className="font-serif italic text-xl text-[#958a78] mt-5">
            Cada traço, uma história permanente
          </p>
        </motion.div>

        <div className="masonry">
          {TATTOOS.map((src, i) => (
            <TattooCard
              key={src}
              src={src}
              index={i}
              total={TATTOOS.length}
              onClick={() => openLightbox(i)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={TATTOOS}
            index={lightboxIndex}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
