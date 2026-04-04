function buscarDados() {
  // 1. Instanciação do objeto
  const xhr = new XMLHttpRequest();
  const resultadoDiv = document.getElementById('resultado');
  
  resultadoDiv.innerHTML = 'Carregando...';

  // 2. Configuração (Método, URL, Assíncrono)
  xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts', true);

  // 3 e 4. Mapeamento de estado e processamento da resposta
  xhr.onreadystatechange = function() {
    // readyState 4 significa que a requisição terminou
    if (xhr.readyState === 4) {
      if (xhr.status === 200) {
        resultadoDiv.innerHTML = '<p style="color: green;">Produtos (dados) carregados com sucesso!</p>';
      } else {
        resultadoDiv.innerHTML = '<p style="color: red;">Ocorreu um erro ao carregar os dados.</p>';
      }
    }
  };

  // 5. Envio da requisição
  xhr.send();
}