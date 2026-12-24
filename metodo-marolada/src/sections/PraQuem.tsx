import { Check, X } from 'lucide-react'
import { naoPraQuem, paraQuem } from '../content'
import { Revela } from '../components/ui'

export function PraQuem() {
  return (
    <section className="wrap pb-20 lg:pb-32">
      <Revela className="grid overflow-hidden rounded-card border border-claro/10 md:grid-cols-2">
        <div className="bg-musgo p-7 md:p-12">
          <h2 className="text-3xl md:text-4xl">É pra você que</h2>
          <ul className="mt-7 grid gap-4 text-lg">
            {paraQuem.map((t) => (
              <li key={t} className="flex gap-3 leading-snug">
                <Check aria-hidden className="size-6 shrink-0 text-verde" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-mata p-7 md:p-12">
          <h2 className="text-3xl md:text-4xl">Não é pra você que</h2>
          <ul className="mt-7 grid gap-4 text-lg">
            {naoPraQuem.map((t) => (
              <li key={t} className="flex gap-3 leading-snug text-claro/85">
                <X aria-hidden className="size-6 shrink-0 text-rosa" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Revela>
    </section>
  )
}
