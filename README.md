# Lomo PRO V2.1 — Analogue Collection

Copia pública para GitHub Pages de Lomo PRO, con 30 recetas matemáticas oficiales, intensidad y ajustes manuales, modo automático por escena, comparación, referencia matemática, presets JSON, lotes ZIP y exportación PNG/JPG a resolución original. Compatible con móvil, tablet y PC.

**Privacidad:** todo el procesamiento de fotos y los presets se realizan en el navegador; no se suben imágenes ni se sobrescriben originales. Los archivos personales se han excluido. Se incluyen cinco fotografías sintéticas de demostración autorizadas (flores, retrato, paisaje, urbana y nocturna), reducidas a 1000 × 750 px, y una carta matemática de color. La integración MCP de ChatGPT Sites no forma parte de GitHub Pages.

Publicación estática desde `dist/`, usando el flujo GitHub Actions en `.github/workflows/pages.yml`.

## Construir
```sh
node build.mjs
node --check dist/app.js
```

## Instalación como aplicación (PWA)
Abre la URL de GitHub Pages en un navegador compatible y usa «Instalar app» o el menú del navegador. La primera visita necesita conexión para descargar y almacenar los recursos públicos. Las fotos personales nunca se almacenan en la caché del service worker.

## Accesos oficiales

- GitHub Pages (editor público): https://jrabalconesa.github.io/lomo-pro/
- Repositorio: https://github.com/jrabalconesa/lomo-pro
- Sites (editor privado con MCP): https://lomo-pro.joserabalconesa.chatgpt.site/
