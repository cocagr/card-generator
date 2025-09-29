function generateCard() {

  const palos = {
    1: { class: 'heart', symbol: '♥', name: 'Corazones' },
    2: { class: 'spade', symbol: '♠', name: 'Picas' },
    3: { class: 'club', symbol: '♣', name: 'Tréboles' },
    4: { class: 'diamond', symbol: '♦', name: 'Diamantes' }
  };

  const num = ['As', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jota', 'Reina', 'Rey'];

  const paloGen = Math.floor(Math.random() * 4) + 1;
  const numGen = Math.floor(Math.random() * 13);

  const paloF = palos[paloGen];
  const numF = num[numGen];

  const cardDiv = document.getElementById('card');

  cardDiv.className = 'card ' + paloF.class;

  cardDiv.innerHTML = `
    <div class="corner top-left"><span class="rank">${numF}</span><span class="suit"> ${paloF.symbol}</span></div>
    <div class="center">${paloF.symbol}</div>
    <div class="corner bottom-right"><span class="rank">${numF}</span><span class="suit"> ${paloF.symbol}</span></div>
  `;

}
