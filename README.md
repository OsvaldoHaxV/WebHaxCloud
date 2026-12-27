# haxcloud.cl

Sitio de presentación de Osvaldo Fuentes, consultor de infraestructura TI y analista de ciberseguridad en active I.T.

**https://haxcloud.cl**

Es una sola página de fichas con HTML, CSS y JavaScript. No usa dependencias ni compilación.

## Archivos

| Archivo | Qué contiene |
|---|---|
| `index.html` | Todo el contenido: las fichas y los cinco paneles de detalle |
| `estilos.css` | El diseño. Los colores y las letras están al inicio, en `:root` |
| `sitio.js` | Paneles, cambio de tema y botón para copiar el correo |
| `tema.js` | Aplica el tema guardado antes de dibujar la página |
| `sin-js.css` | Muestra los paneles completos si el navegador no tiene JavaScript |
| `404.html` | Página de error |
| `recursos/` | Fotos, letras, ícono e imagen para compartir |

## Verlo en tu equipo

```bash
python3 -m http.server 8000
```

Queda en http://localhost:8000.

## Publicar

GitHub Pages publica la raíz de `main`: cada cambio que llega a esa rama sale en vivo en unos minutos. Para deshacer, usa `git revert` y vuelve a subir `main`.

`CNAME` define el dominio. No lo borres.

## Al editar

- La política de seguridad (CSP) solo permite archivos de este dominio y la medición de visitas de Cloudflare. Los estilos y scripts van en sus archivos, no dentro del HTML, y un servicio externo hay que autorizarlo en `index.html` y `404.html`.
- Al cambiar el nombre o el cargo, actualiza también los metadatos del `<head>` y `recursos/tarjeta.jpg`.

## Créditos

- Letras: [Funnel Display y Funnel Sans](https://github.com/Dicotype/Funnel), licencia OFL (copias en `recursos/fuentes/`).
- Logos: [Simple Icons](https://simpleicons.org), CC0. Los de SentinelOne, Cato Networks y NAKIVO están redibujados a partir de sus íconos oficiales. Las marcas son de sus dueños.
- Fotos de banco, CC0: [Top Down Tech](https://stocksnap.io/photo/top-workspace-ILQA1VXXOJ), [Oliver Klein](https://stocksnap.io/photo/chair-notebook-7ZPSYLVQNC) y [rawpixel](https://www.rawpixel.com/image/3286376).
