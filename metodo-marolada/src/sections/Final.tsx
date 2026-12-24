import { CHECKOUT_COMPLETO, PRECO_COMPLETO } from '../config'
import { checkoutUrl } from '../links'
import { Botao, Revela, Take } from '../components/ui'

export function Final() {
  return (
    <section id="final" className="wrap pb-20 lg:pb-28">
      <Revela className="grid overflow-hidden rounded-card bg-musgo md:grid-cols-[1.5fr_1fr]">
        <div className="self-center p-7 py-12 md:p-14">
          <h2 className="titulo">Segue aí antes que tu esqueça. De entrar, no caso.</h2>
          <Botao href={checkoutUrl(CHECKOUT_COMPLETO)} className="mt-9 max-sm:w-full max-sm:px-4">
            Quero o Completo · R$ {PRECO_COMPLETO.por}
          </Botao>
          <p className="mt-5 text-claro/90">7 dias de garantia. Esqueceu por que comprou? Pede o reembolso.</p>
        </div>
        <Take
          nome="cidade-chapada-eleita-85"
          alt="A Marolada prefeita segurando um isqueiro verde, com o cachorro do lado e confete caindo"
          className="h-80 w-full object-[50%_62%] max-md:order-first md:h-full md:max-h-[34rem]"
        />
      </Revela>
    </section>
  )
}
