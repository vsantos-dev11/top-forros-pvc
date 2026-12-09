# Top Forros PVC — Site institucional

Site da **Top Forros PVC** feito com **React 18 + TypeScript + CSS**, usando **Vite**.

---

## Estrutura do projeto

```
top-forros-pvc/
├── public/                     Arquivos servidos como estão
│   ├── favicon.svg             Ícone da aba (logo)
│   ├── projetos/               Fotos reais dos projetos
│   └── clientes/               Logos dos clientes (PNG transparente)
├── src/
│   ├── components/
│   │   ├── sections/           Seções da página, na ordem em que aparecem
│   │   │   ├── Header.tsx        Menu do topo + menu do celular
│   │   │   ├── Hero.tsx          Tela inicial com imagens alternando
│   │   │   ├── Diferenciais.tsx  "Por que nos escolher"
│   │   │   ├── Servicos.tsx      Cartões dos serviços
│   │   │   ├── Comparativo.tsx   Números, clientes e antes/depois
│   │   │   ├── Projetos.tsx      Galeria + foto ampliada
│   │   │   ├── Depoimentos.tsx   Avaliações dos clientes
│   │   │   ├── Sobre.tsx         Sobre a empresa
│   │   │   ├── Faq.tsx           Perguntas frequentes
│   │   │   ├── Cta.tsx           Faixa do WhatsApp (#contato)
│   │   │   └── Footer.tsx        Rodapé
│   │   └── ui/                 Peças reutilizáveis
│   │       ├── Logo.tsx  Icones.tsx  Scene.tsx  WhatsAppFloat.tsx
│   ├── data/
│   │   ├── config.ts           ★ Contatos: WhatsApp, telefone, Instagram, Google
│   │   └── content.ts          ★ Conteúdo: serviços, projetos, números, depoimentos, FAQ
│   ├── hooks/useReveal.ts      Animação de entrada
│   ├── lib/scene.ts            Ilustrações dos ambientes (usadas sem foto real)
│   ├── styles/global.css       Estilos e cores
│   ├── App.tsx                 Monta a página
│   └── main.tsx                Ponto de entrada
├── index.html
├── netlify.toml                Configuração de publicação no Netlify
├── package.json
├── tsconfig.json
└── vite.config.ts
```

> No dia a dia você só precisa mexer nos arquivos marcados com ★.

---

## Rodar no computador

Requisito: [Node.js](https://nodejs.org) 18 ou superior.

```bash
npm install       # instala as dependências (só na primeira vez)
npm run dev       # abre em http://localhost:5173
npm run build     # gera a versão final na pasta dist/
npm run typecheck # confere os tipos do TypeScript
```

---

## Publicar (hospedar)

### Opção A — Profissional: GitHub + Netlify (recomendado)

Cada alteração enviada ao GitHub é publicada sozinha.

1. Crie uma conta em [github.com](https://github.com) e um repositório novo, por exemplo `top-forros-pvc`.
2. Envie esta pasta para o repositório. Pelo site, use **Add file → Upload files** e arraste o conteúdo da pasta, menos `node_modules` e `dist`.
3. No [Netlify](https://app.netlify.com): **Add new site → Import an existing project → GitHub**, e escolha o repositório.
4. O Netlify lê o `netlify.toml` sozinho (build `npm run build`, pasta `dist`). Clique em **Deploy**.
5. Em **Site configuration → Change site name**, use `topforrospvc` → **https://topforrospvc.netlify.app**

### Opção B — Manual

1. Rode `npm install` e `npm run build`.
2. Arraste a pasta **`dist/`** em [app.netlify.com/drop](https://app.netlify.com/drop) (ou na aba **Deploys** do site).

### Domínio próprio (opcional)

Registre `topforrospvc.com.br` no [Registro.br](https://registro.br). No Netlify, vá em **Domain management → Add a domain** e copie os DNS indicados para o painel do Registro.br.

---

## Como editar

| Quero mudar… | Onde |
|---|---|
| WhatsApp, telefone, Instagram, região, link do Google | `src/data/config.ts` |
| Serviços, projetos, números, clientes | `src/data/content.ts` |
| Depoimentos, nota do Google, perguntas frequentes | `src/data/content.ts` |
| Cores e visual | `src/styles/global.css` (variáveis no início) |

### Fotos reais

- **Projetos:** coloque a foto em `public/projetos/` e, no projeto em `content.ts`, adicione `foto: '/projetos/nome-da-foto.jpg'`.
- **Clientes:** coloque a logo em `public/clientes/` e adicione `logo: '/clientes/nome.png'`. Ela aparece em branco automaticamente.

---

## Antes de publicar

Os dados abaixo ainda são **de exemplo** e precisam ser trocados pelos reais:

- [ ] Contatos em `config.ts`
- [ ] Números da empresa (`NUMS`)
- [ ] Clientes (`CLIENTES`)
- [ ] Depoimentos e nota do Google (`DEPOIMENTOS`, `NOTA_GOOGLE`)
- [ ] Respostas das perguntas frequentes (`FAQ`)
- [ ] Fotos reais dos projetos
