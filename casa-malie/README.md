# Casa Malie

Página de aluguel por temporada em `https://corretor.sene.eco.br/casa-malie/`.
Worker próprio (`casa-malie`), com os arquivos embutidos; não altera o restante do site.

- Publicar (só com ordem do dono): `npx wrangler deploy`, nesta pasta.
- Rotas `corretor.sene.eco.br/casa-malie` e `/casa-malie/*`: já criadas no Cloudflare.
  Se o token não puder gravar rotas, o `deploy` envia o código e acusa erro só nas rotas.
- Arquivo novo ou removido em `public/`: ajuste os imports em `worker.js`.
- WhatsApp das reservas: constante `WHATSAPP` em `public/casa-malie/site.js`.
- Tirar do ar: apague as duas rotas em Workers Routes, no painel da Cloudflare.
