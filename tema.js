"use strict";
/* Aplica el tema guardado antes de dibujar la página. Sin elección previa, el sitio es oscuro. */
try {
  if (localStorage.getItem("tema") === "claro") document.documentElement.dataset.tema = "claro";
} catch { /* sin almacenamiento, queda el tema oscuro */ }
