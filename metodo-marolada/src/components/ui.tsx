import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { Plus } from 'lucide-react'
import { pendente } from '../links'

const variantes = {
  verde: 'bg-verde text-noite hover:shadow-[0_14px_40px_-12px_rgb(124_252_74/0.65)]',
  escuro: 'bg-noite text-claro hover:shadow-[0_14px_30px_-12px_rgb(0_0_0/0.8)]',
  linha: 'border border-claro/30 text-claro hover:border-verde hover:text-verde',
}

export function Botao({
  href,
  variante = 'verde',
  className = '',
  children,
}: {
  href: string
  variante?: keyof typeof variantes
  className?: string
  children: ReactNode
}) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-14 items-center justify-center rounded-full px-7 text-center text-lg leading-tight font-extrabold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 ${variantes[variante]} ${className}`}
    >
      {children}
    </a>
  )
}

/** Plaquinha de HUD, igual às que aparecem nos vídeos. */
export function Hud({ rotulo, valor, className = '' }: { rotulo: string; valor: string; className?: string }) {
  return (
    <span
      className={`inline-block rounded-lg border-2 border-verde bg-[#101a10] px-3 py-1.5 text-sm leading-tight font-extrabold tracking-wide whitespace-nowrap uppercase ${className}`}
    >
      <span className="text-verde">{rotulo}:</span> {valor}
    </span>
  )
}

export function Take({ nome, alt, className = '', prioridade = false }: { nome: string; alt: string; className?: string; prioridade?: boolean }) {
  return (
    <img
      src={`/takes/${nome}.webp`}
      alt={alt}
      width={600}
      height={1067}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : undefined}
      decoding="async"
      className={`object-cover ${className}`}
    />
  )
}

export function Revela({ children, className, atraso = 0 }: { children: ReactNode; className?: string; atraso?: number }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px' }}
      transition={{ duration: 0.55, delay: atraso, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </m.div>
  )
}

const fmt = (n: number) => Math.round(n).toLocaleString('pt-BR')

export function Contador({ valor, sufixo = '' }: { valor: number; sufixo?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visivel = useInView(ref, { once: true })
  const parado = useReducedMotion()
  useEffect(() => {
    if (!visivel || parado) return
    const c = animate(0, valor, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (v) => {
        ref.current!.textContent = fmt(v) + sufixo
      },
    })
    return () => c.stop()
  }, [visivel, parado, valor, sufixo])
  return (
    <>
      <span ref={ref} aria-hidden className="tabular-nums">
        {fmt(valor) + sufixo}
      </span>
      <span className="sr-only">{fmt(valor) + sufixo}</span>
    </>
  )
}

/** Mostra trechos [ENTRE COLCHETES] destacados, pra ninguém publicar sem ver. */
export function Texto({ children }: { children: string }) {
  return children.split(/(\[[^\]]+\])/).map((t, i) =>
    pendente(t) ? (
      <mark key={i} className="rounded border border-dashed border-rosa bg-rosa/15 px-1.5 font-bold text-rosa">
        {t}
      </mark>
    ) : (
      t
    ),
  )
}

export function Acordeao({ itens }: { itens: { titulo: string; selo?: string; texto: string }[] }) {
  const [aberto, setAberto] = useState<number | null>(0)
  const id = useId()
  return (
    <div className="border-b border-claro/15">
      {itens.map((item, i) => {
        const on = aberto === i
        return (
          <div key={item.titulo} className="border-t border-claro/15">
            <h3>
              <button
                type="button"
                id={`${id}-b${i}`}
                aria-expanded={on}
                aria-controls={`${id}-p${i}`}
                onClick={() => setAberto(on ? null : i)}
                className="flex min-h-16 w-full cursor-pointer items-center gap-4 py-4 text-left text-lg transition-colors hover:text-verde md:text-xl"
              >
                {item.selo && (
                  <span className={`display w-7 shrink-0 text-2xl ${on ? 'text-verde' : 'text-nevoa'}`}>{item.selo}</span>
                )}
                <span className="flex-1">{item.titulo}</span>
                <Plus aria-hidden className={`size-6 shrink-0 text-verde transition-transform duration-300 ${on ? 'rotate-45' : ''}`} />
              </button>
            </h3>
            <div
              id={`${id}-p${i}`}
              role="region"
              aria-labelledby={`${id}-b${i}`}
              inert={!on}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden">
                <p className={`max-w-[62ch] pr-10 pb-6 text-claro/85 ${item.selo ? 'pl-11' : ''}`}>
                  <Texto>{item.texto}</Texto>
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
