import { useReveal } from '../lib/useReveal'
import { Estrela } from './Scribbles'

const PASSOS = [
  { t: 'Crie a conta grátis', d: 'Leva um minuto e não pede cartão de crédito.' },
  { t: 'Conecte a loja e o seu bot', d: 'Coloque o seu link de afiliado e ligue o seu bot do Telegram.' },
  { t: 'Escolha o que postar', d: 'Palavras-chave, desconto mínimo e os horários que você quiser.' },
  { t: 'O bot posta sozinho', d: 'Ele acha as ofertas e publica com o seu link de afiliado.' },
]

export function Steps() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section id="como-funciona" className="relative overflow-hidden bg-white px-5 py-20 sm:py-28">
      <div className="blob -right-32 top-10 h-72 w-72 bg-limao/30" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <h2 className="max-w-3xl font-titulo text-4xl font-extrabold uppercase leading-none tracking-tight text-azul sm:text-6xl">
          Como funciona <Estrela className="inline h-8 w-8 sm:h-12 sm:w-12" cor="#FF4FB6" />
        </h2>
        <div ref={ref} className="reveal mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PASSOS.map((p, i) => (
            <div key={p.t} className="tilt relative rounded-[2rem] bg-azul-suave p-7" style={{ ['--r' as string]: i % 2 ? '1deg' : '-1deg' }}>
              <span className="flutua mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-azul font-titulo text-2xl font-extrabold text-limao" style={{ ['--dl' as string]: `${-i}s` }}>{i + 1}</span>
              <h3 className="font-titulo text-xl font-bold text-azul">{p.t}</h3>
              <p className="mt-2 text-azul-escuro/75">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
