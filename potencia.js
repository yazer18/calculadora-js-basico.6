document.getElementById("btnCalcular").addEventListener("click", () => {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(n1) || isNaN(n2)) {
    document.getElementById("resultado").textContent = "Por favor, ingresa números válidos.";
    return;
  }

  let resultado = Math.pow(n1, n2);
  document.getElementById("resultado").textContent = "Resultado: " + resultado;
});