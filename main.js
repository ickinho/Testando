document.addEventListener('DOMContentLoaded', () => {
    // --- SELETORES DOS ELEMENTOS ---
    const personagens = document.getElementById('personagens');
    const todasAsCasas = document.querySelectorAll('.casa-tabuleiro');
    const btnAvancar = document.getElementById('btn-avancar');
    const displayLocal = document.getElementById('display-local');
    const modal = document.getElementById('modal-foto');
    const modalTitulo = document.getElementById('modal-titulo');

    // --- ESTADO DO JOGO ---
    let casaAtual = 0; // Começa em 0 (antes da primeira casa)

    // --- FUNÇÕES ---

    /**
     * Atualiza a interface (personagens, casas visitadas, texto)
     * com base no valor de 'casaAtual'.
     */
    function atualizarInterface() {
        // Move os personagens para a última casa visitada ou para o início
        if (casaAtual > 0) {
            const casaAnterior = todasAsCasas[casaAtual - 1];
            personagens.style.left = casaAnterior.dataset.x;
            personagens.style.top = casaAnterior.dataset.y;
        } else {
            // Posição inicial dos personagens (na nuvem)
            personagens.style.left = '10%';
            personagens.style.top = '10%';
        }

        // Marca todas as casas anteriores como visitadas
        todasAsCasas.forEach((casa, index) => {
            if (index < casaAtual) {
                casa.classList.add('visitado');
            }
        });

        // Verifica se o jogo acabou
        if (casaAtual >= todasAsCasas.length) {
            displayLocal.textContent = 'Parabéns, vocês completaram a aventura!';
            btnAvancar.textContent = 'Fim de Jogo!';
            btnAvancar.disabled = true;
        } else {
            // Atualiza o texto para o próximo destino
            const proximaCasa = todasAsCasas[casaAtual];
            displayLocal.textContent = `Próximo Destino: ${proximaCasa.dataset.nome}`;
            btnAvancar.disabled = false;
        }
    }

    /**
     * Carrega o progresso salvo no localStorage.
     */
    function carregarProgresso() {
        const progressoSalvo = localStorage.getItem('mapaAventuraCasaAtual');
        if (progressoSalvo) {
            casaAtual = parseInt(progressoSalvo, 10);
        }
        // Desativa a animação na hora de carregar para não ter movimentos estranhos
        personagens.style.transition = 'none';
        atualizarInterface();
        // Reativa a animação após um pequeno intervalo
        setTimeout(() => {
            personagens.style.transition = 'left 1.5s cubic-bezier(0.68, -0.55, 0.27, 1.55), top 1.5s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
        }, 100);
    }

    // --- EVENTOS ---

    // Evento de clique no botão de avançar
    btnAvancar.addEventListener('click', () => {
        if (casaAtual >= todasAsCasas.length) {
            return; // Não faz nada se o jogo já acabou
        }

        const casaAlvo = todasAsCasas[casaAtual];

        // 1. Move os personagens para a casa alvo
        personagens.style.left = casaAlvo.dataset.x;
        personagens.style.top = casaAlvo.dataset.y;

        // 2. Marca a casa como visitada
        casaAlvo.classList.add('visitado');
        
        // 3. Abre o modal para adicionar a foto (após a animação)
        setTimeout(() => {
            modalTitulo.textContent = `Recordação de: ${casaAlvo.dataset.nome}`;
            modal.classList.remove('escondido');
        }, 1600); // Espera 1.6s (duração da animação + um pouco)

        // 4. Avança o estado do jogo
        casaAtual++;

        // 5. Salva o novo estado no navegador
        localStorage.setItem('mapaAventuraCasaAtual', casaAtual);
        
        // 6. Atualiza a interface para mostrar o próximo destino
        atualizarInterface();
    });
    
    // Lógica do Modal (sem alterações)
    document.getElementById('btn-salvar-foto').addEventListener('click', () => {
        modal.classList.add('escondido');
    });

    // --- INICIALIZAÇÃO ---
    carregarProgresso();
});