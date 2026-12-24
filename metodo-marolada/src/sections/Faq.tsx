import { faq } from '../content'
import { Acordeao, Revela } from '../components/ui'

export function Faq() {
  return (
    <section id="faq" className="secao wrap max-w-4xl!">
      <Revela>
        <h2 className="titulo mb-10">Antes que tu esqueça de perguntar</h2>
      </Revela>
      <Acordeao itens={faq} />
    </section>
  )
}
