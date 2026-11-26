
/*
Descricao: Aula 15 - JavaScript aplicado a Formulários
nome_arquivo: script.js
nome_exercicio: Desafio - Formulário de Cadastro
nome_aluno: Pedro Fukunaga Silva Fernandes
email_aluno: pedro.fernandes5@portalsesisp.org.br
turma: 2°A EM
*/

function cadastrar(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const senha = document.getElementById("senha").value;

    const formulario = document.getElementById("formCadastro");
    const alerta = document.getElementById("alerta");

    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return false;
    }

    if (nome === "" || email === "" || telefone === "" || senha.length < 6) {
        alert("Preencha todos os campos corretamente.");
        return false;
    }

    alerta.textContent = "Cadastrado com sucesso, " + nome + "!";
    alerta.hidden = false;

    return false;
}
