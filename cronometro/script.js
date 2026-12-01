let tempoInicial;
let intervalo;
let pausado = false;
let tempoPausado = 0;
let paradas = [];

function iniciar() {
    if (intervalo) return;

    if (!pausado) {
        tempoInicial = new Date().getTime();
    } else {
        tempoInicial = new Date().getTime() - tempoPausado;
        pausado = false;
    }

    intervalo = setInterval(atualizar, 10);
}

function atualizar() {
    let agora = new Date().getTime();
    let tempo = agora - tempoInicial;

    let horas = Math.floor(tempo / 3600000);
    let minutos = Math.floor((tempo % 3600000) / 60000);
    let segundos = Math.floor((tempo % 60000) / 1000);

    document.getElementById("visor").innerText =
        String(horas).padStart(2, "0") + ":" +
        String(minutos).padStart(2, "0") + ":" +
        String(segundos).padStart(2, "0");
}

function pausar() {
    if (!intervalo) return;

    clearInterval(intervalo);
    intervalo = null;
    pausado = true;
    tempoPausado = new Date().getTime() - tempoInicial;

    paradas.push(document.getElementById("visor").innerText);
    mostrarParadas();
}

function parar() {
    clearInterval(intervalo);
    intervalo = null;
    pausado = false;
    tempoPausado = 0;

    document.getElementById("visor").innerText = "00:00:00";
}

function mostrarParadas() {
    let lista = document.getElementById("paradas");
    lista.innerHTML = "";

    paradas.forEach(function(tempo, indice) {
        let item = document.createElement("li");
        item.innerText = (indice + 1) + " - " + tempo;
        lista.appendChild(item);
    });
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") iniciar();

    if (event.key === " ") {
        event.preventDefault();
        pausar();
    }

    if (event.key === "Escape") parar();
});
