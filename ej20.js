const divMensaje = document.getElementById('mensaje');
function procesarLista(numeros) {
  return new Promise((resolve, reject) => {
    let procesados = 0;
    
    numeros.forEach((numero, index) => {
      const tiempoAleatorio = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;
      
      setTimeout(() => {
        divMensaje.innerHTML += `Procesando ${numero}...<br>`;
        procesados++;
        
        if (procesados === numeros.length) {
          resolve("Proceso completado");
        }
      }, tiempoAleatorio * (index + 1));
    });
  });
}
async function ejecutar() { // Función async que usa await
  try {
    const mensaje = await procesarLista([5, 10, 15, 20]);
    divMensaje.innerHTML += `<strong>${mensaje}</strong>`;
  } catch (error) {
    divMensaje.innerHTML += `Error: ${error}`;
  }
}
ejecutar();// Llamamos a la función async
