'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: '8+',   label: 'anos de experiência' },
  { value: '500+', label: 'projetos tatuados'   },
]

const EASE = [0.16, 1, 0.3, 1] as const

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="relative py-24 md:py-36 px-6 md:px-12 overflow-hidden scroll-mt-16">

      {/* Textura de hachura cruzada */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #c41e1e 0, #c41e1e 1px, transparent 0, transparent 50%), repeating-linear-gradient(-45deg, #c41e1e 0, #c41e1e 1px, transparent 0, transparent 50%)',
          backgroundSize: '28px 28px',
        }}
      />

      <div ref={ref} className="relative max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-20 items-center">

          {/* Foto */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: EASE }}
            className="relative"
          >
            {[
              '-top-2 -left-2 border-t-2 border-l-2',
              '-top-2 -right-2 border-t-2 border-r-2',
              '-bottom-2 -left-2 border-b-2 border-l-2',
              '-bottom-2 -right-2 border-b-2 border-r-2',
            ].map((cls) => (
              <div
                key={cls}
                aria-hidden
                className={`absolute w-7 h-7 border-[#c41e1e] pointer-events-none z-10 ${cls}`}
              />
            ))}

            <div className="relative overflow-hidden" style={{ aspectRatio: '3 / 2' }}>
              <Image
                src={`${process.env.__NEXT_ROUTER_BASEPATH ?? ''}/images/profile/image2.jpeg`}
                alt="Ramon Néfi desenhando um projeto de tatuagem em um tablet"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-[70%_50%]"
                style={{ filter: 'contrast(1.1) brightness(0.9)' }}
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#080808]/50 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.15, ease: EASE }}
          >
            <h2
              className="font-display text-[#e8e0d0] leading-[1.1] mb-8 [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.25rem)' }}
            >
              Arte que vive na pele
            </h2>

            <div className="space-y-5 font-serif text-[1.1875rem] text-[#958a78] leading-[1.65] max-w-[34em]">
              <p>
                Ramon Néfi é tatuador especializado em{' '}
                <span className="text-[#e8e0d0] italic">blackwork e sketch</span>.
                Com traço preciso e sensibilidade para contar histórias, ele faz de cada peça
                uma obra única, feita para durar a vida inteira.
              </p>
              <p>
                O trabalho dele transita entre o delicado e o intenso: junta a energia crua do
                sketch com a força do blackwork, sempre com uma identidade inconfundível.
              </p>
              <p>
                Do conceito ao último traço, cada projeto nasce de uma conversa honesta com
                você, para que a arte mostre quem você é.
              </p>
            </div>

            <dl className="flex gap-14 mt-12 pt-8 border-t border-[#1f1d1b]">
              {stats.map(({ value, label }) => (
                <div key={value} className="flex flex-col-reverse">
                  <dt className="font-serif text-base text-[#958a78] mt-1">{label}</dt>
                  <dd className="font-display text-4xl text-[#c41e1e] leading-none">{value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
