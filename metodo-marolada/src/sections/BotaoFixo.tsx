import { useEffect, useState } from 'react'
import { CHECKOUT_COMPLETO, PRECO_COMPLETO } from '../config'
import { checkoutUrl } from '../links'
import { Botao } from '../components/ui'

/** Compra fixa no mobile: some enquanto hero, planos ou CTA final estão na tela. */
export function BotaoFixo() {
  const [mostra, setMostra] = useState(false)
  useEffect(() => {
    const naTela = new Set<Element>()
    const io = new IntersectionObserver((es) => {
      for (const e of es) e.isIntersecting ? naTela.add(e.target) : naTela.delete(e.target)
      setMostra(naTela.size === 0)
    })
    for (const id of ['topo', 'planos', 'final']) io.observe(document.getElementById(id)!)
    return () => io.disconnect()
  }, [])
  return (
    <div
      inert={!mostra}
      className={`fixed inset-x-0 bottom-0 z-40 bg-[linear-gradient(transparent,var(--color-noite)_45%)] px-4 pt-8 pb-[max(1rem,env(safe-area-inset-bottom))] transition duration-300 lg:hidden ${mostra ? '' : 'translate-y-full opacity-0'}`}
    >
      <Botao href={checkoutUrl(CHECKOUT_COMPLETO)} className="w-full">
        Quero o Completo · R$ {PRECO_COMPLETO.por}
      </Botao>
    </div>
  )
}
