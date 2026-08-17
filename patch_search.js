const fs = require('fs');
let code = fs.readFileSync('/app/app.js', 'utf8');

const search = `    if (searchCustomExportBtn) {
        searchCustomExportBtn.addEventListener('click', () => {
            const start = customExportStartDate.value;
            const end = customExportEndDate.value;
            const selectedDentistaId = filterDentistaSelect.value;

            if (currentExportContext === 'dashboard' && !selectedDentistaId) {
                showToast('Selecione um dentista na seção "Produção por Dentista" para gerar uma nota.', 'error');
                return;
            }

            if (!start || !end) {
                showToast('Selecione as datas inicial e final.', 'error');
                return;
            }

            const dentista = (state.dentistas || []).find(d => d.id == selectedDentistaId);

            const startDate = new Date(start + "T00:00:00");
            const endDate = new Date(end + "T23:59:59");

            const producaoFiltrada = (state.producao || []).filter(p => {
                if (p.dentista != selectedDentistaId) return false;
                if (!p.data) return false;
                const dataProducao = new Date(p.data + "T00:00:00");
                return dataProducao >= startDate && dataProducao <= endDate;
            });

            producaoFiltrada.sort((a, b) => new Date(a.data) - new Date(b.data));

            renderCustomExportResults(producaoFiltrada, dentista);
            updateCustomExportTotal();
        });
    }`;

const replace = `    if (searchCustomExportBtn) {
        searchCustomExportBtn.addEventListener('click', () => {
            const start = customExportStartDate.value;
            const end = customExportEndDate.value;
            const selectedDentistaId = modalExportDentistaSelect ? modalExportDentistaSelect.value : 'todos';

            if (!start || !end) {
                showToast('Selecione as datas inicial e final.', 'error');
                return;
            }

            const dentista = (state.dentistas || []).find(d => d.id == selectedDentistaId);

            const startDate = new Date(start + "T00:00:00");
            const endDate = new Date(end + "T23:59:59");

            const producaoFiltrada = (state.producao || []).filter(p => {
                if (selectedDentistaId !== 'todos' && p.dentista != selectedDentistaId) return false;
                if (!p.data) return false;
                const dataProducao = new Date(p.data + "T00:00:00");
                return dataProducao >= startDate && dataProducao <= endDate;
            });

            producaoFiltrada.sort((a, b) => new Date(a.data) - new Date(b.data));

            renderCustomExportResults(producaoFiltrada, dentista || { nome: 'Todos' });
            updateCustomExportTotal();
        });
    }`;

if (code.includes(search)) {
    code = code.replace(search, replace);
    fs.writeFileSync('/app/app.js', code);
    console.log("Patched search successfully");
} else {
    console.log("Search string not found");
}
