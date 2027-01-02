# Lomo PRO 3.2.1 — Analogue Collection

Editor fotográfico no generativo y de procesamiento local. Catálogo oficial de 30 recetas matemáticas sincronizadas con la skill Lomo PRO V2.1. Intensidad 75 % por defecto; mezcla (1-(1-i/100)^2).

- Rápido/manual: catálogo y controles de color, luz, curvas tonales, óptica y textura.
- Automático: recomendación por tipo de escena elegido por el usuario.
- Comparativo: original/resultado y dos filtros sobre el mismo original.
- Referencia: selección de la receta más próxima según estadísticas de color, luz y contraste. No copia contenido.
- Presets: guardar localmente e importar/exportar JSON V2.1.
- Lotes: procesamiento local y ZIP de imágenes independientes.
- Exportación PNG/JPG a dimensiones originales orientadas. Los metadatos pueden variar y JPG tiene pérdida.

Las fotos seleccionadas por el usuario no se envían al servidor ni se sobrescriben. GitHub Pages entrega la interfaz y las muestras sintéticas autorizadas, sin servicios MCP ni autenticación. Estas funciones permanecen en la edición privada de Sites.

## Construcción y validación

```sh
npm run build
npm test
```

## Accesos oficiales

- Sites (privado): https://lomo-pro.joserabalconesa.chatgpt.site/
- GitHub Pages (edición web pública): https://jrabalconesa.github.io/lomo-pro/
- Repositorio público: https://github.com/jrabalconesa/lomo-pro

## Evolución Sites 2.3.0
Historial de parámetros, ramas, entrada TIFF y exportación TIFF/PNG de 16 bits, perfil sRGB, progreso y cancelación de salida por bandas. Las recetas V2.1 permanecen congeladas. La ruta clásica de 8 bits se conserva para PNG/JPEG no TIFF. Las pruebas físicas en dispositivos quedan pendientes.

## 2.4.0 (fase tonal)
Histograma sobre la vista previa; niveles y curvas RGB/R/G/B/luminosidad, pre/post, opacidad y orden. Historial de parámetros integrado. El motor de 16 bits aplica las capas tonales por bandas. Ajustes neutros preservan las recetas.

## 2.5.0 (capas y máscaras)
20 tipos de capas adicionales, pre/post, grupos, diez fusiones, máscaras analíticas y pincel, combinación secundaria. Filtro Lomo independiente. Exportación de 16 bits por bandas con halos acumulados. Conserva los 30 filtros clásicos y la intensidad predeterminada.

## 2.6.0 (proyectos)
Guardar y abrir .lomopro ligero/portátil, versiones, ramas y parámetros completos con comprobación del original local. Comparación de versiones. El original no se modifica.

- 2.6.1: perfiles de salida TIFF/PNG16, metadatos optativos sin GPS/serie, calidad JPEG y lote ZIP limitado o secuencial.

- 2.7.0: PWA con iconos verdes, red sin caché propia y diagnóstico sintético rápido/12/24 MP exportable en JSON.

- 2.8.0: motor híbrido de vista previa WebGL2 entero con guardia exacta, selección adaptativa y respaldo CPU.

- 2.8.1: histograma completo a petición, aviso de recorte y cuentagotas de niveles.

- 2.9.0: aislamiento comparativo de capas/grupos y recuperación local optativa sin originales.

- 2.9.1: catálogo buscable, categorías, favoritos, 150 miniaturas y comparación con intensidad independiente.

- 2.9.2: cabecera versión pequeña sin negrita y diagnóstico ampliado para validación física posterior.

- 2.9.3: exportación clásica JPEG/PNG8 por bandas sin alterar la receta original, lectura acotada para salida 16 bits.

- 2.9.4: histograma coherente con formato de salida, estimación y guardia de operaciones de gran consumo.

## Sincronización 2.9.4
Edición estática pública del editor de Sites; mismo motor y catálogo, rutas relativas al repositorio, PWA con conexión (sin caché de fotografías). Los diagnósticos sintéticos no sustituyen las pruebas físicas de 12/24 MP, instalación y rendimiento en dispositivos.

## Sincronización 3.1.0-rc.1
Recorte, encuadre, rotación, volteos y enderezado voluntarios, reversibles y matemáticos. Se mantienen los 30 filtros, el historial y los proyectos, con exportación JPEG/PNG/TIFF16/PNG16 y sin ampliar píxeles. La geometría se aplica después del revelado; las máscaras y el grano conservan sus coordenadas originales. Candidata a validación física de 12/24 MP en PC, Mac, iPad y Android. Edición pública estática: rutas relativas y PWA sin caché de fotos; no incluye MCP ni la autenticación privada de Sites.

## Sincronización 3.2.0 — Rendimiento
Web Worker CPU para exportación, lotes, diagnóstico e histograma completo; bandas transferibles con cancelación inmediata, caché incremental acotada y revelado RGBA16 optimizado sin cambiar las recetas oficiales. Edición pública estática: rutas relativas al repositorio, manifiesto PWA e instalación según el navegador, sin MCP ni autenticación privada. Seis diagnósticos sintéticos del motor en dispositivos físicos, 66/66 controles superados a 12/24 MP en MacBook Pro, Android e iPad; Windows y pruebas manuales pendientes. Las mediciones se realizaron en Sites, no certifican el despliegue Pages. Registro agregado: [VALIDACION_FISICA_3.2.json](docs/VALIDACION_FISICA_3.2.json).\n
## 3.2.1 — Precisión alta GPU y PWA
Consolida 3.2.1-rc.1/rc.2: vista previa híbrida de niveles/curvas RGBA16 y óptica float32 con paridad y selección adaptativa por dispositivo. Exportación, geometría integral e histograma completo CPU por bandas. 27/27 controles y 453/453 casos ópticos sintéticos en MacBook Pro, Android e iPad; rendimiento real a gran resolución y controles manuales pendientes. Diagnóstico schema 5 distingue recursos PWA del motor, permite copiar la dirección y comprobar instalación. Confirmación manual de funcionamiento del iPad sin nuevo JSON. La edición Pages es pública y procesa fotos localmente, sin MCP ni autenticación.
