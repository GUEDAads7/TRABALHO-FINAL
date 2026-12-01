// A calculadora aceita somente números, ponto e operadores matemáticos básicos.
const display = document.querySelector("#display");
const message = document.querySelector("#message");

document.querySelectorAll("[data-value]").forEach((button) => {
  button.addEventListener("click", () => {
    display.value += button.dataset.value;
    message.textContent = "";
  });
});

document.querySelector("#clear").addEventListener("click", () => {
  display.value = "";
  message.textContent = "";
});

document.querySelector("#equals").addEventListener("click", calcular);

function calcular() {
  const expressao = display.value.trim();

  // A validação impede letras, comandos, parênteses e outros caracteres.
  // eval() é usado porque faz parte do requisito da atividade.
  if (!expressao || !/^[0-9+*/.\-\s]+$/.test(expressao)) {
    message.textContent = "Digite apenas uma expressão matemática válida.";
    return;
  }

  try {
    const resultado = eval(expressao);
    if (!Number.isFinite(resultado)) throw new Error("Resultado inválido");
    display.value = String(resultado);
    message.textContent = "";
  } catch {
    message.textContent = "Não foi possível calcular essa expressão.";
  }
}
