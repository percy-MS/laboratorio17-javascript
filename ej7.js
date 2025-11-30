const parrafo = document.getElementById('mensaje');

try {
  let x = null;
  x.nombre; // TypeError: Cannot read properties of null
} catch (e) {
  if (e instanceof TypeError) {
    parrafo.textContent = `TypeError capturado: ${e.message}`;
  } else if (e instanceof ReferenceError) {
    parrafo.textContent = `ReferenceError capturado: ${e.message}`;
  } else {
    parrafo.textContent = `Otro tipo de error: ${e.message}`;
  }
}
