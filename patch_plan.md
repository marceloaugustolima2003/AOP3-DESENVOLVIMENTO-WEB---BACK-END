1. **Refatorar `openExportModal` em `app.js`**:
   - Adicionar uma variável global `currentExportContext` para rastrear de onde o modal foi aberto (ex: 'dashboard' ou 'dentista').
   - Modificar a função `openExportModal(context)` para aceitar o contexto.
   - Apenas validar `filterDentistaSelect.value` e mostrar erro se o `context` for `'dentista'`. Para `'dashboard'`, o modal deve abrir sem exigir um dentista selecionado.

2. **Atualizar os botões de exportação**:
   - Alterar o listener de `exportDashboardPdf` para chamar `openExportModal('dashboard')` em vez de `generateDashboardPDF()`.
   - Alterar o listener de `exportDentistaProducaoPdfBtn` para chamar `openExportModal('dentista')`.

3. **Atualizar as ações das opções do Modal**:
   - No clique de `exportOptionA` (Relatório do Mês Atual), verificar o `currentExportContext`. Se for `'dashboard'`, chamar `generateDashboardPDF()`. Se for `'dentista'`, chamar `generateProducaoDentistaPDF()`.
   - No clique de `searchCustomExportBtn` (Buscar no passo 2 de nota personalizada), adicionar uma verificação: se `filterDentistaSelect.value` estiver vazio, exibir um aviso (`showToast`) informando que é necessário selecionar um dentista na seção "Produção por Dentista" para gerar uma nota personalizada, evitando erros.

4. **Executar pre-commit instructions**:
   - Rodar as instruções de pre-commit para garantir que tudo está validado antes de fazer o commit.

5. **Commit e Submit**:
   - Submeter as alterações com uma mensagem descritiva (ex: "fix: open export modal on dashboard pdf export").
