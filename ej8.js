const divMensaje = document.getElementById('mensaje');

function nivel2() {
  try {
    // Provocamos un ReferenceError
    console.log(x); // x no está definida
  } catch (error) {
    divMensaje.innerHTML += `Nivel 2 atrapó el error: ${error.message}<br>`;
    throw error; // Re-lanzamos el error hacia nivel1
  }
}

function nivel1() {
  try {
    nivel2();
  } catch (error) {
    divMensaje.innerHTML += `Nivel 1 recibió el error: ${error.message}<br>`;
    throw error; // Re-lanzamos el error hacia el nivel superior
  }
}

// Nivel superior (global)
try {
  nivel1();
} catch (error) {
  divMensaje.innerHTML += `ERROR FINAL capturado en el nivel superior: ${error.message}`;
}
