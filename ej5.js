const parrafo = document.getElementById('mensaje');

try {
  // Hacemos que console.log sea null para provocar un errord
  console.log = null;
  console.log("Este código provocará un error"); // TypeError: console.log is not a function
} catch (e) {
  parrafo.textContent = "falló";
} finally {
  parrafo.textContent += "\nsiempre se ejecuta";
}
