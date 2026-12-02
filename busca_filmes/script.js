
const CHAVE = "ee3bb7c3";

const campoBusca = document.getElementById("campoBusca");
const botaoBuscar = document.getElementById("botaoBuscar");
const mensagem = document.getElementById("mensagem");
const resultado = document.getElementById("resultado");


async function buscarFilmes() {
  const titulo = campoBusca.value.trim();

  if (titulo === "") {
    mensagem.textContent = "Digite o nome de um filme.";
    return;
  }

  mensagem.textContent = "Carregando...";
  resultado.innerHTML = "";

  try {
    // Primeira requisição
    const resposta = await fetch(`https://www.omdbapi.com/?apikey=${CHAVE}&s=${titulo}`);
    const dados = await resposta.json();


    if (dados.Response === "False") {
      mensagem.textContent = "Erro da API: " + dados.Error;
      return;
    }

    mensagem.textContent = "";

    
    for (const filme of dados.Search) { // segunda requisição
      const respostaDetalhes = await fetch(`https://www.omdbapi.com/?apikey=${CHAVE}&i=${filme.imdbID}`);
      const detalhes = await respostaDetalhes.json();

      mostrarFilme(detalhes);
    }
  } catch (erro) {
    mensagem.textContent = "Erro ao buscar os filmes.";
    console.log(erro);
  }
}


function mostrarFilme(filme) {

  let poster = filme.Poster;
  if (poster === "N/A") {
    poster = "https://via.placeholder.com/150x220?text=Sem+imagem";
  }

  resultado.innerHTML += `
    <div class="card">
      <img src="${poster}" alt="Pôster de ${filme.Title}">
      <h3>${filme.Title}</h3>
      <p>Ano: ${filme.Year}</p>
      <p>Gênero: ${filme.Genre}</p>
      <p>Nota IMDb: ${filme.imdbRating}</p>
      <p>${filme.Plot}</p>
    </div>
  `;
}

// Evento: clicar no botão
botaoBuscar.addEventListener("click", buscarFilmes);

// Evento: apertar Enter dentro do campo
campoBusca.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    buscarFilmes();
  }
});
