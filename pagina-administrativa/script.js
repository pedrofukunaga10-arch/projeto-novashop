
/*
Turma: 2°A
email_aluno: pedro.fernandes5@portalsesisp.org.br
Nome: Pedro Fukunaga Silva Fernandes
Atividade: Aula 16 - Integração de Componentes de Interface
*/

let formulario = document.getElementById("formAluno");
let campoNome = document.getElementById("nome");
let campoEmail = document.getElementById("email");
let campoTurma = document.getElementById("turma");
let listaAlunos = document.getElementById("listaAlunos");
let mensagem = document.getElementById("mensagem");
let botaoNovo = document.getElementById("botaoNovo");

let linhaSelecionada = null;

// Carrega os dados da linha escolhida no formulário
listaAlunos.addEventListener("click", function(event) {
    let linha = event.target.closest("tr");

    if (linha === null) {
        return;
    }

    if (event.target.tagName === "BUTTON") {
        linha = event.target.closest("tr");
    }

    linhaSelecionada = linha;

    let linhas = listaAlunos.querySelectorAll("tr");

    linhas.forEach(function(item) {
        item.classList.remove("selecionado");
    });

    linha.classList.add("selecionado");

    campoNome.value = linha.cells[0].textContent;
    campoEmail.value = linha.cells[1].textContent;
    campoTurma.value = linha.cells[2].textContent;

    mensagem.textContent = "Dados carregados para edição.";
});

// Salva um novo aluno ou atualiza o aluno selecionado
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = campoNome.value.trim();
    let email = campoEmail.value.trim();
    let turma = campoTurma.value;

    if (nome === "" || email === "" || turma === "") {
        mensagem.textContent = "Preencha todos os campos.";
        return;
    }

    if (linhaSelecionada !== null) {
        linhaSelecionada.cells[0].textContent = nome;
        linhaSelecionada.cells[1].textContent = email;
        linhaSelecionada.cells[2].textContent = turma;

        mensagem.textContent = "Aluno atualizado com sucesso!";
    } else {
        let novaLinha = listaAlunos.insertRow();

        novaLinha.insertCell(0).textContent = nome;
        novaLinha.insertCell(1).textContent = email;
        novaLinha.insertCell(2).textContent = turma;

        let celulaBotao = novaLinha.insertCell(3);
        let botao = document.createElement("button");

        botao.type = "button";
        botao.textContent = "Editar";
        botao.className = "editar";

        celulaBotao.appendChild(botao);

        mensagem.textContent = "Aluno cadastrado com sucesso!";
    }

    limparFormulario();
});

// Prepara o formulário para um novo cadastro
botaoNovo.addEventListener("click", function() {
    limparFormulario();
    mensagem.textContent = "Pronto para cadastrar um novo aluno.";
});

// Limpa os campos e desmarca a linha selecionada
function limparFormulario() {
    formulario.reset();

    if (linhaSelecionada !== null) {
        linhaSelecionada.classList.remove("selecionado");
    }

    linhaSelecionada = null;
}
