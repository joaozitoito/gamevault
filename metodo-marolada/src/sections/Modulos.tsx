import { modulos } from '../content'
import { Acordeao, Revela } from '../components/ui'

export function Modulos() {
  return (
    <section id="conteudo" className="secao wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
      <Revela className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="titulo">O que tem dentro</h2>
        <p className="mt-5 max-w-[44ch] text-claro/80 md:text-lg">
          Oito módulos, na ordem em que você vai usar. Cada um termina com alguma coisa pronta na sua mão.
        </p>
      </Revela>
      <Acordeao itens={modulos} />
    </section>
  )
}
