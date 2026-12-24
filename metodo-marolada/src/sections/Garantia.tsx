import { Revela } from '../components/ui'

function Selo() {
  return (
    <svg viewBox="0 0 200 200" className="mx-auto w-48 shrink-0 md:w-60" role="img" aria-label="Selo: garantia de 7 dias">
      <defs>
        <path id="volta" d="M100 100m-70 0a70 70 0 1 1 140 0a70 70 0 1 1 -140 0" />
      </defs>
      {/* três quadrados girados formam a borda serrilhada */}
      {[0, 22.5, 45, 67.5].map((a) => (
        <rect key={a} x="31" y="31" width="138" height="138" rx="10" fill="#7CFC4A" transform={`rotate(${a} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="60" fill="#070B07" />
      <text fontSize="14.500" fontWeight="800" fill="#070B07" textLength="430">
        <textPath href="#volta">GARANTIA INCONDICIONAL · SEM PERGUNTA · </textPath>
      </text>
      <text x="100" y="116" textAnchor="middle" fontSize="74" fontWeight="900" fill="#7CFC4A">7</text>
      <text x="100" y="139" textAnchor="middle" fontSize="19" fontWeight="900" fill="#F2F5EC">DIAS</text>
    </svg>
  )
}

export function Garantia() {
  return (
    <section className="wrap">
      <Revela className="grid items-center gap-8 rounded-card bg-roxo p-8 md:grid-cols-[auto_1fr] md:gap-14 md:p-14">
        <Selo />
        <div>
          <h2 className="text-3xl md:text-5xl">Não curtiu? Dinheiro de volta.</h2>
          <p className="mt-5 max-w-[52ch] text-lg">
            Entra, abre tudo, testa o motor. Se em 7 dias você achar que não é pra você, pede o reembolso e recebe tudo de volta, sem pergunta. Seu acesso
            continua até o fim do prazo.
          </p>
        </div>
      </Revela>
    </section>
  )
}
