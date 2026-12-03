const form = document.querySelector("#converter-form");
const temperatureInput = document.querySelector("#temperature");
const fromUnitSelect = document.querySelector("#from-unit");
const resultValue = document.querySelector("#result-value");
const formulaText = document.querySelector("#formula");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const temperature = Number(temperatureInput.value);
  const fromUnit = fromUnitSelect.value;

  if (fromUnit === "C") {
    const fahrenheit = (temperature * 9) / 5 + 32;
    resultValue.textContent = `${temperature} °C = ${fahrenheit.toFixed(2)} °F`;
    formulaText.textContent = "Formula: (°C × 9/5) + 32 = °F";
  } else {
    const celsius = ((temperature - 32) * 5) / 9;
    resultValue.textContent = `${temperature} °F = ${celsius.toFixed(2)} °C`;
    formulaText.textContent = "Formula: (°F − 32) × 5/9 = °C";
  }
});