const inputKg = document.getElementById("kg");
const inputM = document.getElementById("m");
const resultado = document.getElementById("calculo");
const ideal = document.getElementById("pesoIdeal");

function eledele() {
  let valorKg = parseFloat(inputKg.value);
  let valorM = parseFloat(inputM.value);
  let geral;

  geral = valorKg / (valorM * valorM);

  resultado.innerHTML = geral.toFixed(2);

  if (geral < 18.5) {
    ideal.textContent = "Você está abaixo do peso";
  } else if (geral >= 18.5 && geral <= 24.9) {
    ideal.textContent = " Você está no peso normal";
  } else if (geral >= 25 && geral <= 29.9) {
    ideal.textContent = " Você está com sobrepeso";
  } else if (geral >= 30 && geral <= 34.9) {
    ideal.textContent = " Você está com obesidade grau I";
  } else if (geral >= 35 && geral <= 39.9) {
    ideal.textContent = " Você está com obesidade grau II";
  } else if (geral >= 40) {
    ideal.textContent = " Você está com obesidade grau III";
  }
}
