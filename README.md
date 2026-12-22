# Centro Terapêutico Serenidade – Site de captação

Site estático (HTML, CSS e JavaScript puro, sem dependências) para captar contatos de famílias que buscam tratamento para dependência química, alcoolismo e saúde mental.

## Estrutura

```
.
├── index.html                   # página principal
├── politica-privacidade.html    # Política de Privacidade (LGPD)
├── css/style.css                # estilos e paleta de cores (variáveis em :root)
├── js/main.js                   # formulário, carrossel e botão de tema
├── assets/
│   ├── logo.png  favicon.png
│   └── img/                     # fotos do carrossel e do fundo
├── integracoes/
│   └── google-apps-script.gs    # recebe os contatos e grava na planilha
├── CNAME                        # domínio próprio (GitHub Pages)
├── robots.txt  sitemap.xml  .nojekyll
└── README.md
```

## Como editar

- **WhatsApp:** `WHATSAPP` no início de `js/main.js` e os links `wa.me` em `index.html`.
- **Cores:** variáveis no início de `css/style.css`. Paleta: `#7B9669`, `#E6E6E6` e `#41503C`.
- **Fotos do carrossel:** troque os arquivos em `assets/img/` ou edite as tags `<img>` dentro de `#slider`.
- **Tempo do carrossel:** em `js/main.js`, altere `15000` (milissegundos).
- **Endereço e mapa:** seção `#localizacao` e rodapé em `index.html`.

## Receber os contatos em uma planilha (gratuito)

Por padrão, o formulário abre o WhatsApp com a mensagem pronta. Para **também guardar cada contato numa planilha do Google** (conta do próprio centro, sem custo):

1. Entre no Google com a conta do centro e crie uma planilha em branco, por exemplo "Leads Serenidade".
2. Na planilha, abra **Extensões → Apps Script**. Apague o código que aparece e cole o conteúdo de `integracoes/google-apps-script.gs`. Se quiser receber um aviso por e-mail a cada contato, escreva o e-mail em `NOTIFY_EMAIL`. Salve.
3. Clique em **Implantar → Nova implantação**. Em *Selecionar tipo*, escolha **App da Web** e configure:
   - *Executar como*: **Eu**;
   - *Quem pode acessar*: **Qualquer pessoa**.
4. Clique em **Implantar**, autorize o acesso quando o Google pedir e **copie o URL do app da Web** (termina em `/exec`).
5. Em `js/main.js`, cole esse URL em `LEAD_ENDPOINT` e envie a alteração ao GitHub.
6. Teste enviando o formulário: uma nova linha deve aparecer na aba **Leads**.

Se alterar o código do script depois, crie uma **nova versão** em *Implantar → Gerenciar implantações*.

### Cuidados com os dados (LGPD)

- Mantenha a planilha **privada**, compartilhada só com quem atende os contatos, e ative a **verificação em duas etapas** na conta Google.
- Os contatos podem conter informações sobre saúde: não compartilhe a planilha por link aberto.
- A política prevê eliminar os contatos sem atendimento após 12 meses. Revise a planilha periodicamente.
- Defina quem é o encarregado de dados e, se possível, inclua um e-mail de contato na seção 1 de `politica-privacidade.html`. Recomenda-se que um advogado revise a política.

## Testar localmente

Rode `python3 -m http.server 8000` na pasta do projeto e acesse http://localhost:8000. (Algumas imagens do logotipo só aparecem por servidor, não ao abrir o arquivo direto.)

## Publicar no GitHub Pages

1. Envie os arquivos para um repositório público no GitHub.
2. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`.
3. O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

### Domínio próprio

1. Em **Settings → Pages → Custom domain**, informe o domínio e marque **Enforce HTTPS**. O arquivo `CNAME` deste projeto já indica `serenidadect.com.br`; troque o conteúdo dele se o domínio for outro.
2. No provedor do domínio (ex.: Registro.br), crie os registros DNS:
   - domínio raiz: quatro registros **A** para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`;
   - `www`: registro **CNAME** para `SEU-USUARIO.github.io`.
3. Aguarde a propagação do DNS (de minutos a algumas horas).
