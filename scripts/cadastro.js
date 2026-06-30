const form = document.getElementById("formCadastro");

const nome = document.getElementById("nome");
const email = document.getElementById("email");
const telefone = document.getElementById("telefone");
const cep = document.getElementById("cep");

const rua = document.getElementById("rua");
const bairro = document.getElementById("bairro");
const cidade = document.getElementById("cidade");
const estado = document.getElementById("estado");

const senha = document.getElementById("senha");
const confirmarSenha = document.getElementById("confirmarSenha");

function setErro(input, mensagem){

    const erro = input.closest(".inps").querySelector(".erro");

    erro.textContent = mensagem;

    input.classList.add("inputErro");

}

function limparErro(input){

    const erro = input.closest(".inps").querySelector(".erro");

    erro.textContent = "";

    input.classList.remove("inputErro");

}

/*==========================
MÁSCARA TELEFONE
==========================*/

telefone.addEventListener("input",(e)=>{

    let valor = e.target.value.replace(/\D/g,"");

    if(valor.length>11)
        valor = valor.slice(0,11);

    if(valor.length<=10){

        valor = valor.replace(
            /(\d{2})(\d{4})(\d+)/,
            "($1) $2-$3"
        );

    }else{

        valor = valor.replace(
            /(\d{2})(\d{5})(\d+)/,
            "($1) $2-$3"
        );

    }

    e.target.value = valor;

});


/*==========================
MÁSCARA CEP
==========================*/

cep.addEventListener("input",(e)=>{

    let valor = e.target.value.replace(/\D/g,"");

    if(valor.length>8)
        valor = valor.slice(0,8);

    valor = valor.replace(
        /(\d{5})(\d+)/,
        "$1-$2"
    );

    e.target.value = valor;

});


/*==========================
API VIA CEP
==========================*/

cep.addEventListener("blur", async ()=>{

    let valor = cep.value.replace(/\D/g,"");

    if(valor.length!=8)
        return;

    try{

        const resposta = await fetch(
            `https://viacep.com.br/ws/${valor}/json/`
        );

        const dados = await resposta.json();

        if(dados.erro){

            alert("CEP não encontrado.");

            rua.value="";
            bairro.value="";
            cidade.value="";
            estado.value="";

            return;

        }

        rua.value=dados.logradouro;
        bairro.value=dados.bairro;
        cidade.value=dados.localidade;
        estado.value=dados.uf;

    }

    catch{

        alert("Erro ao consultar o CEP.");

    }

});


/*==========================
VALIDAÇÃO
==========================*/

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    let valido = true;


/*==================
NOME
==================*/

    if(nome.value.trim().length<3){

        setErro(nome,"Digite seu nome completo.");

        valido=false;

    }

    else if(!/^[A-Za-zÀ-ÿ\s]+$/.test(nome.value)){

        setErro(nome,"O nome deve conter apenas letras.");

        valido=false;

    }

    else{

        limparErro(nome);

    }


/*==================
EMAIL
==================*/

    const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailRegex.test(email.value)){

        setErro(email,"Digite um e-mail válido.");

        valido=false;

    }

    else{

        limparErro(email);

    }


/*==================
TELEFONE
==================*/

    if(
        telefone.value.replace(/\D/g,"").length<10
    ){

        setErro(
            telefone,
            "Digite um telefone válido."
        );

        valido=false;

    }

    else{

        limparErro(telefone);

    }


/*==================
CEP
==================*/

    if(cep.value.replace(/\D/g,"").length!=8){

        setErro(cep,"Digite um CEP válido.");

        valido=false;

    }

    else{

        limparErro(cep);

    }


/*==================
SENHA
==================*/

    const senhaRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    if(!senhaRegex.test(senha.value)){

        setErro(
            senha,
            "Senha fraca. Utilize letra maiúscula, minúscula, número e símbolo."
        );

        valido=false;

    }

    else{

        limparErro(senha);

    }


/*==================
CONFIRMAR SENHA
==================*/

    if(confirmarSenha.value===""){

        setErro(
            confirmarSenha,
            "Confirme sua senha."
        );

        valido=false;

    }

    else if(confirmarSenha.value!=senha.value){

        setErro(
            confirmarSenha,
            "As senhas não coincidem."
        );

        valido=false;

    }

    else{

        limparErro(confirmarSenha);

    }


/*==================
LOCAL STORAGE
==================*/

    if(valido){

        let usuarios =
        JSON.parse(localStorage.getItem("usuarios")) || [];

        const existe = usuarios.find(
            usuario => usuario.email === email.value
        );

        if(existe){

            alert("Já existe um cadastro com este e-mail.");

            return;

        }

        usuarios.push({

            nome:nome.value,

            email:email.value,

            telefone:telefone.value,

            cep:cep.value,

            rua:rua.value,

            bairro:bairro.value,

            cidade:cidade.value,

            estado:estado.value,

            senha:senha.value

        });

        localStorage.setItem(
            "usuarios",
            JSON.stringify(usuarios)
        );

        alert("Cadastro realizado com sucesso!");

        window.location.href="login.html";

    }

});

const toggleSenha = document.getElementById("toggleSenha");
const toggleConfirmar = document.getElementById("toggleConfirmar");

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

toggleConfirmar.addEventListener("click", () => {
    const icone = toggleConfirmar.querySelector("i");

    if (confirmarSenha.type === "password") {
        confirmarSenha.type = "text";
        icone.classList.replace("bi-eye", "bi-eye-slash");
    } else {
        confirmarSenha.type = "password";
        icone.classList.replace("bi-eye-slash", "bi-eye");
    }
});