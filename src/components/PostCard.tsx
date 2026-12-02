import { Flame, Link2, Tag, TriangleAlert, type LucideIcon } from 'lucide-react'

export interface Oferta {
  loja: string
  produto: string
  descricao: string
  de: string
  por: string
  pix: string
  parcela: string
  off: string
  link: string
  Icone: LucideIcon
}

/** Cartão de post de oferta (exemplo ilustrativo; valores fictícios). */
export function PostCard({ oferta, className = '' }: { oferta: Oferta; className?: string }) {
  const { Icone } = oferta
  return (
    <article className={`rounded-3xl bg-white p-4 text-azul-escuro shadow-[0_30px_60px_-20px_rgba(0,11,51,.6)] ${className}`} aria-label={`Exemplo de post: ${oferta.produto}`}>
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-full bg-limao px-4 py-1.5 font-titulo text-sm font-bold text-azul-noite">{oferta.loja}</span>
        <span className="text-xs font-semibold text-azul/70">Exemplo</span>
      </div>
      <div className="mb-3 grid h-28 place-items-center rounded-2xl bg-azul-suave">
        <Icone size={56} strokeWidth={1.5} className="text-azul" aria-hidden="true" />
      </div>
      <h3 className="font-titulo text-base font-bold leading-snug">{oferta.produto}</h3>
      <p className="mt-1 text-sm leading-snug text-azul-escuro/70">{oferta.descricao}</p>
      <p className="mt-2 text-xs text-azul-escuro/50 line-through">{oferta.de}</p>
      <p className="flex items-center gap-1.5 font-titulo text-2xl font-extrabold">
        <Flame size={20} className="text-rosa" aria-hidden="true" /> {oferta.por}
      </p>
      <p className="text-sm font-bold text-[#00613a]">{oferta.pix} no Pix</p>
      <p className="text-xs text-azul-escuro/60">ou {oferta.parcela}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span className="inline-flex items-center gap-1 rounded-lg bg-limao px-2 py-1 text-azul-noite"><Tag size={12} aria-hidden="true" /> {oferta.off} OFF</span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-azul-claro px-2 py-1 text-azul"><Link2 size={12} aria-hidden="true" /> {oferta.link}</span>
      </div>
      <p className="mt-3 flex items-center gap-1.5 border-t border-azul-claro pt-2 text-[11px] text-azul-escuro/55">
        <TriangleAlert size={12} aria-hidden="true" /> Preço e estoque sujeitos à alteração.
      </p>
    </article>
  )
}
