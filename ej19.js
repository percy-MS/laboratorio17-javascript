const parrafo1 = document.getElementById('prueba1');
const parrafo2 = document.getElementById('prueba2');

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

async function ejecutarPrueba1() {// Prueba 1: División válida
  try {
    const resultado = await dividirAsync(10, 2);
    parrafo1.textContent = `Prueba 1 - Resultado: ${resultado}`;
  } catch (error) {
    parrafo1.textContent = `Prueba 1 - Error: ${error.message}`;
  }
}

async function ejecutarPrueba2() {// Prueba 2: División por cero
  try {
    const resultado = await dividirAsync(10, 0);
    parrafo2.textContent = `Prueba 2 - Resultado: ${resultado}`;
  } catch (error) {
    parrafo2.textContent = `Prueba 2 - Error: ${error.message}`;
  }
}  // Ejecutamos ambas pruebas
ejecutarPrueba1();
ejecutarPrueba2();
