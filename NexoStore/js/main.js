function comprar(produto) {
  alert("Você adicionou '" + produto + "' ao carrinho!");
}

const contatoForm = document.querySelector('form');
if (contatoForm) {
  contatoForm.addEventListener('submit', function (event) {
    event.preventDefault();
    alert('Obrigado pela mensagem! Em breve, retornaremos seu contato.');
    contatoForm.reset();
  });
}

function openCart(){
  alert('Seu carrinho está vazio.');
}
