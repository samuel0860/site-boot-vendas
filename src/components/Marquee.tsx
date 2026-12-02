const ITENS = ['Shopee', 'Mercado Livre', 'Amazon', 'TikTok Shop', 'Telegram', 'WhatsApp']

export function Marquee() {
  const linha = [...ITENS, ...ITENS, ...ITENS, ...ITENS]
  return (
    <section aria-label="Funciona com" className="overflow-hidden bg-white pb-6 pt-4">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="mb-5 text-center font-titulo text-sm font-bold uppercase tracking-[.25em] text-azul">Funciona com</h2>
      </div>
      <div className="marquee relative -ml-[3%] w-[106%] -rotate-1 overflow-hidden bg-azul py-4 shadow-lg">
        <div className="marquee-trilho gap-4 px-2">
          {linha.map((n, i) => (
            <span key={i} aria-hidden={i >= ITENS.length ? 'true' : undefined} className="flex shrink-0 items-center gap-4 font-titulo text-2xl font-extrabold uppercase text-white sm:text-4xl">
              {n} <span className="gira-lento text-limao" aria-hidden="true">✺</span>
            </span>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-5 max-w-2xl px-5 text-center text-xs text-azul-escuro/60">
        Marcas pertencem aos seus donos. O Achadinho Pro não é afiliado nem endossado por elas.
      </p>
    </section>
  )
}
