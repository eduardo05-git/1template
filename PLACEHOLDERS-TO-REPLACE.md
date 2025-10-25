# Placeholders and Content to Replace (Action Items)

Data: October 23, 2025

Este arquivo lista todos os locais no projeto que contêm placeholders, textos de demonstração, e endereços de e-mail fictícios que devem ser substituídos antes do envio final.

---

## Itens encontrados e recomendação

1. `contact.html`
   - Linha: contato de suporte
   - Atual: `<a href="mailto:support@example.com">support@example.com</a>`
   - Recomendo substituir por: seu e-mail real de suporte (ex: `support@seusite.com`).

2. `index.html`
   - Linhas com "To transfer your membership..."
   - Atual: `support@example.com`
   - Recomendo substituir por: e-mail real de suporte; ou apontar para sistema de suporte/FAQ.

3. `privacy.html`
   - `p.last-updated` atualizada para "October 23, 2025" (feito automaticamente).
   - Existe um parágrafo marcado como: `[REPLACE BEFORE PUBLISH] Demo Notice:`
   - Ação: substituir todo o conteúdo do Privacy Policy por sua política real. O texto atual é apenas um placeholder para submissão.

4. `terms.html`
   - `p.last-updated` atualizada para "October 23, 2025" (feito automaticamente).
   - Parágrafo marcado como: `[REPLACE BEFORE PUBLISH] Demo Notice:`
   - Ação: substituir pelo texto legal final dos Terms of Service.

5. `assets/images/placeholder.txt`
   - Contém aviso que imagens são de demonstração. Se você substituir imagens, atualize ou remova esse arquivo.

6. Inputs e exemplos em forms
   - Exemplos como `john@example.com` em `contact.html` e placeholder text nas forms. Esses podem permanecer como exemplos, mas verifique se a validação do formulário e o endpoint de envio estão configurados.

7. `INSTALLATION.md`
   - Linha que contém "Contact emails changed from placeholders" — verifique se documenta corretamente o e-mail final.

---

## Como proceder (sugestão)

- Reunir os textos finais de `privacy` e `terms` (arquivos .docx ou texto). Substituir o conteúdo completo nos respectivos HTML ou apontar para páginas dedicadas.
- Fornecer o e-mail oficial de suporte para substituir `support@example.com` (eu faço a troca automática).
- Se preferir nao expor e-mail no HTML, podemos substituir pelo link `mailto:` que abre um formulário de contato ou usar `support@seusite.com`.
- Após substituição, recomendo rodar QA e validação HTML/CSS para garantir que nenhuma tag foi acidentalmente quebrada.

## Amostras geradas automaticamente

Criei arquivos de amostra para facilitar a revisão e submissão de demo:

- `privacy-sample.html` — versão de exemplo do Privacy Policy (EXAMPLE — substituir por versão legal final).
- `terms-sample.html` — versão de exemplo do Terms of Service (EXAMPLE — substituir por versão legal final).

As páginas principais `privacy.html` e `terms.html` continuam com o aviso `[REPLACE BEFORE PUBLISH]`. Use as amostras para revisar aparência e formatação antes de aplicar o texto final do cliente.

---

Se quiser, eu já aplico as mudanças que sugeri (por exemplo substituir `support@example.com` pelo seu e-mail real) — me diga o e-mail exato ou confirme que quer mantê-lo como placeholder.