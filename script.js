function validarMayor() {
  // Tomar valores de los 3 campos
  let n1 = parseFloat(document.getElementById("num1").value);
  let n2 = parseFloat(document.getElementById("num2").value);
  let n3 = parseFloat(document.getElementById("num3").value);

  // Validar que los tres campos estén completos
  if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    alert("Por favor ingrese los tres números.");
    return;
  }

  // Determinar el mayor
  if (n1 > n2 && n1 > n3) {
    alert("El primer número (" + n1 + ") es el mayor.");
  } else if (n2 > n1 && n2 > n3) {
    alert("El segundo número (" + n2 + ") es el mayor.");
  } else if (n3 > n1 && n3 > n2) {
    alert("El tercer número (" + n3 + ") es el mayor.");
  } else {
    alert("Hay números iguales. No hay un único mayor.");
  }
}
