const fs = require('fs');
let code = fs.readFileSync('/app/app.js', 'utf8');
const search = `    if (exportOptionA) {
        exportOptionA.addEventListener('click', () => {
            closeExportModal();
            if (currentExportContext === 'dashboard') {
                generateDashboardPDF();
            } else {
                generateProducaoDentistaPDF();
            }
        });
    }`;
const replace = `    if (exportOptionA) {
        exportOptionA.addEventListener('click', () => {
            closeExportModal();
            switch(currentExportContext) {
                case 'dashboard':
                    generateDashboardPDF();
                    break;
                case 'producao':
                    generateProducaoPDF();
                    break;
                case 'resumo':
                    if (typeof generateResumoPDF === 'function') generateResumoPDF();
                    break;
                case 'dentista':
                    generateProducaoDentistaPDF();
                    break;
                case 'dentistas':
                    if (typeof generateDentistasPDF === 'function') generateDentistasPDF();
                    break;
                case 'analise':
                    if (typeof generateAnalisePDF === 'function') generateAnalisePDF();
                    break;
                default:
                    generateProducaoDentistaPDF();
            }
        });
    }`;
if (code.includes(search)) {
    code = code.replace(search, replace);
    fs.writeFileSync('/app/app.js', code);
    console.log("Patched successfully");
} else {
    console.log("Search string not found");
}
