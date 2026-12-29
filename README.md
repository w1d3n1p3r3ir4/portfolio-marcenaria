# Portfólio Interativo — Marcenaria & Interiores Sob Medida

Site interativo híbrido combinando **galeria escura 3D** (com fundo facetado, filtros e carrossel 3D horizontal), **páginas de case editoriais claras** e um **catálogo completo de 95 madeiras e MDFs** organizados por fabricante com modelos de móveis aplicados, amostras de textura em alta definição e conceitos.

## Estrutura do Projeto

- `index.html` — Estrutura semântica (galeria 3D, carrossel, case editorial, catálogo por fabricante, menu fullscreen, modal detalhado e botão flutuante do WhatsApp)
- `styles.css` — Design system responsivo (modo escuro 3D + modo editorial claro)
- `app.js` — Motor interativo (fundo facetado em canvas, cristal 3D no menu, áudio ambiente sintetizado, roteamento SPA, lightbox/modal de materiais e link dinâmico do WhatsApp)
- `catalog-data.js` — Dados dos 95 padrões de madeira (**Guararapes**, **Berneck**, **Arauco**, **Eucatex MDF** e **Ripado Eucatex**)
- `assets/` — Fotografias dos projetos, amostras HD das madeiras (`assets/woods/`) e fotos HD dos móveis aplicados (`assets/furniture/`)

## Como Personalizar

Edite o objeto `SITE_CONFIG` no topo do arquivo `app.js`:

- `brand`: Nome da sua marcenaria/estúdio
- `whatsapp` e `whatsappNumber`: Seu telefone e número no formato `55 + DDD + número`
- `email` e `instagram`: Seus contatos

## Como Executar Localmente

Basta servir a pasta com qualquer servidor estático, por exemplo:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.
