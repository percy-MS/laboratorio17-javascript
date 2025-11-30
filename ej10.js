const parrafo = document.getElementById('mensaje');

function cargarUsuario(callback) {
  // Tiempo aleatorio entre 800 y 1500 ms
  const tiempoAleatorio = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;
  
  setTimeout(() => {
    const usuario = {
      id: 1,
      nombre: "Juancito"
    };
    callback(usuario);
  }, tiempoAleatorio);
}
// Llamamos a la función y mostramos el usuario formateado
cargarUsuario((usuario) => {
  parrafo.textContent = `Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`;
});
