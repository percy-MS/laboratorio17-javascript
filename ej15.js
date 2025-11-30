const parrafo = document.getElementById('mensaje');

function dividirAsync(a, b) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (b === 0) {
        reject(new Error("No se puede dividir entre cero"));
      } else {
        resolve(a / b);
      }
    }, 1500);
  });
}
//Prueba
dividirAsync(10, 2)
  .then(resultado => {
    parrafo.textContent = `Resultado: ${resultado}`;
  })
  .catch(error => {
    parrafo.textContent = `Error: ${error.message}`;
  });
