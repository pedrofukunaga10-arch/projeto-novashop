
/*
Descricao: Aula 14 - CSS para Formulários
nome_arquivo: script.js
nome_exercicio: Desafio - CSS para Formulários
nome_aluno: Pedro Fukunaga Silva Fernandes
email_aluno: pedro.fernandes5@portalsesisp.org.br
turma: 2°A EM
*/

const campo02 = document.getElementById("campo02");
const botaoHabilitar = document.getElementById("botaoHabilitar");
const formulario = document.getElementById("formulario");
const mensagem = document.getElementById("mensagem");

// Habilita o campo 02 quando clicar no botão
botaoHabilitar.addEventListener("click", function() {
    campo02.disabled = false;
    campo02.focus();

    mensagem.textContent = "Campo 02 habilitado!";
});

// Desabilita o campo 02 quando ele perde o foco
campo02.addEventListener("blur", function() {
    campo02.disabled = true;

    mensagem.textContent = "Campo 02 desabilitado novamente.";
});

// Verifica o envio do formulário
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    mensagem.textContent = "Formulário preenchido corretamente!";
});
