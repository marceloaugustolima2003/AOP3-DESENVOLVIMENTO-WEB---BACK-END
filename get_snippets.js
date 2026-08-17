const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const modalMatch = html.match(/<!-- EXPORT MODAL -->[\s\S]*?<!-- FIM EXPORT MODAL -->/);
console.log("--- HTML ---\n" + (modalMatch ? modalMatch[0] : ''));

const css = fs.readFileSync('styles.css', 'utf8');
const cssMatch = css.match(/\/\* --- NOVO MODAL DE EXPORTAÇÃO DE PDF --- \*\/[\s\S]*?\/\* --- FIM NOVO MODAL --- \*\//);
console.log("\n--- CSS ---\n" + (cssMatch ? cssMatch[0] : ''));

const js = fs.readFileSync('app.js', 'utf8');
const jsMatch = js.match(/\/\/ --- INÍCIO LÓGICA DO MODAL DE EXPORTAÇÃO PDF ---[\s\S]*?\/\/ --- FIM LÓGICA DO MODAL DE EXPORTAÇÃO PDF ---/);
console.log("\n--- JS ---\n" + (jsMatch ? jsMatch[0] : ''));
