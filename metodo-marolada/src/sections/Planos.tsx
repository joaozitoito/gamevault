import { Check, Minus } from 'lucide-react'
import { CHECKOUT_BASICO, CHECKOUT_COMPLETO, PRECO_BASICO, PRECO_COMPLETO, SELO_COMPLETO } from '../config'
import { comparativo, itensBasico, itensCompleto } from '../content'
import { checkoutUrl } from '../links'
import { Botao, Revela } from '../components/ui'

function Preco({ de, por }: { de: string; por: string }) {
  const [reais, centavos] = por.split(',')
  return (
    <div className="mt-5">
      <p className="font-semibold opacity-80">
        de <s>R$ {de}</s> por
      </p>
      <p className="display flex items-start gap-1.5">
        <span className="sr-only">R$ {por}</span>
        <span aria-hidden className="mt-2 text-2xl">R$</span>
        <span aria-hidden className="text-8xl leading-[0.9]!">{reais}</span>
        <span aria-hidden className="mt-2 text-2xl">,{centavos}</span>
      </p>
      <p className="mt-3 font-semibold">pagamento único, no Pix ou cartão</p>
    </div>
  )
}

function Itens({ itens }: { itens: string[] }) {
  return (
    <ul className="grid gap-3 leading-snug">
      {itens.map((t) => (
        <li key={t} className="flex gap-3">
          <Check aria-hidden strokeWidth={3} className="mt-0.5 size-5 shrink-0" />
          {t}
        </li>
      ))}
    </ul>
  )
}

export function Planos() {
  return (
    <section id="planos" className="secao wrap">
      <Revela>
        <h2 className="titulo">Escolhe o teu e bora</h2>
        <p className="mt-5 max-w-[56ch] text-claro/80 md:text-lg">Acesso imediato por e-mail e 7 dias de garantia incondicional nos dois.</p>
      </Revela>
      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-6">
        <Revela className="rounded-card border border-claro/15 bg-mata p-7 max-lg:order-2 md:p-9">
          <h3 className="text-3xl">Básico</h3>
          <Preco {...PRECO_BASICO} />
          <Botao href={checkoutUrl(CHECKOUT_BASICO)} variante="linha" className="mt-7 mb-8 w-full">
            Quero o Básico
          </Botao>
          <Itens itens={itensBasico} />
        </Revela>
        <Revela className="relative rounded-card bg-verde p-7 text-noite shadow-[0_30px_90px_-30px_rgb(124_252_74/0.55)] md:p-11">
          <span className="absolute -top-4 right-6 rotate-2 rounded-lg bg-roxo px-4 py-1.5 text-base font-extrabold text-claro">{SELO_COMPLETO}</span>
          <h3 className="text-3xl md:text-4xl">Completo</h3>
          <Preco {...PRECO_COMPLETO} />
          <Botao href={checkoutUrl(CHECKOUT_COMPLETO)} variante="escuro" className="mt-7 mb-8 w-full">
            Quero o Completo
          </Botao>
          <p className="mb-4 text-lg font-extrabold">Tudo do Básico, mais:</p>
          <Itens itens={itensCompleto} />
        </Revela>
      </div>
      <p className="mt-8 text-center text-base text-claro/75">No checkout tem um adicional opcional com um pack de premissas prontas. Pega só se quiser.</p>
      <Revela className="mx-auto mt-14 max-w-3xl">
        <table className="w-full text-left">
          <caption className="display mb-5 text-left text-2xl">Básico x Completo</caption>
          <thead>
            <tr className="border-b border-claro/25">
              <td />
              <th scope="col" className="w-20 py-3 text-center md:w-32">Básico</th>
              <th scope="col" className="w-24 py-3 text-center text-verde md:w-32">Completo</th>
            </tr>
          </thead>
          <tbody>
            {comparativo.map(([nome, basico]) => (
              <tr key={nome} className="border-b border-claro/10">
                <th scope="row" className="py-3 pr-3 leading-snug font-medium">{nome}</th>
                <td>
                  {basico ? <Check role="img" aria-label="Sim" className="mx-auto size-5" /> : <Minus role="img" aria-label="Não" className="mx-auto size-5 text-nevoa" />}
                </td>
                <td>
                  <Check role="img" aria-label="Sim" strokeWidth={3} className="mx-auto size-5 text-verde" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Revela>
    </section>
  )
}
