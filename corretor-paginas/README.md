# Páginas por empreendimento

Worker `corretor-paginas`, na rota `corretor.sene.eco.br/*`. Cria `corretor.sene.eco.br/<nome>`
para cada empreendimento visível no painel e faz os cartões abrirem em outra aba.
O site no Cloudflare Pages não é alterado.

- Publicar: `npx wrangler deploy`
- Desligar (volta o pop-up): apague a rota `corretor.sene.eco.br/*` em Workers Routes, no painel da Cloudflare.
- Empreendimento novo ganha a página sozinho. Se o nome mudar, o endereço muda junto.
