let btn = document.getElementById("btnSetCep");
let input = document.getElementById("setCep");

btn.addEventListener("click", () => {
  let inputValue = input.value.trim();
  if (inputValue.length === 8 && !isNaN(inputValue)) {
    cidade(inputValue);
  } else {
    alert("Digite um CEP válido com 8 números!");
  }
});

async function cidade(value) {
  try {
    let endereco = await fetch(`https://viacep.com.br/ws/${value}/json/`);
    let resultado = await endereco.json();

    if (resultado.erro) {
      alert("CEP não encontrado!");
      return;
    }

    document.getElementById("cep").textContent = resultado.cep;
    document.getElementById("logradouro").textContent = resultado.logradouro;
    document.getElementById("bairro").textContent = resultado.bairro;
    document.getElementById("localidade").textContent = resultado.localidade;
    document.getElementById("uf").textContent = resultado.uf;
    document.getElementById("ddd").textContent = resultado.ddd;

    document.getElementById("resultado").classList.remove("oculto");
  } catch (error) {
    alert("Erro ao buscar o CEP!");
    console.error(error);
  }
}
