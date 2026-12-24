import { INSTAGRAM, LINK_PRIVACIDADE, LINK_TERMOS, WHATSAPP_SUPORTE } from '../config'
import { pendente } from '../links'
import { Texto } from '../components/ui'

function Link({ href, children }: { href: string; children: string }) {
  if (pendente(href))
    return (
      <span>
        <Texto>{`${children} ${href}`}</Texto>
      </span>
    )
  return (
    <a href={href} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-verde">
      {children}
    </a>
  )
}

export function Rodape() {
  return (
    <footer className="border-t border-claro/10 bg-mata pt-12 pb-28 text-base text-claro/80 lg:pb-12">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="display text-2xl text-claro">Método Marolada</p>
          <Link href={INSTAGRAM}>@marolada.green</Link>
          <p className="mt-3 max-w-[60ch]">
            Resultados variam de pessoa pra pessoa. Nada nesta página promete renda, seguidores ou viralização. A personagem Marolada não pode ser usada nos
            seus vídeos.
          </p>
          <p className="mt-4">© {new Date().getFullYear()} Método Marolada</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-col items-start gap-2">
          <Link href={LINK_TERMOS}>Termos de uso</Link>
          <Link href={LINK_PRIVACIDADE}>Privacidade</Link>
          <Link href={WHATSAPP_SUPORTE}>Suporte no WhatsApp</Link>
        </nav>
      </div>
    </footer>
  )
}
