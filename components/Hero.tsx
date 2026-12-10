'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/* Linhas de requadro de mangá, quase invisíveis, ecoando o estilo dos trabalhos. */
function MangaGrid() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.05 }}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden
    >
      {[15, 30, 45, 55, 70, 85].map((x) => (
        <line key={`v${x}`} x1={`${x}%`} y1="0" x2={`${x}%`} y2="100%" stroke="#e8e0d0" strokeWidth="1" />
      ))}
      {[20, 40, 60, 80].map((y) => (
        <line key={`h${y}`} x1="0" y1={`${y}%`} x2="100%" y2={`${y}%`} stroke="#e8e0d0" strokeWidth="1" />
      ))}
      <line x1="0" y1="100%" x2="40%" y2="0" stroke="#c41e1e" strokeWidth="0.5" />
      <line x1="100%" y1="0" x2="60%" y2="100%" stroke="#c41e1e" strokeWidth="0.5" />
    </svg>
  )
}

const EASE = [0.16, 1, 0.3, 1] as const

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  /* 0 = topo da seção no topo da tela; 1 = fim da seção no topo da tela.
     O fundo desce enquanto a página sobe, criando o parallax. */
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section
      ref={heroRef}
      className="relative w-full h-svh min-h-[600px] flex items-center justify-center"
      style={{ overflow: 'clip' }}
    >
      {/* Fundo com parallax */}
      <motion.div
        aria-hidden
        style={{
          y: bgY,
          position: 'absolute',
          inset: '-20%',
          backgroundImage: `url(${process.env.__NEXT_ROUTER_BASEPATH ?? ''}/images/profile/image1.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.42) contrast(1.2)',
        }}
      />

      <MangaGrid />

      {/* Vinheta: escurece o centro só o bastante para o nome respirar */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 50% 50%, rgba(8,8,8,0.55) 0%, rgba(8,8,8,0.15) 70%, rgba(8,8,8,0.6) 100%)',
        }}
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#080808] to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#080808] to-transparent" />

      {/* Traços vermelhos */}
      <motion.div
        aria-hidden
        initial={{ scaleX: 0, originX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, delay: 1.2, ease: EASE }}
        className="absolute top-[22%] left-0 w-1/3 h-px bg-gradient-to-r from-[#c41e1e] to-transparent opacity-70"
      />
      <motion.div
        aria-hidden
        initial={{ scaleX: 0, originX: 1 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, delay: 1.35, ease: EASE }}
        className="absolute bottom-[22%] right-0 w-1/3 h-px bg-gradient-to-l from-[#c41e1e] to-transparent opacity-70"
      />

      {/* Conteúdo */}
      <div className="relative z-10 text-center px-6 flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          className="font-display leading-none tracking-tight text-[#e8e0d0]"
          style={{
            fontSize: 'clamp(4rem, 18vw, 14rem)',
            textShadow: '0 0 120px rgba(196,30,30,0.3), 0 2px 40px rgba(0,0,0,0.9)',
          }}
        >
          nefi<span className="text-[#c41e1e]">.</span>ink
        </motion.h1>

        <motion.div
          aria-hidden
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
          className="w-20 h-px bg-[#c41e1e] mt-6 md:mt-8"
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="mt-6 flex flex-col items-center gap-1.5"
          style={{ textShadow: '0 2px 24px rgba(0,0,0,0.9)' }}
        >
          <p className="font-serif italic text-[1.625rem] md:text-[2rem] leading-tight text-[#e8e0d0]/90">
            Ramon Néfi
          </p>
          <p className="font-serif font-semibold text-base md:text-lg tracking-[0.12em] text-[#958a78]">
            Blackwork <span className="text-[#c41e1e]">&amp;</span> Sketch
          </p>
        </motion.div>
      </div>

      {/* Atalho para os trabalhos */}
      <motion.a
        href="#portfolio"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="group absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 font-serif font-semibold text-base tracking-[0.03em] text-[#958a78] hover:text-[#e8e0d0] transition-colors"
      >
        Ver trabalhos
        <span aria-hidden className="relative w-px h-12 overflow-hidden bg-[#e8e0d0]/10">
          <motion.span
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-transparent via-[#c41e1e] to-transparent"
          />
        </span>
      </motion.a>
    </section>
  )
}
