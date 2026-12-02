/** Rabiscos desenhados à mão (SVG). Decorativos: ficam escondidos de leitores de tela. */
export function SetaRabisco({ className = '', cor = '#B9FC01', espelhar = false }: { className?: string; cor?: string; espelhar?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 160" fill="none" className={className} style={espelhar ? { transform: 'scaleX(-1)' } : undefined}>
      <path className="risco" style={{ ['--len' as string]: 420 }} d="M12 20 C 70 4, 150 18, 160 80 C 166 120, 120 146, 92 118" stroke={cor} strokeWidth="14" strokeLinecap="round" />
      <path className="risco" style={{ ['--len' as string]: 120 }} d="M70 108 L 92 120 L 104 94" stroke={cor} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Faiscas({ className = '', cor = '#B9FC01' }: { className?: string; cor?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 60" fill="none" className={className}>
      <path className="brilho" d="M30 4 V22" stroke={cor} strokeWidth="6" strokeLinecap="round" />
      <path className="brilho" style={{ ['--dl' as string]: '.4s' }} d="M8 18 L22 28" stroke={cor} strokeWidth="6" strokeLinecap="round" />
      <path className="brilho" style={{ ['--dl' as string]: '.8s' }} d="M52 18 L38 28" stroke={cor} strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

export function Estrela({ className = '', cor = '#B9FC01' }: { className?: string; cor?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill={cor}>
      <path d="M12 0c.7 6.6 4.7 10.6 12 12-7.3 1.4-11.3 5.4-12 12-.7-6.6-4.7-10.6-12-12C7.3 10.6 11.3 6.6 12 0z" />
    </svg>
  )
}

export function OndaDivisoria({ de = '#0131CD', para = '#ffffff', className = '' }: { de?: string; para?: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`block leading-[0] ${className}`} style={{ background: para }}>
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="h-14 w-full sm:h-20">
        <path fill={de} d="M0 0h1440v30c-120 50-240 60-360 40S840 10 720 20 480 80 360 80 120 50 0 30z" />
      </svg>
    </div>
  )
}
