# Studio Ponto Zero

Site institucional multipágina desenvolvido com Astro, em português do Brasil.

## Executar localmente

Requisitos: Node.js 22.23.4 ou superior e npm.

```bash
npm install
npm run dev
```

O comando de desenvolvimento prepara automaticamente os arquivos do site antes de iniciar o Astro.

## Gerar a versão de publicação

```bash
npm run build
npm run preview
```

O comando de build prepara os arquivos de origem e gera o site estático na pasta `dist/`.

## Publicar no Netlify

1. Entre no Netlify e escolha **Add new site → Import an existing project**.
2. Conecte o GitHub e selecione `brunowgiollo/studio-ponto-zero`.
3. O arquivo `netlify.toml` já define o comando `npm run build` e a pasta `dist`.
4. Confirme a publicação.

## Estrutura do projeto

O código-fonte Astro é empacotado em `.site-source/` e materializado pelo script `unpack.mjs` antes de executar ou compilar. Isso mantém o repositório leve e permite que o Netlify gere as páginas normalmente.

## Antes de colocar no domínio oficial

- Revise telefone, e-mail e redes sociais.
- Substitua as prévias ilustrativas do portfólio por imagens finais autorizadas dos projetos.
- Revise a política de privacidade caso sejam adicionados Analytics, pixels, CRM ou cookies.
- Confirme que o domínio e os dados de contato estão corretos.

O formulário de contato abre o WhatsApp com a mensagem preenchida; não há backend nem armazenamento de dados enviados.
