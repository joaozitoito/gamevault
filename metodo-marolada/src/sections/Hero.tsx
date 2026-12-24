import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { CHECKOUT_COMPLETO } from '../config'
import { checkoutUrl } from '../links'
import { Botao, Hud, Take } from '../components/ui'

const chips = ['234 mil views', '86% de não seguidores', '2 mil seguidores em 7 dias', 'sem anúncio']

const cenas = [
  { take: 'limao-larica-85', alt: 'Cena de vídeo: a Marolada de chapéu de chef, chorando ao lado de um limão, com a legenda "chapada"' },
  { take: 'gta-namorado', alt: 'Cena de vídeo: a Marolada de olhos vermelhos, com o título "Eu e ele jogando GTA"' },
  { take: 'anjo-da-pizza-15', alt: 'Cena de vídeo: a Marolada chorando no sofá, com o contador "nível de medo 100%"' },
  { take: 'cidade-chapada-eleita-50', alt: 'Cena de vídeo: a Marolada eleita prefeita, com a placa "100% dos votos, 0% de memória"' },
]

function Celular() {
  const [i, setI] = useState(0)
  // Só a primeira cena entra no carregamento inicial; as outras vêm depois.
  const [resto, setResto] = useState(false)
  const parado = useReducedMotion()
  useEffect(() => {
    if (parado) return
    const pre = setTimeout(() => setResto(true), 1500)
    const troca = setInterval(() => setI((n) => (n + 1) % cenas.length), 3800)
    return () => {
      clearTimeout(pre)
      clearInterval(troca)
    }
  }, [parado])
  return (
    <div className="relative mx-auto w-[min(17.5rem,68vw)] lg:w-80">
      <div aria-hidden className="absolute -inset-24 bg-[radial-gradient(closest-side,rgb(124_252_74/0.3),transparent)]" />
      <div className="relative overflow-hidden rounded-[2.6rem] border-[7px] border-[#1d271d] bg-black shadow-[0_40px_80px_-30px_#000] ring-1 ring-claro/20">
        <div className="relative aspect-9/16">
          {cenas.map((c, n) =>
            n === 0 || resto ? (
              <Take
                key={c.take}
                nome={c.take}
                alt={n === i ? c.alt : ''}
                prioridade={n === 0}
                className={`absolute inset-0 size-full transition-opacity duration-500 ${n === i ? 'opacity-100' : 'opacity-0'}`}
              />
            ) : null,
          )}
          <div aria-hidden className="absolute inset-x-4 top-3 flex gap-1.5">
            {cenas.map((c, n) => (
              <span key={c.take} className={`h-1 flex-1 rounded-full ${n <= i ? 'bg-white' : 'bg-black/35'}`} />
            ))}
          </div>
        </div>
      </div>
      <Hud rotulo="Larica" valor="100%" className="flutua absolute top-[27%] -left-10 shadow-xl lg:-left-24 lg:text-base" />
      <Hud rotulo="Memória" valor="0%" className="flutua absolute top-[43%] -right-10 shadow-xl [animation-delay:-3s] lg:-right-20 lg:text-base" />
      <div className="flutua absolute top-[59%] -left-10 rounded-2xl bg-claro px-4 py-2.5 leading-tight text-noite shadow-xl [animation-delay:-4.5s] lg:-left-28">
        <strong className="display block text-2xl">25.863</strong>
        <span className="text-sm font-semibold">views no vídeo do limão</span>
      </div>
      <div className="flutua absolute -right-8 -bottom-5 flex flex-col items-end gap-2 [animation-delay:-1.5s] lg:-right-24 lg:-bottom-7">
        <Hud rotulo="Comentários" valor="colher" className="shadow-xl" />
        <span className="flex gap-2">
          {['viúva', 'geraldinho'].map((p) => (
            <span key={p} className="rounded-2xl rounded-br-sm bg-roxo px-3 py-1.5 text-sm font-bold shadow-xl">
              {p}
            </span>
          ))}
        </span>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="topo" className="overflow-x-clip pt-9 pb-20 lg:pt-10 lg:pb-24">
      <div className="wrap grid items-center gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <p className="mb-5 inline-block rounded-full bg-roxo px-4 py-1.5 text-sm font-bold">historinha animada com IA, sem aparecer</p>
          <h1 className="text-[clamp(2.55rem,1.7rem+3.6vw,3.9rem)]">
            Você tá tão chapada que vai criar seu próprio <span className="legenda mt-1">desenho animado.</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-claro/85 lg:text-lg">
            O sistema da @marolada.green pra criar sketches animados com personagem fixo usando o Claude: roteiro que não se perde, reveal que só aparece
            no fim e uma palavra que o público repete nos comentários. Sem câmera, sem saber animar, sem copiar a Marolada:{' '}
            <strong className="text-claro">você cria o seu personagem.</strong>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Botao href={checkoutUrl(CHECKOUT_COMPLETO)}>Quero o Completo</Botao>
            <Botao href="#conteudo" variante="linha">
              Ver o que tem dentro
            </Botao>
          </div>
          <ul className="mt-7 flex flex-wrap gap-2">
            {chips.map((c) => (
              <li key={c} className="rounded-full border border-claro/20 bg-mata px-3.5 py-1.5 text-sm font-semibold">
                {c}
              </li>
            ))}
          </ul>
        </div>
        <Celular />
      </div>
    </section>
  )
}
