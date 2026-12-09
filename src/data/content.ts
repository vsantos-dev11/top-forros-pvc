import type { SceneOpts } from '../lib/scene';

/* ===================================================================
   CONTEÚDO DO SITE — edite aqui textos, serviços, projetos e números.
   =================================================================== */

export interface Servico { id: string; t: string; d: string; s: string }
export interface Projeto { t: string; cat: string; s: SceneOpts; foto?: string }
export interface Numero { n: number; pre?: string; suf?: string; t: string; d: string }
export interface Cliente { n: string; d: string; m: string; w: number; x: number; logo?: string }

export interface LinkNav { href: string; label: string; soMobile?: boolean }

export const NAV: LinkNav[] = [
  { href: '#inicio', label: 'Início' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#duvidas', label: 'Dúvidas', soMobile: true },
  { href: '#contato', label: 'Contato' },
];

export const HERO_SLIDES = [
  { s: 'hero', t: 'Sala com forro PVC amadeirado' },
  { s: 'branco', t: 'Forro PVC branco com luz embutida' },
  { s: 'parede', t: 'Parede revestida em PVC' },
];

export const DIFERENCIAIS = [
  { t: 'Acabamento impecável', d: 'Juntas, cantos e linhas de luz perfeitos.' },
  { t: 'Prazo cumprido', d: 'Cronograma combinado antes de começar.' },
  { t: 'Bons materiais', d: 'Marcas reconhecidas, certas para cada ambiente.' },
  { t: 'Atendimento direto', d: 'Você fala com quem executa a obra.' },
];

export const PASSOS = [
  { t: 'Visita e medição', d: 'Sem custo' },
  { t: 'Orçamento claro', d: 'Tudo por escrito' },
  { t: 'Entrega limpa', d: 'Pronto para usar' },
];

/* Números da empresa — troque pelos números reais. */
export const NUMS: Numero[] = [
  {n:850,pre:'+',t:'Clientes atendidos',d:'Residências e empresas'},
  {n:1200,pre:'+',t:'Trabalhos realizados',d:'Do banheiro ao galpão'},
  {n:45000,pre:'+',suf:'m²',t:'De forro instalado',d:'Forros e paredes em PVC'},
  {n:12,t:'Anos de experiência',d:'No mercado da construção'}
];

/* Clientes atendidos — troque pelos reais. Para usar a logo de verdade,
   coloque o arquivo em /public/clientes e informe em "logo" (ex.: '/clientes/alvorada.png'). */
export const CLIENTES: Cliente[] = [
  {n:'Alvorada',d:'Construtora',m:'sun',w:700,x:125},
  {n:'casa&obra',d:'',m:'house',w:500,x:100},
  {n:'BOM PREÇO',d:'Supermercados',m:'circle',w:800,x:80},
  {n:'Clínica Vida',d:'',m:'cross',w:400,x:110},
  {n:'Trigo',d:'Padaria artesanal',m:'leaf',w:600,x:90},
  {n:'Serra Azul',d:'Hotel',m:'mount',w:500,x:120},
  {n:'Aprender',d:'Escola',m:'book',w:700,x:100},
  {n:'NORTE',d:'Imóveis',m:'tri',w:600,x:125}
];

/* Serviços: remova ou edite os itens. "s" é a ilustração usada (chave de SC). */
export const SERV: Servico[] = [
  {id:'reformas',t:'Reformas',d:'Troca de forros antigos e renovação de ambientes.',s:'reforma'},
  {id:'divisorias',t:'Divisórias em Forro PVC',d:'Separe ambientes de forma rápida e limpa.',s:'divisoria'},
  {id:'branco-amadeirado',t:'Forro PVC Branco/Amadeirado',d:'Acabamento liso ou com aparência de madeira.',s:'mix'},
  {id:'higienizacao',t:'Higienização Forro PVC',d:'Limpeza que devolve o brilho do forro.',s:'limpeza'},
  {id:'paredes',t:'Paredes em Forro PVC',d:'Revestimento prático, lavável e resistente.',s:'paredes'},
  {id:'personalizados',t:'Trabalhos personalizados',d:'Projetos sob medida realizados com Forro PVC.',s:'pers'}
];

export const PORT: Projeto[] = [
  {t:'Sala com forro amadeirado',cat:'branco-amadeirado',s:{c:'pvc',slat:'wood',wall:'#e7dfd5',floor:'wood',sofa:'#cbbfb1',art:true,vy:.58,spots:[[.3,.3],[.7,.3],[.3,.65],[.7,.65]]}},
  {t:'Varanda gourmet',cat:'reformas',s:{c:'pvc',slat:'wood',wall:'#ece7df',floor:'stone',win:'l',vx:.58,spots:[[.3,.3],[.3,.65],[.7,.3],[.7,.65]]}},
  {t:'Divisória para escritório',cat:'divisorias',s:{c:'pvc',slat:'white',part:true,wall:'#e3e5e5',floor:'dark',vx:.6,spots:[[.3,.2],[.7,.2]]}},
  {t:'Forro com rasgos de luz',cat:'personalizados',s:{c:'pvc',slat:'wood',slots:[.33,.67],wall:'#e9e2d8',floor:'stone',art:true,vy:.64}},
  {t:'Cozinha em PVC branco',cat:'branco-amadeirado',s:{c:'pvc',slat:'white',wall:'#eeebe6',floor:'stone',win:'r',spots:[[.5,.2],[.5,.45],[.5,.7]]}},
  {t:'Forro higienizado',cat:'higienizacao',s:{c:'pvc',slat:'white',shine:true,wall:'#e6e2dc',floor:'wood',win:'l',vx:.6,spots:[[.5,.3],[.5,.65]]}},
  {t:'Parede revestida em PVC',cat:'paredes',s:{c:'pvc',slat:'white',rip:'#efece8',wl:true,wall:'#ebe8e3',floor:'stone',vy:.62,spots:[[.5,.3],[.5,.65]]}},
  {t:'Banheiro reformado',cat:'reformas',s:{c:'pvc',slat:'white',wl:true,wall:'#e8e6e2',floor:'stone',spots:[[.5,.35]]}},
  {t:'Teto branco e amadeirado',cat:'personalizados',s:{c:'pvc',slat:'mix',n:34,wall:'#e8e1d8',floor:'wood',sofa:'#d6cbbd',vx:.42,spots:[[.25,.3],[.25,.7],[.75,.3],[.75,.7]]}},
  {t:'Área de serviço',cat:'reformas',s:{c:'pvc',slat:'white',wall:'#e9e6e1',floor:'stone',win:'r',vx:.45,spots:[[.5,.3],[.5,.65]]}},
  {t:'Sala comercial dividida',cat:'divisorias',s:{c:'pvc',slat:'white',part:true,wall:'#e7e4df',floor:'wood',vx:.58,spots:[[.3,.2],[.7,.2]]}},
  {t:'Corredor com forro amadeirado',cat:'branco-amadeirado',s:{c:'pvc',slat:'wood',n:20,wall:'#ebe5dc',floor:'stone',art:true,f:.28,spots:[[.5,.15],[.5,.4],[.5,.7]]}}
];
export const SC: Record<string, SceneOpts> = {
  hero:{c:'pvc',slat:'wood',n:30,wall:'#e9e1d7',floor:'wood',sofa:'#cfc3b5',art:true,win:'r',vx:.64,vy:.6,f:.34,spots:[[.3,.25],[.7,.25],[.3,.55],[.7,.55]]},
  branco:{c:'pvc',slat:'white',slots:[.5],wall:'#ebe8e3',floor:'stone',win:'l',vx:.42,spots:[[.25,.3],[.75,.3],[.25,.65],[.75,.65]]},
  parede:{c:'pvc',slat:'white',rip:'#b98e64',wl:true,wall:'#ebe8e3',floor:'wood',vx:.55,spots:[[.5,.3],[.5,.65]]},
  reforma:{c:'pvc',slat:'white',wall:'#e7e2dc',floor:'wood',sofa:'#cbbfb1',win:'r',spots:[[.5,.25],[.5,.55]]},
  divisoria:{c:'pvc',slat:'white',part:true,wall:'#e4e5e4',floor:'dark',vx:.62,spots:[[.3,.2],[.7,.2]]},
  mix:{c:'pvc',slat:'mix',wall:'#ebe6de',floor:'stone',win:'l',vx:.6,spots:[[.25,.35],[.75,.35],[.25,.7],[.75,.7]]},
  limpeza:{c:'pvc',slat:'white',shine:true,wall:'#e8e3dd',floor:'wood',spots:[[.5,.3],[.5,.65]]},
  paredes:{c:'pvc',slat:'white',rip:'#efece8',wl:true,wall:'#ebe8e3',floor:'stone',spots:[[.5,.3],[.5,.65]]},
  pers:{c:'pvc',slat:'wood',slots:[.33,.67],wall:'#e8e1d7',floor:'stone',art:true},
  depois:{c:'pvc',slat:'white',wall:'#e8e0d6',floor:'wood',sofa:'#cbbfb1',art:true,win:'l',vx:.55,vy:.6,f:.36,spots:[[.3,.25],[.7,.25],[.3,.6],[.7,.6]]},
  antes:{c:'raw',wall:'#c9c4bc',floor:'cement',win:'l',vx:.55,vy:.6,f:.36}
};

/* Projetos: para usar foto real, adicione foto: '/projetos/arquivo.jpg' (pasta /public). */

/* Ícones das logos de exemplo dos clientes */
export const MARCAS: Record<string, string> = {sun:'<circle cx="16" cy="16" r="6" fill="none" stroke="#fff" stroke-width="2"/><path d="M16 2v5M16 25v5M2 16h5M25 16h5M6 6l3.5 3.5M22.5 22.5L26 26M6 26l3.5-3.5M22.5 9.5L26 6" stroke="#fff" stroke-width="2"/>',
house:'<path d="M3 16L16 5l13 11M7 13v14h18V13" fill="none" stroke="#fff" stroke-width="2.2"/>',
circle:'<circle cx="16" cy="16" r="13" fill="#fff"/><circle cx="16" cy="16" r="6" fill="#810040"/>',
cross:'<path d="M12 3h8v9h9v8h-9v9h-8v-9H3v-8h9z" fill="none" stroke="#fff" stroke-width="2"/>',
leaf:'<path d="M5 27C5 12 14 5 28 4c0 14-8 23-23 23zM5 27L18 14" fill="none" stroke="#fff" stroke-width="2"/>',
mount:'<path d="M2 27L12 9l6 10 4-6 8 14z" fill="#fff"/>',
book:'<path d="M3 7c5-2 9-1 13 2 4-3 8-4 13-2v19c-5-2-9-1-13 2-4-3-8-4-13-2z" fill="none" stroke="#fff" stroke-width="2"/><path d="M16 9v19" stroke="#fff" stroke-width="2"/>',
tri:'<path d="M16 3l13 26H3z" fill="none" stroke="#fff" stroke-width="2.4"/>'};

/* Depoimentos — use somente depoimentos reais, com autorização dos clientes. */
export const DEPOIMENTOS = [
  { t: 'O forro amadeirado da sala ficou exatamente como imaginei. Equipe pontual e deixou tudo limpo.', n: 'Mariana S.', d: 'Forro PVC amadeirado' },
  { t: 'Fizeram a divisória do escritório em um dia. Acabamento muito bem feito e preço justo.', n: 'Ricardo A.', d: 'Divisória em PVC' },
  { t: 'Explicaram cada etapa da reforma e cumpriram o prazo combinado. Recomendo.', n: 'Juliana M.', d: 'Reforma' },
];
export const NOTA_GOOGLE = '4,9';

/* Perguntas frequentes — edite perguntas (q) e respostas (a). */
export const FAQ = [
  { q: 'Quanto custa o metro quadrado do forro PVC?', a: 'O valor depende do tipo de forro (branco ou amadeirado), da metragem e do acabamento escolhido. Fazemos a medição no local e passamos o orçamento detalhado, sem compromisso.' },
  { q: 'A visita para orçamento é cobrada?', a: 'Não. A visita técnica e a medição são gratuitas dentro da nossa região de atendimento.' },
  { q: 'Quanto tempo leva a instalação?', a: 'Um cômodo comum costuma ficar pronto em um dia. Ambientes maiores ou com detalhes personalizados podem levar mais; o prazo exato vem no orçamento.' },
  { q: 'Preciso tirar os móveis do lugar?', a: 'Não é necessário esvaziar o ambiente. Pedimos apenas para liberar o espaço de trabalho; nós protegemos o que fica no local e deixamos tudo limpo no final.' },
  { q: 'O serviço tem garantia?', a: 'Sim. Todos os serviços têm garantia de instalação, e o prazo vem descrito no orçamento.' },
  { q: 'Quais as formas de pagamento?', a: 'Aceitamos PIX, dinheiro e cartão de crédito com parcelamento. As condições são combinadas no orçamento.' },
  { q: 'Vocês atendem a minha cidade?', a: 'Atendemos São Paulo e a Grande SP. Mande seu bairro ou cidade pelo WhatsApp que confirmamos na hora.' },
  { q: 'O forro PVC pode ser usado em banheiro e área externa?', a: 'Sim. O PVC não absorve umidade, não mofa e é fácil de limpar, por isso é ótimo para banheiros, cozinhas, lavanderias e varandas.' },
];
