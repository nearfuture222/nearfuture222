document.addEventListener("DOMContentLoaded", () => {

    const filtro = document.getElementById("filtroarea");
    const pesquisa = document.getElementById("pesquisa");
    const cards = document.querySelectorAll(".cardpalestra");
    const nenhumaPalestra = document.getElementById("nenhumaPalestra");
    const contadorInscricoes = document.getElementById("contadorInscricoes");

    const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

    const chaveInscricoes = usuarioLogado
        ? `inscricoes_${usuarioLogado.email}`
        : null;

    let inscricoes = chaveInscricoes
        ? JSON.parse(localStorage.getItem(chaveInscricoes)) || []
        : [];

    let vagasPalestras =
        JSON.parse(localStorage.getItem("vagasPalestras")) || {};

    cards.forEach(card => {
        const titulo = card.querySelector("h3").textContent;
        const vagas = card.querySelector(".vagas strong");

        if (vagas && vagasPalestras[titulo] === undefined) {
            vagasPalestras[titulo] = Number(vagas.textContent);
        }
    });

    localStorage.setItem("vagasPalestras", JSON.stringify(vagasPalestras));

    function salvarDados() {
        if (chaveInscricoes) {
            localStorage.setItem(chaveInscricoes, JSON.stringify(inscricoes));
        }

        localStorage.setItem("vagasPalestras", JSON.stringify(vagasPalestras));
    }

    function atualizarContador() {
        if (contadorInscricoes) {
            contadorInscricoes.textContent = inscricoes.length;
        }
    }

    function atualizarCards() {

        cards.forEach(card => {

            const titulo = card.querySelector("h3").textContent;
            const botao = card.querySelector(".btninscrever");
            const vagasTexto = card.querySelector(".vagas strong");

            const inscrito = inscricoes.includes(titulo);
            const vagasRestantes = vagasPalestras[titulo];

            if (vagasTexto) {
                vagasTexto.textContent = vagasRestantes;
            }

            botao.disabled = false;
            botao.classList.remove("btncancelar");

            if (inscrito) {
                botao.textContent = "Cancelar inscrição";
                botao.classList.add("btncancelar");
            } else if (vagasRestantes <= 0) {
                botao.textContent = "Vagas esgotadas";
                botao.disabled = true;
            } else {
                botao.textContent = "Inscrever-se";
            }

        });

        atualizarContador();
    }

    function filtrarPalestras() {

        const areaSelecionada = filtro.value;
        const textoPesquisado = pesquisa.value.toLowerCase();

        let encontrou = false;

        cards.forEach(card => {

            const area = card.dataset.area;

            const titulo = card.querySelector("h3").textContent.toLowerCase();
            const palestrante = card.querySelector(".palestrante").textContent.toLowerCase();
            const descricao = card.querySelector(".descricao").textContent.toLowerCase();

            const combinaArea =
                areaSelecionada === "todas" || area === areaSelecionada;

            const combinaPesquisa =
                titulo.includes(textoPesquisado) ||
                palestrante.includes(textoPesquisado) ||
                descricao.includes(textoPesquisado);

            if (combinaArea && combinaPesquisa) {
                card.style.display = "flex";
                encontrou = true;
            } else {
                card.style.display = "none";
            }

        });

        if (nenhumaPalestra) {
            nenhumaPalestra.style.display = encontrou ? "none" : "block";
        }
    }

    cards.forEach(card => {

        const botao = card.querySelector(".btninscrever");

        botao.addEventListener("click", () => {

            if (!usuarioLogado) {
                alert("Você precisa fazer login para se inscrever em uma palestra.");
                window.location.href = "login.html";
                return;
            }

            const titulo = card.querySelector("h3").textContent;
            const inscrito = inscricoes.includes(titulo);

            if (inscrito) {

                inscricoes = inscricoes.filter(item => item !== titulo);
                vagasPalestras[titulo]++;

                alert("Inscrição cancelada com sucesso!");

            } else {

                if (vagasPalestras[titulo] <= 0) {
                    alert("Não há mais vagas disponíveis para esta palestra.");
                    return;
                }

                inscricoes.push(titulo);
                vagasPalestras[titulo]--;

                alert("Inscrição realizada com sucesso!");

            }

            salvarDados();
            atualizarCards();
            filtrarPalestras();

        });

    });

    filtro.addEventListener("change", filtrarPalestras);
    pesquisa.addEventListener("input", filtrarPalestras);

    atualizarCards();
    filtrarPalestras();

});