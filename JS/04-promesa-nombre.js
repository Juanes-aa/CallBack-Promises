const form1 = document.getElementById("form1");
const inputNombre = document.getElementById("nombre");
const errorNombre = document.getElementById("errorNombre");

// Función flecha que recibe "nombre" y devuelve una Promesa
const validarNombre = (nombre) => {
  return new Promise((cumplir, rechazar) => {
    // Simula una validación que tarda 1.5 s
    setTimeout(() => {
      const limpio = nombre.trim();

      if (limpio.length < 3) {
        rechazar("El nombre debe tener al menos 3 caracteres.");
      } else if (/\d/.test(limpio)) {
        rechazar("El nombre no puede contener números.");
      } else {
        cumplir(`¡Hola, ${limpio}! Nombre válido.`);
      }
    }, 1500);
  });
};

form1.addEventListener("submit", (event) => {
  event.preventDefault();

  errorNombre.textContent = "Validando nombre...";
  errorNombre.style.color = "gray";

  validarNombre(inputNombre.value)
    .then((mensajeExito) => {
      errorNombre.textContent = mensajeExito;
      errorNombre.style.color = "green";
    })
    .catch((mensajeError) => {
      errorNombre.textContent = mensajeError;
      errorNombre.style.color = "red";
    });
});
