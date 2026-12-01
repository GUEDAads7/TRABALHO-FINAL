const timeDisplay = document.querySelector("#time");
const lapsList = document.querySelector("#laps");

let inicio = null;       // Horário em que a contagem começou (Date.now()).
let tempoAcumulado = 0;  // Tempo guardado antes de uma pausa.
let intervalo = null;
let rodando = false;

function formatar(ms) {
  const totalSegundos = Math.floor(ms / 1000);
  const horas = String(Math.floor(totalSegundos / 3600)).padStart(2, "0");
  const minutos = String(Math.floor((totalSegundos % 3600) / 60)).padStart(2, "0");
  const segundos = String(totalSegundos % 60).padStart(2, "0");
  return `${horas}:${minutos}:${segundos}`;
}

function atualizar() {
  const decorrido = rodando ? tempoAcumulado + (Date.now() - inicio) : tempoAcumulado;
  timeDisplay.textContent = formatar(decorrido);
}

function iniciar() {
  if (rodando) return;
  inicio = Date.now();
  rodando = true;
  intervalo = setInterval(atualizar, 200);
}

function pausar() {
  if (!rodando) return;
  tempoAcumulado += Date.now() - inicio;
  rodando = false;
  clearInterval(intervalo);
  atualizar();
}

function zerar() {
  pausar();
  tempoAcumulado = 0;
  timeDisplay.textContent = "00:00:00";
  lapsList.innerHTML = "";
}

function registrarPausa() {
  // Registra o tempo atual na lista, sem interromper o cronômetro.
  const decorrido = rodando ? tempoAcumulado + (Date.now() - inicio) : tempoAcumulado;
  const item = document.createElement("li");
  item.textContent = formatar(decorrido);
  lapsList.appendChild(item);
}

document.querySelector("#start").addEventListener("click", iniciar);
document.querySelector("#pause").addEventListener("click", pausar);
document.querySelector("#stop").addEventListener("click", zerar);
document.querySelector("#lap").addEventListener("click", registrarPausa);

document.addEventListener("keydown", (event) => {
  if (event.target.tagName === "INPUT") return;
  if (event.code === "Space") {
    event.preventDefault();
    rodando ? pausar() : iniciar();
  } else if (event.key.toLowerCase() === "p") {
    registrarPausa();
  } else if (event.key.toLowerCase() === "r") {
    zerar();
  }
});
