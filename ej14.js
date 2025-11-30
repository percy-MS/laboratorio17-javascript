const parrafo = document.getElementById('mensaje');

function cargarUsuario() {
  return new Promise((resolve, reject) => {
    const tiempoAleatorio = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;
    
    setTimeout(() => {
      const usuario = {
        id: 1,
        nombre: "Juancito"
      };
      resolve(usuario);
    }, tiempoAleatorio);
  });
}

cargarUsuario()
  .then(usuario => {
    parrafo.textContent = `Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`;
  })
  .catch(error => {
    parrafo.textContent = `Error: ${error}`;
  });
