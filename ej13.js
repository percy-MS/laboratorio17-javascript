const parrafo = document.getElementById('mensaje');

function cargarMensaje() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Mensaje cargado");
    }, 1000);
  });
}

cargarMensaje()
  .then(mensaje => {
    parrafo.textContent = mensaje;
  })
  .catch(error => {
    parrafo.textContent = `Error: ${error}`;
  });
