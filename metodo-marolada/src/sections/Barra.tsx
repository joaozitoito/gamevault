export function Barra() {
  return (
    <header className="sticky top-0 z-40 border-b border-claro/10 bg-noite">
      <div className="wrap flex min-h-14 items-center justify-between gap-3 py-1.5">
        <p className="text-xs leading-snug text-nevoa sm:text-sm">
          <a href="#topo" className="text-sm font-extrabold text-claro">
            Método Marolada
          </a>
          <span className="max-sm:hidden"> · </span>
          <br className="sm:hidden" />
          acesso imediato · garantia de 7 dias
        </p>
        <a
          href="#planos"
          className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-verde/60 px-4 text-sm font-bold text-verde transition-colors hover:bg-verde hover:text-noite"
        >
          Quero entrar
        </a>
      </div>
    </header>
  )
}
