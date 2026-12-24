import { ArrowUpRight } from 'lucide-react'
import { videos } from '../content'
import { Contador, Revela, Take } from '../components/ui'

// Números de metricas-conta.csv
const conta = [
  { valor: 86, sufixo: '%', nome: 'das views vieram de não seguidores' },
  { valor: 40593, nome: 'interações' },
  { valor: 6068, nome: 'compartilhamentos' },
  { valor: 1895, nome: 'salvamentos' },
]

export function Prova() {
  return (
    <section id="prova" className="secao bg-roxo-fundo">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
          <Revela>
            <h2 className="titulo">Testado do zero, com o placar aberto</h2>
            <p className="display mt-10 text-[clamp(3.6rem,1.5rem+10vw,8.5rem)] leading-none! text-verde">
              <Contador valor={234853} />
            </p>
            <p className="mt-3 text-lg font-semibold">views na conta, de 23/11 a 22/12/2026</p>
          </Revela>
          <Revela>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-7">
              {conta.map((c) => (
                <div key={c.nome} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 leading-snug text-claro/80">{c.nome}</dt>
                  <dd className="display text-3xl md:text-4xl">
                    <Contador valor={c.valor} sufixo={c.sufixo} />
                  </dd>
                </div>
              ))}
            </dl>
          </Revela>
        </div>
        <Revela>
          <p className="mt-12 max-w-[64ch] text-lg text-claro/90">
            Primeiro vídeo em 14/12, com a meta de 2 mil seguidores até o Natal escrita na bio. Em 21/12 a meta caiu, 4 dias antes e sem anúncio. Em 24/12 o
            perfil estava com 2.142 seguidores e 11 posts.
          </p>
        </Revela>
        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {videos.map((v, i) => (
            <li key={v.take}>
              <Revela atraso={i * 0.08} className="grid h-full grid-cols-[38%_1fr] rounded-card bg-noite p-4">
                <Take nome={v.take} alt={v.alt} className="aspect-9/16 w-full self-start rounded-2xl" />
                <div className="flex flex-col pt-1 pl-5">
                  <h3 className="text-xl">{v.nome}</h3>
                  <p className="mt-3 leading-tight">
                    <strong className="display text-2xl text-verde">
                      <Contador valor={v.views} />
                    </strong>{' '}
                    views
                    <br />
                    <strong>{v.shares}</strong> compartilhamentos
                  </p>
                  <p className="mt-3 text-base leading-snug text-claro/80">{v.licao}</p>
                  <a
                    href={v.link}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Ver "${v.nome}" no Instagram`}
                    className="mt-auto inline-flex min-h-11 items-center gap-1 self-start pt-2 font-bold underline decoration-verde underline-offset-4 hover:text-verde"
                  >
                    Ver no Instagram <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                </div>
              </Revela>
            </li>
          ))}
        </ul>
        <Revela>
          <blockquote className="mt-14 max-w-[34ch] text-2xl leading-snug font-bold text-balance md:text-3xl">
            Perfil pequeno, número real. É exatamente por isso que o método funciona pra quem tá começando: ele foi testado do zero, não herdado de uma conta
            gigante.
          </blockquote>
          <p className="mt-6 max-w-[70ch] text-base text-claro/75">
            Os totais são dos insights da conta inteira, com todos os posts somados. O resultado de cada vídeo tá no card dele. Resultado varia de pessoa pra
            pessoa.
          </p>
        </Revela>
      </div>
    </section>
  )
}
