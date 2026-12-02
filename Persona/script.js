const menuBtn = document.getElementById('menuBtn');
const menuNav = document.getElementById('menuNav');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    menuNav.classList.toggle('ativo');
  });
}

function filtrarEventos() {
  const regiao = document.getElementById('filtroRegiao').value;
  const preco = document.getElementById('filtroPreco').value;
  const data = document.getElementById('filtroData').value;

  const cards = document.querySelectorAll('.card-evento');
  let visiveis = 0;

  cards.forEach(card => {
    const cardRegiao = card.getAttribute('data-regiao');
    const cardPreco = card.getAttribute('data-preco');
    const cardData = card.getAttribute('data-data');

    const matchRegiao = (regiao === 'todos' || regiao === cardRegiao);
    const matchPreco = (preco === 'todos' || preco === cardPreco || (preco === 'ate30' && cardPreco === 'gratuito'));
    const matchData = (data === 'todos' || data === cardData);

    if (matchRegiao && matchPreco && matchData) {
      card.style.display = 'flex';
      visiveis++;
    } else {
      card.style.display = 'none';
    }
  });

  const msgVazia = document.getElementById('mensagemVazia');
  msgVazia.style.display = visiveis === 0 ? 'block' : 'none';
}

function salvarEvento(nomeEvento) {
  alert(` "${nomeEvento}" foi salvo na sua lista de lembretes do POA PRA TI!`);
}
