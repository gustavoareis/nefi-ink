import { INSTAGRAM_URL, WHATSAPP_URL } from '@/lib/contact'

export default function Footer() {
  const year = new Date().getFullYear()
  const link = 'font-serif font-semibold text-base text-[#958a78] hover:text-[#e8e0d0] transition-colors'

  return (
    <footer className="relative py-10 px-6 border-t border-[#1f1d1b]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        <div className="text-center md:text-left">
          <span className="font-display text-xl text-[#e8e0d0] tracking-wider">
            nefi<span className="text-[#c41e1e]">.</span>ink
          </span>
          <p className="font-serif italic text-base text-[#958a78] mt-1">
            Blackwork &amp; Sketch
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={link}>
            Instagram
          </a>
          <span aria-hidden className="w-px h-4 bg-[#4a4540]" />
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={link}>
            WhatsApp
          </a>
        </div>

        <div className="text-center md:text-right font-serif text-base text-[#958a78]">
          <p>© {year} Ramon Néfi</p>
          <p className="mt-1">
            Desenvolvido por{' '}
            <a
              href="https://portifoliogustavo-six.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#e8e0d0]/80 underline decoration-[#c41e1e] underline-offset-4 hover:text-[#e8e0d0] transition-colors"
            >
              Gustavo Almeida
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
