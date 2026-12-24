import { dores } from '../content'
import { Hud, Revela } from '../components/ui'

export function Problema() {
  return (
    <section className="secao wrap">
      <Revela>
        <h2 className="titulo max-w-[19ch]">Pedir vídeo pra IA qualquer um pede. O difícil é o roteiro não se perder.</h2>
      </Revela>
      <ul className="mt-12 lg:mt-16">
        {dores.map((d) => (
          <li key={d.titulo} className="border-t border-claro/15">
            <Revela className="grid gap-x-10 gap-y-3 py-7 md:grid-cols-[16rem_1fr_1fr] md:items-start">
              <span>
                <Hud rotulo={d.rotulo} valor={d.valor} />
              </span>
              <h3 className="text-2xl">{d.titulo}</h3>
              <p className="text-claro/80">{d.texto}</p>
            </Revela>
          </li>
        ))}
      </ul>
      <Revela>
        <p className="display mt-10 text-2xl text-verde md:text-4xl">A Marolada resolveu isso com regra, não com sorte.</p>
      </Revela>
    </section>
  )
}
