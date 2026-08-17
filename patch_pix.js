const fs = require('fs');
let code = fs.readFileSync('/app/app.js', 'utf8');

const search = `    if (generateCustomPixBtn) {
        generateCustomPixBtn.addEventListener('click', () => {
            const selectedDentistaId = filterDentistaSelect.value;
            const dentista = (state.dentistas || []).find(d => d.id == selectedDentistaId);`;

const replace = `    if (generateCustomPixBtn) {
        generateCustomPixBtn.addEventListener('click', () => {
            const selectedDentistaId = modalExportDentistaSelect ? modalExportDentistaSelect.value : 'todos';
            const dentista = (state.dentistas || []).find(d => d.id == selectedDentistaId) || { nome: 'Diversos', dentes: [] };`;

if (code.includes(search)) {
    code = code.replace(search, replace);
    fs.writeFileSync('/app/app.js', code);
    console.log("Patched pix successfully");
} else {
    console.log("Search string not found");
}
