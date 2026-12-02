import { useReveal } from '../lib/useReveal'
import { PostCard } from './PostCard'
import { OFERTA_2 } from './Hero'
import { Check } from 'lucide-react'

/** Ilustrações do painel e do app (sem números reais). Troque pelas capturas reais quando o dono enviar. */
function Painel() {
  return (
    <div role="img" aria-label="Ilustração do painel no navegador" className="tilt overflow-hidden rounded-3xl border-4 border-azul bg-white shadow-2xl">
      <div className="flex items-center gap-1.5 bg-azul px-4 py-3"><i className="h-3 w-3 rounded-full bg-limao" /><i className="h-3 w-3 rounded-full bg-rosa" /><i className="h-3 w-3 rounded-full bg-white" /></div>
      <div className="grid grid-cols-[5rem_1fr] sm:grid-cols-[8rem_1fr]">
        <div className="space-y-2 bg-azul-claro p-3">
          {['Painel', 'Bots', 'Posts', 'Financeiro'].map((n, i) => (
            <div key={n} className={`rounded-lg px-2 py-1.5 text-[11px] font-bold sm:text-xs ${i === 0 ? 'bg-azul text-white' : 'text-azul'}`}>{n}</div>
          ))}
        </div>
        <div className="space-y-3 p-4">
          <div className="grid grid-cols-3 gap-2">
            {['Bots', 'Posts', 'Comissões'].map((n) => (<div key={n} className="rounded-xl bg-azul-suave p-2"><p className="text-[10px] font-bold text-azul sm:text-xs">{n}</p><div className="mt-2 h-2 w-2/3 rounded bg-azul/25" /></div>))}
          </div>
          <div className="flex h-24 items-end gap-2 rounded-xl bg-azul-suave p-3">
            {[40, 65, 50, 85, 60, 95, 75].map((h, i) => (<div key={i} className="flex-1 rounded-t bg-azul" style={{ height: `${h}%`, opacity: 0.35 + i * 0.09 }} />))}
          </div>
          {[1, 2, 3].map((n) => (<div key={n} className="flex items-center gap-3 rounded-xl border border-azul-claro p-2"><span className="h-7 w-7 rounded-lg bg-limao" /><div className="flex-1 space-y-1.5"><div className="h-2 w-3/4 rounded bg-azul/25" /><div className="h-2 w-1/2 rounded bg-azul/10" /></div></div>))}
        </div>
      </div>
    </div>
  )
}

function Celular() {
  return (
    <div role="img" aria-label="Ilustração do app no celular" className="tilt mx-auto w-60 rounded-[2.5rem] border-[10px] border-azul-noite bg-white shadow-2xl">
      <div className="mx-auto -mt-0.5 h-5 w-24 rounded-b-2xl bg-azul-noite" />
      <div className="space-y-3 p-4 pt-3">
        <div className="rounded-2xl bg-azul p-3 text-white"><p className="text-xs font-bold">Seu bot está ligado</p><div className="mt-2 flex items-center gap-2"><span className="pulsa h-3 w-3 rounded-full bg-limao" /><span className="text-[11px]">Postando sozinho</span></div></div>
        {[1, 2, 3].map((n) => (<div key={n} className="flex items-center gap-2 rounded-xl bg-azul-suave p-2"><span className="h-9 w-9 rounded-lg bg-azul-claro" /><div className="flex-1 space-y-1.5"><div className="h-2 w-4/5 rounded bg-azul/25" /><div className="h-2 w-1/3 rounded bg-limao" /></div></div>))}
        <div className="rounded-full bg-limao py-2 text-center text-xs font-bold text-azul-noite">Novo bot</div>
      </div>
    </div>
  )
}

export function Showcase() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section aria-labelledby="titulo-painel" className="relative overflow-hidden bg-white px-5 py-20 sm:py-28">
      <div className="blob right-0 top-0 h-80 w-80 bg-rosa/20" aria-hidden="true" />
      <div ref={ref} className="reveal relative mx-auto max-w-6xl">
        <h2 id="titulo-painel" className="font-titulo text-4xl font-extrabold uppercase leading-none tracking-tight text-azul sm:text-6xl">
          Tudo num painel. <span className="text-azul/40">E no bolso.</span>
        </h2>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-azul-escuro/80">
          {['Configure pelo site ou pelo app', 'Veja o que foi postado', 'Acompanhe as comissões'].map((t) => (
            <li key={t} className="flex items-center gap-2"><span className="grid h-5 w-5 place-items-center rounded-full bg-limao text-azul-noite"><Check size={13} strokeWidth={3} aria-hidden="true" /></span>{t}</li>
          ))}
        </ul>
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.5fr_.7fr_.8fr]">
          <Painel />
          <Celular />
          <div className="mx-auto w-64"><div className="flutua" style={{ ['--r' as string]: '3deg' }}><PostCard oferta={OFERTA_2} /></div></div>
        </div>
        <p className="mt-8 text-center text-xs text-azul-escuro/55">Imagens ilustrativas do painel, do app e de um post de exemplo. Valores fictícios.</p>
      </div>
    </section>
  )
}
