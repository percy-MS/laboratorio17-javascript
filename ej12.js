const divMensaje = document.getElementById('mensaje');

function procesarLista(numeros, callback) {
  let procesados = 0;
  
  numeros.forEach((numero, index) => {
    // Tiempo aleatorio entre 500 y 1500 ms
    const tiempoAleatorio = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;
    
    setTimeout(() => {
      divMensaje.innerHTML += `Procesando ${numero}...<br>`;
      procesados++;
      
      // Cuando se hayan procesado todos los números
      if (procesados === numeros.length) {
        callback("Proceso completado");
      }
    }, tiempoAleatorio * (index + 1)); // Multiplicamos para que sean secuenciales
  });
}

// Llamamos a la función con un arreglo de números
procesarLista([5, 10, 15, 20], (mensaje) => {
  divMensaje.innerHTML += `<strong>${mensaje}</strong>`;
});
