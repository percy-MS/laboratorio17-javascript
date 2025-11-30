const parrafo = document.getElementById('mensaje');

function cargarMensaje() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Mensaje cargado");
    }, 1000);
  });
}

async function ejecutar() {// Función async que usa await
  try {
    const mensaje = await cargarMensaje();
    parrafo.textContent = mensaje;
  } catch (error) {
    parrafo.textContent = `Error: ${error}`;
  }
}
ejecutar();// Llamamos a la función async
