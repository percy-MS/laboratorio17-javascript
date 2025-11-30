const parrafo = document.getElementById('mensaje');

function cargarMensaje(callback) {
  setTimeout(() => {
    callback("Mensaje cargado");
  }, 1000);
}

// Llamamos a la función y mostramos el mensaje en pantalla
cargarMensaje((mensaje) => {
  parrafo.textContent = mensaje;
});
