// Número de WhatsApp de Fer (formato internacional sin + ni espacios)
const WHATSAPP = "5491153844925";
// Anticipación mínima en días (a confirmar con Fer)
const DIAS_ANTICIPACION = 2;

const waLink = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

// Links directos a WhatsApp (botón flotante y pie)
document.querySelectorAll("[data-wa]").forEach((el) => {
  el.href = waLink(el.dataset.wa);
  el.target = "_blank";
  el.rel = "noopener";
});

// Ventana de pedido
const modal = document.getElementById("pedido");
const form = document.getElementById("pedidoForm");
const error = document.getElementById("formError");

function fechaISO(d) {
  const off = d.getTimezoneOffset() * 60000;
  return new Date(d - off).toISOString().slice(0, 10);
}

function abrirPedido(producto) {
  form.reset();
  error.hidden = true;
  form.producto.value = producto || "";
  const min = new Date();
  min.setDate(min.getDate() + DIAS_ANTICIPACION);
  form.fecha.min = fechaISO(min);
  if (typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open", "");
  (producto ? form.fecha : form.producto).focus();
}

function cerrarPedido() {
  if (typeof modal.close === "function") modal.close();
  else modal.removeAttribute("open");
}

document.querySelectorAll("[data-pedido]").forEach((el) => {
  el.addEventListener("click", () => abrirPedido(el.dataset.pedido));
});
modal.querySelectorAll("[data-cerrar]").forEach((el) => el.addEventListener("click", cerrarPedido));
// Cerrar tocando fuera del formulario
modal.addEventListener("click", (e) => { if (e.target === modal) cerrarPedido(); });

form.addEventListener("input", (e) => {
  e.target.classList.remove("invalid");
  if (!form.querySelector(".invalid")) error.hidden = true;
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = form.elements;
  const faltan = ["producto", "fecha", "nombre"].filter((n) => !f[n].value.trim());
  form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
  if (!faltan.length && f.fecha.value < f.fecha.min) {
    f.fecha.classList.add("invalid");
    error.textContent = `Para esa fecha no llego: los pedidos se hacen con ${DIAS_ANTICIPACION * 24} h de anticipación. Si es urgente, escribime directo por WhatsApp.`;
    error.hidden = false;
    f.fecha.focus();
    return;
  }
  if (faltan.length) {
    faltan.forEach((n) => f[n].classList.add("invalid"));
    error.textContent = "Completá qué querés, la fecha y tu nombre.";
    error.hidden = false;
    f[faltan[0]].focus();
    return;
  }
  const [a, m, d] = f.fecha.value.split("-");
  const lineas = [
    `Hola Fer! Soy ${f.nombre.value.trim()}, vi tu página y quiero hacer un pedido:`,
    ``,
    `• Producto: ${f.producto.value.trim()}`,
    `• Fecha: ${d}/${m}/${a}`,
  ];
  if (f.personas.value) lineas.push(`• Personas: ${f.personas.value}`);
  if (f.detalles.value.trim()) lineas.push(`• Detalles: ${f.detalles.value.trim()}`);
  lineas.push(`• Entrega: ${f.entrega.value}`);
  lineas.push(``, `¿Está disponible? ¡Gracias!`);
  window.open(waLink(lineas.join("\n")), "_blank", "noopener");
  cerrarPedido();
});

// Mostrar u ocultar las marcas de "a confirmar" del borrador
const boton = document.getElementById("toggleRefs");
if (boton) {
  boton.addEventListener("click", () => {
    const oculto = document.body.classList.toggle("hide-refs");
    boton.textContent = oculto ? "Mostrar marcas" : "Ocultar marcas";
  });
}
