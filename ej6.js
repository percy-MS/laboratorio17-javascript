const parrafo = document.getElementById('mensaje');

function validarEdad(edad) {
  if (typeof edad !== 'number' || edad < 0) {
    throw new Error("Edad inválida");
  }
  return `Edad válida: ${edad}`;
}

try {
  // Prueba con edad negativa
  const resultado = validarEdad(-5);
  parrafo.textContent = resultado;
} catch (error) {
  parrafo.textContent = `Error: ${error.message}`;
}