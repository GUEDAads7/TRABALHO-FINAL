
class Nota {
  constructor(id, titulo, texto) {
    this.id = id;
    this.titulo = titulo;
    this.texto = texto;
  }
}


const listaNotas = document.getElementById("listaNotas");
const campoTitulo = document.getElementById("campoTitulo");
const campoTexto = document.getElementById("campoTexto");
const botaoNova = document.getElementById("botaoNova");
const botaoSalvar = document.getElementById("botaoSalvar");
const botaoExcluir = document.getElementById("botaoExcluir");
const mensagem = document.getElementById("mensagem");


let notas = [];


let notaAberta = null;


function carregarNotas() {
  const salvo = localStorage.getItem("notas");

  if (salvo) {
    notas = JSON.parse(salvo); // para ler
  } else {
    notas = [];
  }
}

// gravar no localStorage
function salvarNoStorage() {
  localStorage.setItem("notas", JSON.stringify(notas));
}


function mostrarLista() {
  listaNotas.innerHTML = "";

  if (notas.length === 0) {
    listaNotas.innerHTML = "<p class='vazio'>Nenhuma nota ainda.</p>";
    return;
  }

  for (const nota of notas) {
    const item = document.createElement("div");
    item.className = "item";
    item.textContent = nota.titulo;

    
    if (nota.id === notaAberta) {
      item.classList.add("ativa");
    }

    
    item.addEventListener("click", function () {
      abrirNota(nota.id);
    });

    listaNotas.appendChild(item);
  }
}


function abrirNota(id) {
  const nota = notas.find(function (n) {
    return n.id === id;
  });

  notaAberta = nota.id;
  campoTitulo.value = nota.titulo;
  campoTexto.value = nota.texto;
  mensagem.textContent = "";

  mostrarLista();
}


function novaNota() {
  notaAberta = null;
  campoTitulo.value = "";
  campoTexto.value = "";
  mensagem.textContent = "";

  mostrarLista();
  campoTitulo.focus();
}

// Salva a nota: cria uma nova ou edita a que está aberta
function salvarNota() {
  const titulo = campoTitulo.value.trim();
  const texto = campoTexto.value.trim();

  if (titulo === "") {
    mensagem.textContent = "Digite um título para a nota.";
    return;
  }

  if (notaAberta === null) {
    const nota = new Nota(Date.now(), titulo, texto);
    notas.push(nota);
    notaAberta = nota.id;
  } else {
    const nota = notas.find(function (n) {
      return n.id === notaAberta;
    });
    nota.titulo = titulo;
    nota.texto = texto;
  }

  salvarNoStorage();
  mostrarLista();
  mensagem.textContent = "Nota salva!";
}

function excluirNota() {
  if (notaAberta === null) {
    mensagem.textContent = "Abra uma nota para poder excluir.";
    return;
  }

  const confirmou = confirm("Tem certeza que deseja excluir esta nota?");

  if (confirmou === false) {
    return;
  }


  notas = notas.filter(function (n) {
    return n.id !== notaAberta; // exclui nota
  });

  salvarNoStorage();
  novaNota();
  mensagem.textContent = "Nota excluída.";
}


botaoNova.addEventListener("click", novaNota);
botaoSalvar.addEventListener("click", salvarNota);
botaoExcluir.addEventListener("click", excluirNota);


carregarNotas();
mostrarLista();
