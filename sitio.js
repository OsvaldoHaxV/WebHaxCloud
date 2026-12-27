"use strict";

function iniciarCopia() {
  const boton = document.getElementById("copiar");
  const correo = document.getElementById("correo");
  if (!boton || !correo || !navigator.clipboard) return;

  const texto = boton.querySelector("span");
  boton.hidden = false;
  boton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(correo.textContent.trim());
      texto.textContent = "Correo copiado";
    } catch {
      texto.textContent = "No se pudo copiar";
    }
    setTimeout(() => { texto.textContent = "Copiar correo"; }, 2500);
  });
}

/* Los paneles se abren según la dirección (#sobre), así funcionan los enlaces directos y el botón Atrás. */
function iniciarPaneles() {
  const paneles = [...document.querySelectorAll("dialog[id]")];
  if (!paneles.length) return;

  function sincronizar() {
    const pedido = location.hash.slice(1);
    for (const panel of paneles) {
      if (panel.id === pedido && !panel.open) panel.showModal();
      if (panel.id !== pedido && panel.open) panel.close();
    }
  }

  for (const panel of paneles) {
    panel.querySelector(".cerrar").addEventListener("click", () => panel.close());
    panel.addEventListener("click", (evento) => { if (evento.target === panel) panel.close(); });
    panel.addEventListener("close", () => {
      if (location.hash.slice(1) === panel.id) history.replaceState(null, "", location.pathname + location.search);
    });
  }
  // Volver a tocar el mismo enlace no cambia la dirección, por eso también se escucha el clic.
  document.addEventListener("click", (evento) => {
    if (evento.target.closest('a[href^="#"]')) setTimeout(sincronizar);
  });
  window.addEventListener("hashchange", sincronizar);
  sincronizar();
}

function iniciarTema() {
  const boton = document.getElementById("tema");
  if (!boton) return;
  const raiz = document.documentElement;
  const pintar = () => boton.setAttribute("aria-checked", String(raiz.dataset.tema === "claro"));

  boton.addEventListener("click", () => {
    const claro = raiz.dataset.tema !== "claro";
    if (claro) raiz.dataset.tema = "claro";
    else delete raiz.dataset.tema;
    try { localStorage.setItem("tema", claro ? "claro" : "oscuro"); } catch { /* solo dura esta visita */ }
    pintar();
  });
  pintar();
}

iniciarCopia();
iniciarPaneles();
iniciarTema();
