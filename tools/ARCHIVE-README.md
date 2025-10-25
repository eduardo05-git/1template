Arquivamento de ferramentas e previews
=====================================

O diretório `tools/archives/` contém arquivos removidos do diretório principal para manter o repositório leve
para submissão (ThemeForest). Este arquivo explica o conteúdo e como restaurar os arquivos, caso necessário.

Conteúdo do ZIP gerado: `tools-and-previews.zip`
- todo o conteúdo original de `tools/` EXCETO `qa-playwright.js` (o utilitário de smoke QA foi preservado)
- todos os screenshots de QA encontrados em `assets/images/previews/` cujo nome começa com `qa` (ex.: `qa-*.png`)

Por que arquivar
- Reduz o tamanho do repositório final para submissão
- Remove ruído (relatórios, logs e scripts auxiliares) que não são necessários para o pacote do tema

Como restaurar
1. Extraia `tools/archives/tools-and-previews.zip` na raiz do projeto.
   - No PowerShell: Expand-Archive -Path tools\archives\tools-and-previews.zip -DestinationPath . -Force
2. Os arquivos originais serão restaurados para `tools/` e `assets/images/previews/`.

Observações
- O arquivo `tools/qa-playwright.js` foi mantido no repositório (é o script mínimo de QA). Se desejar que eu mantenha
  outros scripts (ex.: `optimize-images.py`), eu os preservo antes de arquivar — informe-me.

Contato
- Se precisar restaurar algo e preferir que eu execute o procedimento, diga "restaura arquivos arquivados".
