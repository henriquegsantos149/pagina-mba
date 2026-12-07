# Matrícula — VSL do aniversário MBA IDA

Página em `/mba-ida/matricula/`, com identidade da campanha de 3 anos.

- Edite `config.js` para definir `videoUrl` (URL de incorporação do player ou arquivo MP4/WebM) e `checkoutUrl`.
- Enquanto os links estiverem vazios, o vídeo mostra um aviso de disponibilidade e o botão fica sem ação.
- Execute `npm run build` na raiz: o resultado é incluído em `dist/matricula/` junto das outras páginas.
- Para gerar apenas a VSL: `node scripts/build-matricula.mjs` na raiz.
- Publique o conteúdo da pasta principal `dist/` em `/mba-ida/`, preservando as subpastas.
