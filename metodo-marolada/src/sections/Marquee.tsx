import { frasesMarquee } from '../content'

export function Marquee() {
  return (
    <div className="overflow-hidden bg-verde py-4 text-noite">
      <div className="marquee flex w-max">
        {[0, 1, 2, 3].map((n) => (
          <ul key={n} aria-hidden={n > 0} className="flex shrink-0">
            {frasesMarquee.map((f) => (
              <li key={f} className="display flex items-center text-xl whitespace-nowrap md:text-2xl">
                {f}
                <span aria-hidden className="mx-6 size-2.5 rounded-full bg-roxo" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
