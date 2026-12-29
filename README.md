# LOMO PRO V2.1 — Analogue Collection

Copia pública para GitHub Pages de LOMO PRO, con 30 recetas matemáticas oficiales, intensidad y ajustes manuales, modo automático por escena, comparación, referencia matemática, presets JSON, lotes ZIP y exportación PNG/JPG a resolución original. Compatible con móvil, tablet y PC.

**Privacidad:** todo el procesamiento de fotos y los presets se realizan en el navegador; no se suben imágenes ni se sobrescriben originales. Los archivos personales y las fotografías de ejemplo del Site privado se han excluido. El gráfico inicial es una carta matemática de color. La integración MCP de ChatGPT Sites no forma parte de GitHub Pages.

Publicación estática desde `dist/`, usando el flujo GitHub Actions en `.github/workflows/pages.yml`.

## Construir
```sh
node build.mjs
node --check dist/app.js
```
