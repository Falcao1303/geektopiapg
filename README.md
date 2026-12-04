# Geektopia - Site oficial

Migracao do portal para React + Vite com visual moderno, interativo e responsivo.

## Stack

- React 18
- Vite 5
- CSS custom com identidade visual inspirada no banner
- Formspree para contato

## Desenvolvimento local

1. Instale dependencias:

```bash
npm install
```

2. Rode o ambiente local:

```bash
npm run dev
```

3. Build de producao:

```bash
npm run build
```

4. Preview do build:

```bash
npm run preview
```

## Estrutura principal

- `src/App.jsx`: layout, dados das edicoes, contador e interacoes
- `src/styles.css`: design system, componentes visuais e responsividade
- `public/_redirects`: fallback SPA para Netlify
- `netlify.toml`: configuracao de build/publicacao

## Deploy Netlify

O projeto ja esta pronto para deploy com:

- Build command: `npm run build`
- Publish directory: `dist`

## Conteúdo editável (Pages CMS)

Todo o conteúdo (evento atual, textos, edições, fotos, contato) fica em `src/content/site.json`.
Ele pode ser editado pelo painel em https://app.pagescms.org, configurado em `.pages.yml`.
Cada "Salvar" no painel vira um commit, e o Netlify publica sozinho em 1–2 minutos.

- Evento atual: depois da data de término o site entra sozinho no modo "pós-evento"
  (agradecimento, banner pós-evento e botão do Instagram no lugar do de ingressos).
- Fotos: enviadas pelo painel vão para `public/images/`. No build, `scripts/optimize-images.mjs`
  comprime as fotos grandes da cópia publicada (precisa do pacote `sharp`: `npm install -D sharp`).
- Cores e tipografia: variáveis CSS em `src/styles.css`.
