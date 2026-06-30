document.addEventListener("DOMContentLoaded",()=>{

    const usuario =
    JSON.parse(localStorage.getItem("usuarioLogado"));

    const botoes =
    document.getElementById("botoesLogin");

    const areaUsuario =
    document.getElementById("usuarioLogado");

    const nome =
    document.getElementById("nomeUsuario");

    const btnSair =
    document.getElementById("btnSair");

    if(usuario){

        botoes.style.display="none";

        areaUsuario.style.display="flex";

        nome.textContent=usuario.nome;

    }

    btnSair.addEventListener("click",()=>{

        localStorage.removeItem("usuarioLogado");

        location.reload();

    });

});