
// RN EM FOCO - JAVASCRIPT

// 1. MENU PARA CELULAR
const botaoMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

if (botaoMenu && menu) {
    botaoMenu.addEventListener('click', function () {
        menu.classList.toggle('aberto');
    });

    menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            menu.classList.remove('aberto');
        });
    });
}

// 2. PESQUISA DE DESTINOS
const campoPesquisa = document.querySelector('.pesquisa input');
const cartoes = document.querySelectorAll('.cartao');
const mensagemVazia = document.querySelector('#mensagem-vazia');

if (campoPesquisa) {
    campoPesquisa.addEventListener('input', function () {
        const pesquisa = campoPesquisa.value.toLowerCase().trim();
        let encontrados = 0;

        cartoes.forEach(function (cartao) {
            const conteudo = cartao.textContent.toLowerCase();

            if (conteudo.includes(pesquisa)) {
                cartao.style.display = '';
                encontrados++;
            } else {
                cartao.style.display = 'none';
            }
        });

        if (mensagemVazia) {
            mensagemVazia.style.display =
                encontrados === 0 ? 'block' : 'none';
        }
    });
}

// 3. BOTÕES DE DETALHES
const botoesDetalhes = document.querySelectorAll('.botao-detalhes');

botoesDetalhes.forEach(function (botao) {
    botao.addEventListener('click', function () {
        const cartao = botao.closest('.cartao');

        if (cartao) {
            const nome = cartao.querySelector('h3');
            const descricao = cartao.querySelector('p');

            if (nome && descricao) {
                alert(
                    nome.textContent + '\n\n' +
                    descricao.textContent
                );
            }
        }
    });
});

console.log('RN em Foco carregado com sucesso!');
