const seletorFundo = document.querySelector("#seletor-fundo");
const botaoDestaque = document.querySelector("#botao-destaque");
const botaoRestaurar = document.querySelector("#botao-restaurar");
const componente = document.querySelector("#componente-interativo");

const corInicial = "#fff0f5";
const corTextoInicial = "#3a3a3a";
const tamanhoInicial = "1rem";
const corTextoDestaque = "#4f0b4b";
const tamanhoDestaque = "1.25rem";

function alterarFundo() {
  componente.style.backgroundColor = seletorFundo.value;
}

function destacarComponente() {
  componente.style.color = corTextoDestaque;
  componente.style.fontSize = tamanhoDestaque;
}

function restaurarComponente() {
  componente.style.backgroundColor = corInicial;
  componente.style.color = corTextoInicial;
  componente.style.fontSize = tamanhoInicial;
  seletorFundo.value = corInicial;
}

seletorFundo.addEventListener("change", alterarFundo);
botaoDestaque.addEventListener("click", destacarComponente);
botaoRestaurar.addEventListener("click", restaurarComponente);
