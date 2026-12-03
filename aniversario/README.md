# MBA IDA — Aniversário Ambiental Pro

Cópia da página principal com acabamento comemorativo: paleta dourada sobre verde escuro, confetes discretos, selo de aniversário e mensagens de celebração. Mantém o conteúdo acadêmico, os preços, o formulário e os links de checkout da página principal.

## Gerar e publicar

Execute `npm run build` na raiz do projeto. A versão de aniversário é incluída automaticamente em `dist/aniversario/`, ao lado da página principal e da versão Vitor.

Publique todo o conteúdo de `dist/` na pasta `/mba-ida/` do servidor, preservando as subpastas. O endereço será **https://www.ambientalpro.com.br/mba-ida/aniversario/**. O arquivo `index.html` permite acessar a pasta sem extensão HTML; `.htaccess` define o índice em hospedagens Apache.

Para gerar apenas esta campanha: `npm run build --prefix aniversario`.
