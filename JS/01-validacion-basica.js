// Captura el formulario (por etiqueta HTML)
const formulario = document.querySelector("form");
// Captura el campo de texto (por clase CSS)
const nombre = document.querySelector(".inputForm");
// Captura el elemento donde se mostrará el error (por id)
const errorNombre = document.querySelector("#errorNombre");

// Función flecha reutilizada en "input" y en "submit"
const validarNombre = () => {
  const nombreValue = nombre.value.trim();
  if (nombreValue === "") {
    errorNombre.textContent = "El nombre no puede estar vacío";
    return false;
  } else if (nombreValue.length < 2) {
    errorNombre.textContent = "El nombre debe tener al menos 2 caracteres";
    return false;
  } else {
    errorNombre.textContent = "";
    return true;
  }
};

nombre.addEventListener("input", validarNombre);

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (validarNombre()) {
    alert(`Hola ${nombre.value.trim()} gracias por tu mensaje, te responderemos a la brevedad`);
  }
});
