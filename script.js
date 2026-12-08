// Relógio do cabeçalho
const relogio = document.getElementById('relogio');

function atualizarRelogio() {
    relogio.textContent = new Date().toLocaleTimeString('pt-BR');
}
atualizarRelogio();
setInterval(atualizarRelogio, 1000);

// Filtros
const chips = document.querySelectorAll('.chip');
const busca = document.getElementById('busca');
const setor = document.getElementById('setor');
const cards = document.querySelectorAll('.ativo-card');

function aplicarFiltros() {
    const texto = busca.value.trim().toLowerCase();
    const setorSel = setor.value;
    const estadoSel = document.querySelector('.chip.ativo').dataset.estado;

    cards.forEach(card => {
        const okTexto = card.dataset.busca.includes(texto);
        const okSetor = setorSel === 'todos' || card.dataset.setor === setorSel;
        const okEstado = estadoSel === 'todos' || card.dataset.estado === estadoSel;
        card.classList.toggle('escondido', !(okTexto && okSetor && okEstado));
    });
}

chips.forEach(chip => {
    chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('ativo'));
        chip.classList.add('ativo');
        aplicarFiltros();
    });
});

busca.addEventListener('input', aplicarFiltros);
setor.addEventListener('change', aplicarFiltros);

document.getElementById('limpar').addEventListener('click', () => {
    busca.value = '';
    setor.selectedIndex = 0;
    chips.forEach(c => c.classList.remove('ativo'));
    chips[0].classList.add('ativo');
    aplicarFiltros();
});