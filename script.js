// Número de WhatsApp de Fer (formato internacional sin + ni espacios)
const WHATSAPP = "5491153844925";

document.querySelectorAll("[data-wa]").forEach((el) => {
  const texto = encodeURIComponent(el.dataset.wa);
  el.href = `https://wa.me/${WHATSAPP}?text=${texto}`;
  el.target = "_blank";
  el.rel = "noopener";
});

// Mostrar u ocultar las marcas de "a confirmar" del borrador
const boton = document.getElementById("toggleRefs");
if (boton) {
  boton.addEventListener("click", () => {
    const oculto = document.body.classList.toggle("hide-refs");
    boton.textContent = oculto ? "Mostrar marcas" : "Ocultar marcas";
  });
}
