// A chave abaixo é a chave de demonstração que aparece no enunciado.
// Para um projeto publicado, crie sua própria chave no OMDb e não exponha
// chaves privadas em repositórios públicos.
const API_KEY = "4a3b711b";
const form = document.querySelector("#searchForm");
const queryInput = document.querySelector("#query");
const results = document.querySelector("#results");
const statusText = document.querySelector("#status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const busca = queryInput.value.trim();
  if (!busca) return;

  results.innerHTML = "";
  statusText.textContent = "Buscando filmes...";

  try {
    // fetch faz a requisição AJAX à API sem recarregar a página.
    const resposta = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(busca)}`);
    if (!resposta.ok) throw new Error("Falha na comunicação com a API");

    const dados = await resposta.json();
    if (dados.Response === "False") {
      statusText.textContent = dados.Error || "Nenhum filme encontrado.";
      return;
    }

    statusText.textContent = `${dados.Search.length} resultado(s) encontrado(s).`;
    dados.Search.forEach((filme) => {
      const card = document.createElement("article");
      card.className = "movie";

      const poster = document.createElement("img");
      poster.alt = `Pôster de ${filme.Title}`;
      poster.src = filme.Poster !== "N/A" ? filme.Poster : "https://placehold.co/300x450?text=Sem+poster";

      const titulo = document.createElement("h2");
      titulo.textContent = filme.Title;
      const ano = document.createElement("p");
      ano.textContent = `Ano: ${filme.Year}`;
      const tipo = document.createElement("p");
      tipo.textContent = `Tipo: ${filme.Type}`;

      card.append(poster, titulo, ano, tipo);
      results.appendChild(card);
    });
  } catch (erro) {
    statusText.textContent = "Ocorreu um erro ao buscar. Verifique sua conexão e tente novamente.";
    console.error(erro);
  }
});
