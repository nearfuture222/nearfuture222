// API ViaCEP

const cep = document.getElementById("cep");

cep.addEventListener("blur", async () => {

const valor = cep.value.replace(/\D/g,'');

if(valor.length != 8) return;

const resposta = await fetch(`https://viacep.com.br/ws/${valor}/json/`);

const dados = await resposta.json();

if(dados.erro){

alert("CEP não encontrado.");

return;

}

document.getElementById("rua").value=dados.logradouro;

document.getElementById("bairro").value=dados.bairro;

document.getElementById("cidade").value=dados.localidade;

document.getElementById("estado").value=dados.uf;

});


// confirmação de senha

const form=document.getElementById("formCadastro");

form.addEventListener("submit",(e)=>{

const senha=document.getElementById("senha").value;

const confirmar=document.getElementById("confirmarSenha").value;

if(senha!==confirmar){

e.preventDefault();

alert("As senhas não coincidem.");

return;

}

alert("Cadastro realizado com sucesso!");

});