import { Fragment, type ReactNode } from 'react'
import { ArrowRight, Lock, Repeat, Scissors } from 'lucide-react'
import { Revela, Take } from '../components/ui'

function Peca({ n, titulo, texto, className = '', children }: { n: number; titulo: string; texto: string; className?: string; children: ReactNode }) {
  return (
    <li className={className}>
      <Revela className="flex h-full flex-col overflow-hidden rounded-card border border-claro/10 bg-mata transition-[border-color,background-color] duration-300 hover:border-verde/50 hover:bg-mata-2">
        <div className="flex h-52 items-center justify-center overflow-hidden bg-roxo-fundo">{children}</div>
        <div className="p-6 md:p-7">
          <h3 className="flex gap-3 text-2xl">
            <span className="text-verde">{n}</span>
            {titulo}
          </h3>
          <p className="mt-3 text-claro/80">{texto}</p>
        </div>
      </Revela>
    </li>
  )
}

export function Motor() {
  return (
    <section id="metodo" className="secao bg-[linear-gradient(var(--color-noite),#0b120b_12%,#0b120b_88%,var(--color-noite))]">
      <div className="wrap">
        <Revela>
          <h2 className="titulo">
            Motor Marolada: <br className="max-md:hidden" />o método em 5 peças
          </h2>
          <p className="mt-5 max-w-[56ch] text-claro/80 md:text-lg">
            Nenhuma peça depende da Marolada. Você encaixa o seu personagem, o seu tema e as suas piadas.
          </p>
        </Revela>
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          <Peca n={1} titulo="Personagem que volta" texto="Mesma cara, mesma voz, história nova. É isso que vira série e seguidor." className="lg:col-span-3">
            <div className="grid h-full w-full grid-cols-4">
              <Take nome="limao-larica-85" alt="A Marolada de chapéu de chef" className="h-full w-full object-[50%_55%]" />
              <Take nome="gta-namorado-85" alt="A mesma personagem sob luz vermelha" className="h-full w-full object-[50%_38%]" />
              <Take nome="anjo-da-pizza-50" alt="A mesma personagem numa sala lilás" className="h-full w-full object-[50%_60%]" />
              <Take nome="cidade-chapada-eleita" alt="A mesma personagem no palanque da prefeitura" className="h-full w-full object-[50%_52%]" />
            </div>
          </Peca>
          <Peca n={2} titulo="Tarefa banal + esquecimento" texto="Situação que todo mundo reconhece, com um erro que piora a cada beat." className="lg:col-span-3">
            <div className="flex items-center justify-center gap-2 px-4 md:gap-4">
              {[
                ['limao-larica', 'A Marolada encara o único limão da cozinha'],
                ['limao-larica-15', 'Meio pote de margarina na geladeira'],
                ['limao-larica-50', 'Ketchup de 2019 em cima de uma panqueca'],
              ].map(([take, alt], i) => (
                <Fragment key={take}>
                  {i > 0 && <ArrowRight aria-hidden className="size-5 shrink-0 text-verde" />}
                  <Take nome={take} alt={alt} className="aspect-9/16 w-22 min-w-0 rounded-xl" />
                </Fragment>
              ))}
            </div>
          </Peca>
          <Peca n={3} titulo="Reveal travado" texto="A virada só aparece no fim. Fora da narração, do HUD, da legenda e da capa até o último segundo." className="lg:col-span-2">
            <div className="relative h-full w-full">
              <Take nome="anjo-da-pizza-85" alt="" className="h-full w-full scale-110 object-[50%_70%] blur-md brightness-50" />
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-lg font-extrabold">
                <Lock aria-hidden className="size-9 text-verde" />
                só no último segundo
              </span>
            </div>
          </Peca>
          <Peca n={4} titulo="Palavra que vira comentário" texto='Termo inventado ou objeto nomeado que o público repete. Comentário de uma palavra, sem pedir "marca um amigo".' className="lg:col-span-2">
            <div className="flex flex-col items-center gap-3 text-3xl">
              <span className="legenda">colher</span>
              <span className="legenda translate-x-8 rotate-2 text-claro!">viúva</span>
              <span className="legenda -translate-x-4">geraldinho</span>
            </div>
          </Peca>
          <Peca n={5} titulo="Métrica que corta" texto="Ler views, curtidas e comentários e parar de fazer o que não funciona. Com número, não com achismo." className="md:col-span-2 lg:col-span-2">
            <dl className="grid w-full max-w-md gap-3 px-6">
              <div className="flex items-center justify-between rounded-xl bg-verde px-4 py-3 text-noite">
                <dt className="font-semibold">
                  Limão <strong className="display block text-2xl">25.863</strong>
                </dt>
                <dd className="flex items-center gap-2 font-extrabold">
                  <Repeat aria-hidden className="size-5" /> repete
                </dd>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-rosa/60 px-4 py-3">
                <dt className="font-semibold">
                  Óculos <strong className="display block text-2xl">878</strong>
                </dt>
                <dd className="flex items-center gap-2 font-extrabold text-rosa">
                  <Scissors aria-hidden className="size-5" /> corta
                </dd>
              </div>
            </dl>
          </Peca>
        </ul>
      </div>
    </section>
  )
}
