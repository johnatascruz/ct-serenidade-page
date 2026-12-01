# Centro Terapêutico Serenidade – Site de captação

Landing page estática (HTML, CSS e JavaScript puro, sem dependências) para captar contatos de famílias que buscam tratamento para dependência química, alcoolismo e saúde mental.

## Estrutura

```
.
├── index.html          # página principal
├── css/style.css       # estilos e paleta de cores (variáveis em :root)
├── js/main.js          # formulário (abre o WhatsApp) e carrossel de fotos
├── assets/
│   ├── favicon.svg
│   └── img/            # fotos do carrossel e do fundo
├── robots.txt
└── .nojekyll
```

## Como editar

- **WhatsApp:** procure por `5581999340004` em `index.html` e `js/main.js`.
- **Cores:** variáveis no início de `css/style.css` (`--green`, `--paper`, `--gold`, `--wa`...).
- **Fotos do carrossel:** troque os arquivos em `assets/img/` ou edite as tags `<img>` dentro de `#slider`.
- **Tempo do carrossel:** em `js/main.js`, altere `15000` (milissegundos).

## Testar localmente

Abra o `index.html` no navegador ou rode `python3 -m http.server 8000` e acesse http://localhost:8000.

## Publicar no GitHub Pages

1. Envie os arquivos para um repositório no GitHub.
2. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`.
3. O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

### Domínio próprio

1. Em **Settings → Pages → Custom domain**, informe o domínio (isso cria o arquivo `CNAME`) e marque **Enforce HTTPS**.
2. No provedor do domínio (ex.: Registro.br), crie os registros DNS:
   - domínio raiz (`seudominio.com.br`): quatro registros **A** para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`;
   - `www`: registro **CNAME** para `SEU-USUARIO.github.io`.
3. Aguarde a propagação do DNS (de minutos a algumas horas).

## Pendências antes de divulgar

- Endereço, CNPJ e responsável técnico no rodapé.
- Política de privacidade (LGPD), pois o formulário coleta nome e telefone.
- Fotos reais da estrutura do centro.
