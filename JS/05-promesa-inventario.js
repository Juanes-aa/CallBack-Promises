const form2 = document.getElementById("form2");
const inputProducto = document.getElementById("producto");
const inputCantidad = document.getElementById("cantidad");
const mensajeInventario = document.getElementById("mensajeInventario");
const listaProductos = document.getElementById("listaProductos");

let inventario = [
  { producto: "Mouse", cantidad: 10 },
  { producto: "Monitor", cantidad: 4 }
];

// Escapa HTML para que lo que escriba el usuario no se interprete como código
const escapar = (t) =>
  String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const renderizarInventario = () => {
  listaProductos.innerHTML = inventario
    .map((item) => `<li><strong>${escapar(item.producto)}</strong> Cantidad: ${item.cantidad}</li>`)
    .join("");
};

renderizarInventario();

const consultarOAgregarProducto = (nombreProducto, cantidad) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const nombreLimpio = nombreProducto.trim();
      const cantidadNum = Number(cantidad);

      if (!nombreLimpio) {
        reject("Debes escribir el nombre de un producto.");
        return;
      }
      if (!cantidadNum || cantidadNum <= 0) {
        reject("La cantidad debe ser mayor que 0.");
        return;
      }

      const existe = inventario.some(
        (item) => item.producto.toLowerCase() === nombreLimpio.toLowerCase()
      );

      if (existe) {
        reject(`El producto <strong>${escapar(nombreLimpio)}</strong> ya existe en la lista.`);
      } else {
        inventario.push({ producto: nombreLimpio, cantidad: cantidadNum });
        resolve(`Producto <strong>${escapar(nombreLimpio)}</strong> (${cantidadNum}) agregado.`);
      }
    }, 1200);
  });
};

form2.addEventListener("submit", (event) => {
  event.preventDefault();
  mensajeInventario.innerHTML = "<span style='color: gray;'>Consultando inventario...</span>";

  consultarOAgregarProducto(inputProducto.value, inputCantidad.value)
    .then((respuesta) => {
      mensajeInventario.innerHTML = `<span style='color: green;'>${respuesta}</span>`;
      renderizarInventario();
      form2.reset();
    })
    .catch((error) => {
      mensajeInventario.innerHTML = `<span style='color: red;'>${error}</span>`;
    });
});
