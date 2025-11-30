const parrafo = document.getElementById('mensaje');

function dividirAsync(a, b, callback) {
  setTimeout(() => {
    if (b === 0) {
      callback(new Error("No se puede dividir entre cero"), null);
    } else {
      callback(null, a / b);
    }
  }, 1500);
}

// Prueba : División válida
dividirAsync(10, 2, (error, resultado) => {
  if (error) {
    parrafo.textContent = `Error: ${error.message}`;
  } else {
    parrafo.textContent = `Resultado: ${resultado}`;
  }
});