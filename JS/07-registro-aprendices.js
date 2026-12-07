// ======================================
// 1. CAPTURA DE ELEMENTOS DEL DOM
// ======================================
const formRegistro = document.getElementById("formRegistro");
const inputNombre = document.getElementById("nombre");
const inputDocumento = document.getElementById("documento");
const inputCorreo = document.getElementById("correo");
const selectPrograma = document.getElementById("programa");

const errorNombre = document.getElementById("errorNombre");
const errorDocumento = document.getElementById("errorDocumento");
const errorCorreo = document.getElementById("errorCorreo");
const errorPrograma = document.getElementById("errorPrograma");
const estadoSistema = document.getElementById("estadoSistema");

const tablaAprendices = document.getElementById("tablaAprendices");
const contador = document.getElementById("contador");
const btnLimpiarTodo = document.getElementById("btnLimpiarTodo");

// ======================================
// 2. ARRAY + LOCALSTORAGE
// ======================================
let aprendices = JSON.parse(localStorage.getItem("aprendices")) || [];

const guardarEnLocalStorage = () => {
  localStorage.setItem("aprendices", JSON.stringify(aprendices));
};

// Escapa HTML: lo guardado por el usuario no debe ejecutarse como código
const escapar = (t) =>
  String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const renderizarTabla = () => {
  contador.textContent = aprendices.length;

  if (aprendices.length === 0) {
    tablaAprendices.innerHTML = `<tr><td colspan="6">No hay aprendices registrados todavía.</td></tr>`;
    return;
  }

  tablaAprendices.innerHTML = aprendices
    .map((aprendiz, index) => `
      <tr>
        <td>${escapar(aprendiz.documento)}</td>
        <td>${escapar(aprendiz.nombre)}</td>
        <td>${escapar(aprendiz.correo)}</td>
        <td>${escapar(aprendiz.programa)}</td>
        <td>${escapar(aprendiz.modalidad)}</td>
        <td><button type="button" onclick="eliminarAprendiz(${index})">Eliminar</button></td>
      </tr>`)
    .join("");
};

const eliminarAprendiz = (indice) => {
  aprendices.splice(indice, 1);
  guardarEnLocalStorage();
  renderizarTabla();
};

renderizarTabla();

// ======================================
// 3. VALIDACIONES EN TIEMPO REAL
// ======================================
const validarNombre = () => {
  const valor = inputNombre.value.trim();
  if (valor.length < 3) {
    errorNombre.textContent = "El nombre debe tener al menos 3 caracteres.";
    return false;
  }
  errorNombre.textContent = "";
  return true;
};

const validarDocumento = () => {
  const valor = inputDocumento.value.trim();
  if (!/^\d{6,12}$/.test(valor)) {
    errorDocumento.textContent = "El documento debe tener entre 6 y 12 números.";
    return false;
  }
  errorDocumento.textContent = "";
  return true;
};

const validarCorreo = () => {
  const valor = inputCorreo.value.trim();
  if (!valor.includes("@") || !valor.includes(".")) {
    errorCorreo.textContent = "Ingresa un correo electrónico válido.";
    return false;
  }
  errorCorreo.textContent = "";
  return true;
};

const validarPrograma = () => {
  if (selectPrograma.value === "") {
    errorPrograma.textContent = "Debes seleccionar un programa.";
    return false;
  }
  errorPrograma.textContent = "";
  return true;
};

inputNombre.addEventListener("input", validarNombre);
inputDocumento.addEventListener("input", validarDocumento);
inputCorreo.addEventListener("input", validarCorreo);
selectPrograma.addEventListener("change", validarPrograma);

// ======================================
// 4. CALLBACK + PROMESA
// ======================================
// CALLBACK: limpia los datos y notifica el estado
const prepararRegistro = (nuevoAprendiz, callback) => {
  callback("Verificando datos del formulario...");

  setTimeout(() => {
    const datosLimpios = {
      nombre: nuevoAprendiz.nombre.trim(),
      documento: nuevoAprendiz.documento.trim(),
      correo: nuevoAprendiz.correo.trim().toLowerCase(),
      programa: nuevoAprendiz.programa,
      modalidad: nuevoAprendiz.modalidad,
      observaciones: nuevoAprendiz.observaciones.trim()
    };

    callback(null, datosLimpios);
  }, 600);
};

// PROMESA: verifica si el documento ya existe y guarda
const guardarAprendizPromesa = (datosAprendiz) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const yaExiste = aprendices.some(
        (item) => item.documento === datosAprendiz.documento
      );

      if (yaExiste) {
        reject(`El documento ${datosAprendiz.documento} ya está registrado.`);
      } else {
        aprendices.push(datosAprendiz);
        guardarEnLocalStorage();
        resolve(`¡Aprendiz ${datosAprendiz.nombre} registrado con éxito!`);
      }
    }, 900);
  });
};

// ======================================
// 5. EVENTO SUBMIT CON new FormData()
// ======================================
formRegistro.addEventListener("submit", (event) => {
  event.preventDefault();

  const nombreOk = validarNombre();
  const docOk = validarDocumento();
  const correoOk = validarCorreo();
  const programaOk = validarPrograma();

  if (!nombreOk || !docOk || !correoOk || !programaOk) {
    estadoSistema.textContent = "Corrige los campos marcados en rojo antes de guardar.";
    estadoSistema.style.color = "red";
    return;
  }

  // Cada input/select/textarea del HTML necesita su atributo "name"
  const formData = new FormData(formRegistro);
  const datosFormulario = Object.fromEntries(formData.entries());

  // 1ro: CALLBACK para preparar/limpiar
  prepararRegistro(datosFormulario, (mensajeEstado, datosLimpios) => {
    if (!datosLimpios) {
      estadoSistema.textContent = mensajeEstado;
      estadoSistema.style.color = "gray";
      return;
    }

    // 2do: PROMESA para guardar
    guardarAprendizPromesa(datosLimpios)
      .then((mensajeExito) => {
        estadoSistema.textContent = mensajeExito;
        estadoSistema.style.color = "green";
        renderizarTabla();
        formRegistro.reset();
      })
      .catch((mensajeError) => {
        estadoSistema.textContent = mensajeError;
        estadoSistema.style.color = "red";
      });
  });
});

// Vaciar Array y LocalStorage
btnLimpiarTodo.addEventListener("click", () => {
  aprendices = [];
  renderizarTabla();
  guardarEnLocalStorage();
  estadoSistema.textContent = "Todos los registros fueron eliminados.";
  estadoSistema.style.color = "orange";
});
