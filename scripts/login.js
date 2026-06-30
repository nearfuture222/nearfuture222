const form = document.getElementById("formLogin");

const email = document.getElementById("email");
const senha = document.getElementById("senha");
const toggleSenha = document.getElementById("toggleSenha");

function setErro(input, mensagem) {
    const erro = input.closest(".inps").querySelector(".erro");
    erro.textContent = mensagem;
    input.classList.add("inputErro");
}

function limparErro(input) {
    const erro = input.closest(".inps").querySelector(".erro");
    erro.textContent = "";
    input.classList.remove("inputErro");
}

toggleSenha.addEventListener("click", () => {
    const icone = toggleSenha.querySelector("i");

    if (senha.type === "password") {
        senha.type = "text";
        icone.classList.replace("bi-eye", "bi-eye-slash");
    } else {
        senha.type = "password";
        icone.classList.replace("bi-eye-slash", "bi-eye");
    }
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valido = true;

    if (email.value.trim() === "") {
        setErro(email, "Digite seu e-mail.");
        valido = false;
    } else {
        limparErro(email);
    }

    if (senha.value === "") {
        setErro(senha, "Digite sua senha.");
        valido = false;
    } else {
        limparErro(senha);
    }

    if (!valido) return;

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuario = usuarios.find(u =>
        u.email === email.value &&
        u.senha === senha.value
    );

    if (!usuario) {
        setErro(senha, "E-mail ou senha incorretos.");
        return;
    }

    localStorage.setItem("usuarioLogado", JSON.stringify(usuario));

    alert("Login realizado com sucesso!");

    window.location.href = "index.html";
});