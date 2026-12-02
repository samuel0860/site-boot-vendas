/** Mensagem de oferta como aparece no Telegram (exemplo ilustrativo; valores e cupom fictícios). */
export function TelegramMsg({ className = '' }: { className?: string }) {
  return (
    <div className={`rounded-3xl bg-white p-3 text-azul-escuro shadow-[0_30px_60px_-20px_rgba(0,11,51,.6)] ${className}`} role="img" aria-label="Exemplo de mensagem de oferta no Telegram">
      <div className="mb-2 flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-azul font-titulo text-xs font-bold text-limao">AP</span>
        <div className="leading-tight"><p className="text-xs font-bold">Seu canal de ofertas</p><p className="text-[11px] text-azul-escuro/50">Telegram · agora</p></div>
      </div>
      <div className="rounded-2xl rounded-tl-sm bg-azul-claro p-3 text-[13px] leading-relaxed">
        <p className="font-bold">🆘 CORRE QUE TÁ BARATO!</p>
        <p className="mt-1">Air Fryer 5L Digital</p>
        <p className="font-bold">Por R$ 329,90 no pix 👑</p>
        <p className="mt-1">⚠️ Cupom: <span className="font-bold">EXEMPLO10</span></p>
        <p className="mt-1 text-azul underline">meli.la/exemplo</p>
      </div>
    </div>
  )
}
