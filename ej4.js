const parrafo = document.getElementById('mensaje');

try {
  // JSON inválido (faltan comillas en la clave nombre)
  const textoInvalido = "{nombre: 'Juan'}";
  const obj = JSON.parse(textoInvalido); // aquí se lanza SyntaxError
  parrafo.textContent = `Objeto: ${obj}`;
} catch (e) {
  // Mostramos el tipo de error y el mensaje
  parrafo.textContent = `Error: ${e.name} - ${e.message}`;
}