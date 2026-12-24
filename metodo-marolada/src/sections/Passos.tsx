import { passos } from '../content'
import { Revela } from '../components/ui'

export function Passos() {
  return (
    <section className="secao wrap">
      <Revela>
        <h2 className="titulo">Do "e se..." ao post em 4 passos</h2>
      </Revela>
      <ol className="mt-12 grid md:grid-cols-4 lg:mt-16">
        {passos.map((p, i) => (
          <li key={p.titulo} className="relative border-l-2 border-musgo pb-10 pl-8 last:pb-0 md:border-t-2 md:border-l-0 md:pt-10 md:pr-8 md:pb-0 md:pl-0">
            <span className="display absolute top-0 -left-[1.3rem] flex size-10 items-center justify-center rounded-full bg-verde text-lg text-noite md:-top-[1.3rem] md:left-0">
              {i + 1}
            </span>
            <Revela atraso={i * 0.08}>
              <h3 className="pt-1.5 text-xl md:pt-0 lg:text-2xl">{p.titulo}</h3>
              <p className="mt-2 text-claro/80">{p.texto}</p>
            </Revela>
          </li>
        ))}
      </ol>
    </section>
  )
}
