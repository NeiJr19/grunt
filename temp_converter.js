// Temperature converter logic
// This script handles converting between Celsius and Fahrenheit based on user input.

document.addEventListener('DOMContentLoaded', function () {
  const convertButton = document.getElementById('convertButton');
  const resultDiv = document.getElementById('result');

  convertButton.addEventListener('click', function () {
    const value = parseFloat(document.getElementById('temperature').value);

    if (isNaN(value)) {
      resultDiv.textContent = 'Por favor, insira um valor válido.';
      return;
    }

    const conversion = document.querySelector('input[name="conversion"]:checked').value;
    let result;

    if (conversion === 'c2f') {
      // Celsius para Fahrenheit
      result = (value * 9/5) + 32;
      resultDiv.textContent = `${value.toFixed(1)} °C = ${result.toFixed(1)} °F`;
    } else {
      // Fahrenheit para Celsius
      result = (value - 32) * 5/9;
      resultDiv.textContent = `${value.toFixed(1)} °F = ${result.toFixed(1)} °C`;
    }
  });
});