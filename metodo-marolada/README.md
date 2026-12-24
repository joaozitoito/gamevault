# Landing Método Marolada

Projeto independente do GameVault, na mesma branch só por hospedagem do código. Vite, React, TypeScript, Tailwind e Motion.

Todos os direitos reservados. A licença MIT da raiz do repositório não cobre esta pasta: textos, marca, personagem e imagens da @marolada.green não podem ser reutilizados.

## Rodar

```sh
cd metodo-marolada
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/ e lista o que falta preencher
npm test         # UTM e links de checkout
```

## Deploy na Vercel

De dentro desta pasta: `npx vercel --prod`, criando um projeto novo (não use o do GameVault). Pelo painel: importe o repositório e defina **Root Directory** como `metodo-marolada`.

A imagem de compartilhamento usa o domínio de produção que a Vercel informa no build.

## Onde trocar

| O quê | Onde |
| --- | --- |
| Checkouts, pixels, WhatsApp, termos, privacidade, custo do Claude, ferramenta de vídeo, preços e selo | `src/config.ts` |
| Textos de listas, módulos, planos e FAQ | `src/content.ts` |
| Títulos e textos de cada seção | `src/sections/` |
| Imagens | `public/takes/` (WebP 9:16, mesmo nome) e `public/og.jpg` |

Sem link configurado, o botão de compra leva pra seção de planos. Cada pixel só carrega depois que o ID dele é preenchido.
