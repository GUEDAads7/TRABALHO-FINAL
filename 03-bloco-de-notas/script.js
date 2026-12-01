const form = document.querySelector("#noteForm");
const titleInput = document.querySelector("#title");
const contentInput = document.querySelector("#content");
const notesList = document.querySelector("#notes");
const cancelButton = document.querySelector("#cancel");

// Cada nota é um objeto com identificador, título e conteúdo.
let notas = JSON.parse(localStorage.getItem("notas")) || [];
let editandoId = null;

function salvarNoNavegador() {
  localStorage.setItem("notas", JSON.stringify(notas));
}

function mostrarNotas() {
  notesList.innerHTML = "";
  notas.forEach((nota) => {
    const li = document.createElement("li");
    li.className = "note";

    const titulo = document.createElement("h3");
    titulo.textContent = nota.titulo;
    const texto = document.createElement("p");
    texto.textContent = nota.conteudo;

    const editar = document.createElement("button");
    editar.textContent = "Editar";
    editar.addEventListener("click", () => carregarParaEdicao(nota.id));

    const excluir = document.createElement("button");
    excluir.textContent = "Excluir";
    excluir.className = "delete";
    excluir.addEventListener("click", () => excluirNota(nota.id));

    li.append(titulo, texto, editar, excluir);
    notesList.appendChild(li);
  });
}

function carregarParaEdicao(id) {
  const nota = notas.find((item) => item.id === id);
  if (!nota) return;
  titleInput.value = nota.titulo;
  contentInput.value = nota.conteudo;
  editandoId = id;
  cancelButton.hidden = false;
  document.querySelector("#save").textContent = "Atualizar nota";
}

function excluirNota(id) {
  if (!confirm("Tem certeza de que deseja excluir esta nota?")) return;
  notas = notas.filter((nota) => nota.id !== id);
  salvarNoNavegador();
  mostrarNotas();
  if (editandoId === id) limparFormulario();
}

function limparFormulario() {
  form.reset();
  editandoId = null;
  cancelButton.hidden = true;
  document.querySelector("#save").textContent = "Salvar nota";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const titulo = titleInput.value.trim();
  const conteudo = contentInput.value.trim();
  if (!titulo || !conteudo) return;

  if (editandoId) {
    const nota = notas.find((item) => item.id === editandoId);
    nota.titulo = titulo;
    nota.conteudo = conteudo;
  } else {
    notas.push({ id: Date.now(), titulo, conteudo });
  }

  salvarNoNavegador();
  mostrarNotas();
  limparFormulario();
});

cancelButton.addEventListener("click", limparFormulario);
mostrarNotas();
