const state = {
  score: {
    playerScore: 0,
    computerScore: 0,
    scoreBox: document.getElementById("score_points"),
  },
  cardsSprites: {
    avatar: document.getElementById("card-image"),
    name: document.getElementById("card-name"),
    type: document.getElementById("card-type"),
  },
  fieldCards: {
    player: document.getElementById("player-field-card"),
    computer: document.getElementById("computer-field-card"),
  },
  playerSides: {
    player1: "player-cards",
    player1Box: document.querySelector("#player-cards"),
    computer: "computer-cards",
    computerBox: document.querySelector("#computer-cards"),
  },
  actions: {
    button: document.getElementById("next-duel"),
  },
};

const pathImages = "./src/assets/icons/";
const CARDS_PER_PLAYER = 5;

const cardData = [
  {
    id: 0,
    name: "Blue Eyes White Dragon",
    type: "Paper",
    img: `${pathImages}dragon.png`,
    winOF: [1],
    loseOF: [2],
  },
  {
    id: 1,
    name: "Dark Magician",
    type: "Rock",
    img: `${pathImages}magician.png`,
    winOF: [2],
    loseOF: [0],
  },
  {
    id: 2,
    name: "Exodia",
    type: "Scissors",
    img: `${pathImages}exodia.png`,
    winOF: [0],
    loseOF: [1],
  },
];

// Sorteia um ID de carta
function getRandomCardId() {
  const randomIndex = Math.floor(Math.random() * cardData.length);
  return cardData[randomIndex].id;
}

// Cria imagem da carta (verso ou clicável se for do player)
function createCardImage(IdCard, fieldSide) {
  const cardImage = document.createElement("img");
  cardImage.setAttribute("height", "100px");
  cardImage.setAttribute("src", `${pathImages}card-back.png`);
  cardImage.setAttribute("data-id", IdCard);
  cardImage.classList.add("card");

  if (fieldSide === state.playerSides.player1) {
    // preview ao passar mouse
    cardImage.addEventListener("mouseover", () => {
      drawSelectCard(IdCard);
    });

    // clique joga a carta
    cardImage.addEventListener("click", () => {
      setCardsField(cardImage.getAttribute("data-id"));
    });
  }

  return cardImage;
}

// Joga a carta no campo
function setCardsField(cardId) {
  removeAllCardsImages();

  const computerCardId = getRandomCardId();

  state.fieldCards.player.style.display = "block";
  state.fieldCards.computer.style.display = "block";

  state.fieldCards.player.src = cardData[cardId].img;
  state.fieldCards.computer.src = cardData[computerCardId].img;

  const duelResults = checkDuelResults(cardId, computerCardId);

  updateScore();
  drawButton(duelResults);
}

// Lógica de vitória
function checkDuelResults(playerCardId, computerCardId) {
  let duelResults = "Empate";
  const playerCard = cardData[playerCardId];

  if (playerCard.winOF.includes(computerCardId)) {
    duelResults = "Ganhou";
    state.score.playerScore++;
    document.getElementById("win-sound").play(); // 🔥 efeito vitória
  } else if (playerCard.loseOF.includes(computerCardId)) {
    duelResults = "Perdeu";
    state.score.computerScore++;
    document.getElementById("lose-sound").play(); // 🔥 efeito derrota
  }

  return duelResults;
}

// Mostra botão de próximo duelo
function drawButton(text) {
  state.actions.button.innerText = `Resultado: ${text} (Próximo duelo)`;
  state.actions.button.style.display = "block";

  state.actions.button.onclick = () => {
    state.actions.button.style.display = "none";
    init();
  };
}

// Atualiza placar
function updateScore() {
  state.score.scoreBox.innerText = `Win: ${state.score.playerScore} | Lose: ${state.score.computerScore}`;
}

// Limpa cartas na tela
function removeAllCardsImages() {
  [state.playerSides.computerBox, state.playerSides.player1Box].forEach(
    (box) => {
      box.querySelectorAll("img").forEach((img) => img.remove());
    }
  );
}

// Mostra preview da carta
function drawSelectCard(index) {
  const card = cardData[index];
  state.cardsSprites.avatar.src = card.img;
  state.cardsSprites.name.innerText = card.name;
  state.cardsSprites.type.innerText = `Attribute: ${card.type}`;
}

// Desenha cartas na mão
function drawCards(cardNumbers, fieldSide) {
  for (let i = 0; i < cardNumbers; i++) {
    const radomIdCard = getRandomCardId();
    const cardImage = createCardImage(radomIdCard, fieldSide);
    document.getElementById(fieldSide).appendChild(cardImage);
  }
}

function playBackgroundMusic() {
  const music = document.getElementById("bg-music");
  music.volume = 0.3; // volume mais baixo
  music.play().catch(() => {
    console.log("Autoplay bloqueado. Música tocará após interação.");
  });
}

// Inicia jogo
function init() {
  removeAllCardsImages();
  drawCards(CARDS_PER_PLAYER, state.playerSides.player1);
  drawCards(CARDS_PER_PLAYER, state.playerSides.computer);

  // esconde cartas do campo até alguém jogar
  state.fieldCards.player.style.display = "none";
  state.fieldCards.computer.style.display = "none";
}

init();
