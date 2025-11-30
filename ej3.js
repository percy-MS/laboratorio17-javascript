const parrafo = document.getElementById('mensaje');

try {
  // Provocamos un ReferenceError usando una variable no definida
  const resultado = x + 1;
  parrafo.textContent = `Resultado: ${resultado}`;
} catch (error) {
  // Imprimimos el mensaje del error en el DOM
  parrafo.textContent = `Ocurrió un error: ${error.message}`;
}
