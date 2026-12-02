import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variante = 'principal' | 'secundario' | 'contorno' | 'azul'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-titulo font-bold transition-all duration-200 focus-visible:outline-offset-4 active:scale-95'
const variantes: Record<Variante, string> = {
  // botão principal: limão com texto azul escuro (contraste AA)
  principal:
    'bg-limao text-azul-noite hover:bg-white hover:shadow-[0_0_0_6px_rgba(185,252,1,.35)] shadow-[0_10px_30px_-8px_rgba(185,252,1,.8)]',
  secundario: 'bg-azul text-white hover:bg-azul-escuro',
  azul: 'bg-azul text-white hover:bg-azul-escuro',
  contorno: 'border-2 border-white/80 text-white hover:bg-white hover:text-azul',
}
const tamanhos = { md: 'px-6 py-3 text-base', lg: 'px-9 py-4 text-lg', sm: 'px-4 py-2 text-sm' }

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variante?: Variante
  tamanho?: keyof typeof tamanhos
  children: ReactNode
}

export function Button({ variante = 'principal', tamanho = 'md', className = '', children, ...rest }: Props) {
  return (
    <a className={`${base} ${variantes[variante]} ${tamanhos[tamanho]} ${className}`} {...rest}>
      {children}
    </a>
  )
}
