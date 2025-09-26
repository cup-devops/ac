let jogoAtivo = false;
let pronto = false;
let placar1 = 0;
let placar2 = 0;

const campo = document.getElementById("campo");
const iniciar = document.getElementById("iniciar");
const j1 = document.getElementById("jogador1");
const j2 = document.getElementById("jogador2");
const placar1Span = document.getElementById("placar1");
const placar2Span = document.getElementById("placar2");

iniciar.onclick = () => {
  if (jogoAtivo);
  jogoAtivo = true;
  pronto = false;
  campo.style.background = "gray";
  campo.innerText = "espere";

  const atraso = Math.floor(Math.random() * 3000) + 2000; 

  setTimeout(() => {
    campo.style.background = "green";
    campo.innerText = "CLIQUE";
    pronto = true;
  }, atraso);
};

j1.onclick = () => {
  if (pronto) {
    placar1++;
    placar1Span.innerText = placar1;
    campo.innerText = "jogador 1 venceu!";
    finalizar();
  } 
};

j2.onclick = () => {
  if (pronto) {
    placar2++;
    placar2Span.innerText = placar2;
    campo.innerText = "jogador 2 venceu!";
    finalizar();
  }
};

function finalizar() {
  jogoAtivo = false;
  pronto = false;
  campo.style.background = "gray";
}
