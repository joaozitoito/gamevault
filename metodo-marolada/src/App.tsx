import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { Barra } from './sections/Barra'
import { Hero } from './sections/Hero'
import { Marquee } from './sections/Marquee'
import { Problema } from './sections/Problema'
import { Motor } from './sections/Motor'
import { Passos } from './sections/Passos'
import { Prova } from './sections/Prova'
import { Modulos } from './sections/Modulos'
import { PraQuem } from './sections/PraQuem'
import { Planos } from './sections/Planos'
import { Garantia } from './sections/Garantia'
import { Faq } from './sections/Faq'
import { Final } from './sections/Final'
import { Rodape } from './sections/Rodape'
import { BotaoFixo } from './sections/BotaoFixo'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Barra />
        <main className="relative">
          <Hero />
          <Marquee />
          <Problema />
          <Motor />
          <Passos />
          <Prova />
          <Modulos />
          <PraQuem />
          <Planos />
          <Garantia />
          <Faq />
          <Final />
        </main>
        <Rodape />
        <BotaoFixo />
      </MotionConfig>
    </LazyMotion>
  )
}
