const contatoForm = document.querySelector('#contato-form');

contatoForm.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#contato-status').textContent = 'Mensagem enviada! Em breve, retornaremos seu contato.';
  contatoForm.reset();
});
