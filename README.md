# lpnetpy — Portfólio

Site de portfólio pessoal de Luan Braune (Python, Dados & IA). Página única, estática,
sem frameworks: HTML5 + CSS3 + JavaScript vanilla.

## Estrutura

```
├── index.html      # Página única: estrutura semântica e conteúdo
├── css/style.css   # Design system: tokens, tipografia, animações, responsivo
├── js/head.js      # Fallback das animações
├── js/main.js      # Interações: reveals de scroll, nav, menu mobile
├── assets/fonts/   # Fontes locais e licenças
├── assets/img/     # Foto, screenshots, favicon e prévia de link
└── README.md       # Este arquivo
```

## Rodar localmente

É um site estático — basta abrir o `index.html` no navegador. Para um servidor
local (recomendado, evita qualquer restrição de arquivo local):

```powershell
# Com Python instalado. O --bind impede acesso por outros aparelhos da rede:
python -m http.server 8000 --bind 127.0.0.1
# Abra http://127.0.0.1:8000
```

## Segurança

- O `.gitignore` é uma lista de permissão: arquivo novo só sobe se for liberado nele
- Publique só com `git push`, nunca arrastando a pasta (isso ignora o `.gitignore`)
- A CSP bloqueia script inline, `style=` e qualquer recurso externo
- Não crie `.nojekyll`: sem ele, o Pages não serve pastas ocultas como `.claude/`

## Deploy grátis

O site usa GitHub Pages, no repositório público `lpnetpy.github.io`:

- Endereço: <https://lpnetpy.github.io/>
- Configuração: **Settings → Pages → Deploy from a branch → main / (root)**
- Cada push na `main` atualiza o site

## Acessibilidade e SEO já incluídos

- HTML semântico (`header`, `main`, `section`, `nav`, `footer`, headings hierárquicos)
- Skip link, foco visível, navegação por teclado no menu mobile (Escape fecha)
- `aria-label`/`aria-expanded` onde necessário; imagens com texto alternativo
- Contraste AA nas combinações de texto/fundo
- `prefers-reduced-motion` respeitado (animações desligam)
- Versão de impressão legível
- Meta tags de descrição e Open Graph com imagem; `lang="pt-BR"`
