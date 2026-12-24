import { CUSTO_CLAUDE, FERRAMENTA_VIDEO } from './config'

export const frasesMarquee = [
  'laricância',
  'entreclausurada',
  'segue aí antes que tu esqueça',
  'tepidiforme',
  'alguém viu meu isqueiro?',
]

export const dores = [
  { rotulo: 'Rosto', valor: 'mudou de novo', titulo: 'A personagem muda de cara a cada cena', texto: 'Na primeira ela tem franja. Na terceira é outra pessoa. Ninguém segue quem não reconhece.' },
  { rotulo: 'Final', valor: 'já contou', titulo: 'O roteiro entrega a piada no começo', texto: 'A IA adora explicar tudo na primeira frase. Aí não sobra motivo pra ver até o fim.' },
  { rotulo: 'Comentários', valor: 'nenhum', titulo: 'O vídeo fica bonito e ninguém comenta', texto: 'Pergunta aberta dá preguiça de responder. Uma palavra só, não.' },
]

export const passos = [
  { titulo: 'Você escolhe a situação', texto: 'Uma tarefa banal, um lugar, no máximo 3 personagens.' },
  { titulo: 'O Claude escreve o roteiro', texto: 'Dentro do motor, com as palavras contadas e a virada guardada pro fim.' },
  { titulo: 'Você gera e monta as cenas', texto: 'Com a descrição fixa do seu personagem, HUD e legenda palavra a palavra.' },
  { titulo: 'Posta e lê a métrica', texto: 'CTA de uma palavra no ar. O número decide qual é o próximo episódio.' },
]

// Números de metricas-videos.csv
export const videos = [
  { take: 'limao-larica', nome: 'Só tinha um limão', views: 25863, shares: 601, link: 'https://www.instagram.com/reel/DhLtGqlOYQI/', licao: 'Objeto nomeado carrega episódio. O limão empurrou o perfil pra cima dos 2 mil seguidores.', alt: 'Capa do vídeo do limão: a Marolada na cozinha encarando um limão bravo' },
  { take: 'gta-namorado', nome: 'Eu e ele jogando GTA', views: 24681, shares: 559, link: 'https://www.instagram.com/reel/Dg-q30_tiSl/', licao: 'Casal em missão banal funciona. Todo mundo tem com quem compartilhar.', alt: 'Capa do vídeo do GTA: a Marolada de olhos vermelhos sob luz azul e rosa' },
  { take: 'anjo-da-pizza', nome: 'É um anjo', views: 16748, shares: 279, link: 'https://www.instagram.com/reel/DhJpVVmBEQL/', licao: 'Reveal travado segura aprovação: 13,7% de curtida por view, a maior taxa entre os vídeos medidos.', alt: 'Capa do vídeo do anjo da pizza: a Marolada chorando diante de um entregador com asas' },
]

export const modulos = [
  { selo: '0', titulo: 'Setup', texto: 'Você sai com contas e ferramentas prontas e sabendo o custo real por vídeo, sem surpresa no meio do caminho.' },
  { selo: '1', titulo: 'Seu personagem', texto: 'Você fecha a bíblia de identidade, o elenco de apoio e os objetos recorrentes. A partir daí, a cara dele não muda mais.' },
  { selo: '2', titulo: 'Motor de roteiro', texto: 'Você usa a estrutura fechada que impede o Claude de se perder: situação, lugar, beats e punch com palavras contadas.' },
  { selo: '3', titulo: 'Reveal e HUD', texto: 'Você aprende a travar a virada, usar contador como piada e montar legenda palavra a palavra sem entregar o final.' },
  { selo: '4', titulo: 'Cenas e prompts', texto: 'Você gera segmentos curtos com descrição fixa e mantém a continuidade de uma cena pra outra.' },
  { selo: '5', titulo: 'Voz e montagem', texto: 'Você junta narração e cena num ritmo de 30 a 40 segundos, com o punch no fim.' },
  { selo: '6', titulo: 'Postagem', texto: 'Você publica com capa, legenda, CTA de uma palavra e comentário fixado já resolvidos.' },
  { selo: '7', titulo: 'Métrica e dinheiro', texto: 'Você decide o que repetir e o que cortar, e conhece os caminhos de monetização: publi, produção pra marca e produto próprio. Sem promessa de valor.' },
]

export const paraQuem = [
  'Quer um canal, mas não quer aparecer',
  'Nunca animou nada na vida',
  'Topa postar com constância',
  'Quer criar um personagem próprio',
]
export const naoPraQuem = [
  'Quer copiar a Marolada',
  'Espera viralizar com um vídeo por mês',
  'Não quer pagar nenhuma ferramenta',
  'Procura promessa de renda',
]

export const itensBasico = [
  'Guia completo do Método Marolada em PDF e Markdown',
  'Motor de roteiro fechado: uma situação, um lugar, até 3 personagens, 90 a 130 palavras contadas, 5 a 7 beats e punch de até 8 palavras',
  'Regra do reveal travado, com auditoria de spoiler em narração, HUD, legenda e capa',
  'Fórmula da palavra ou objeto nomeado e do CTA de uma palavra',
  'Banco com 30 ideias de episódio no formato',
  'Checklist de postagem: capa, legenda, horário e comentário fixado',
]
export const itensCompleto = [
  'Skill instalável do Claude com o motor de roteiro: você instala, pede o episódio e ele escreve dentro das regras',
  'Templates de prompt por segmento, com descrição fixa pra manter a cara do personagem',
  'Bíblia de personagem preenchível: identidade, elenco, objetos recorrentes e piadas da casa',
  'Estudo de caso com os números reais: o que funcionou, o que flopou, o que foi cortado e por quê',
  'Planilha simples de métricas com a decisão de repetir ou parar',
  'Atualizações do material por 12 meses',
]

export const comparativo: [string, boolean][] = [
  ['Guia do método', true],
  ['Motor de roteiro e reveal travado', true],
  ['30 ideias de episódio', true],
  ['Checklist de postagem', true],
  ['Skill do Claude', false],
  ['Templates de prompt', false],
  ['Bíblia de personagem', false],
  ['Estudo de caso e planilha', false],
  ['Atualizações por 12 meses', false],
]

export const faq = [
  { titulo: 'Preciso aparecer ou saber animar e editar?', texto: 'Não. Quem aparece é o personagem, e o método parte do zero em animação e edição.' },
  { titulo: 'Preciso pagar o Claude?', texto: `Dá pra começar no gratuito, que tem limite baixo. Pra postar todo dia, o plano pago é o caminho. Custo hoje: ${CUSTO_CLAUDE}.` },
  { titulo: 'Funciona no celular ou precisa de computador?', texto: `O roteiro, a leitura de métrica e a postagem dá pra fazer no celular. A parte de gerar e montar as cenas depende da ferramenta de vídeo que você usar: ${FERRAMENTA_VIDEO}.` },
  { titulo: 'Posso usar a Marolada nos meus vídeos?', texto: 'Não. Você aprende o sistema e cria o seu personagem. É isso que faz uma página crescer.' },
  { titulo: 'Quanto tempo leva um episódio?', texto: 'O roteiro sai em minutos com o motor. A produção varia com a ferramenta e com a sua prática, então não vou te prometer tempo mágico.' },
  { titulo: 'Serve pra outro nicho além de comédia chapada?', texto: 'Serve. O motor é de sketch com personagem fixo. O tema é seu.' },
  { titulo: 'Como recebo?', texto: 'Por e-mail, com acesso imediato depois da confirmação do pagamento. Dá pra pagar com Pix ou cartão.' },
  { titulo: 'E se eu não gostar?', texto: 'Você tem 7 dias de garantia. Pediu, recebe o reembolso total.' },
]
