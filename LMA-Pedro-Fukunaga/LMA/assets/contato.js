document.getElementById('form-contato').addEventListener('submit', function (event) {
  event.preventDefault();
  document.getElementById('retorno').textContent = 'Validação concluída! Esta é uma demonstração: nenhuma mensagem foi enviada.';
});
