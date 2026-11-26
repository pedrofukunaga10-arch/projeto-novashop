const usuarioCorreto = "robson@gmail.com";
const senhaCorreta = "123456";

const formulario = document.getElementById("formLogin");
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    mensagem.textContent = "";
    mensagem.style.color = "red";

    const valorEmail = email.value.trim();
    const valorSenha = senha.value;

    if (valorEmail === "" || valorSenha === "") {
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }

    if (!email.checkValidity()) {
        mensagem.textContent = "Digite um e-mail válido!";
        email.focus();
        return;
    }

    if (valorSenha.length < 6) {
        mensagem.textContent =
            "A senha deve ter pelo menos 6 caracteres!";
        senha.focus();
        return;
    }

    if (
        valorEmail === usuarioCorreto &&
        valorSenha === senhaCorreta
    ) {
        mensagem.style.color = "#16a34a";
        mensagem.textContent = "Login realizado com sucesso!";

        formulario.reset();
    } else {
        mensagem.textContent = "E-mail ou senha incorretos!";
        senha.focus();
    }
});

document.getElementById("recuperar").addEventListener("click", function(event) {
    event.preventDefault();
    alert("A recuperação de senha estará disponível em breve!");
});

document.getElementById("cadastrar").addEventListener("click", function(event) {
    event.preventDefault();
    alert("A página de cadastro estará disponível em breve!");
});