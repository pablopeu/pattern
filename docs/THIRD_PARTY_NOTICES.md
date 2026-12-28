# Dependencias y referencias

Los avisos completos de las dependencias distribuidas se generan desde los paquetes instalados y se incluyen en [public/THIRD_PARTY_NOTICES.txt](../public/THIRD_PARTY_NOTICES.txt). `npm run notices` los actualiza y `npm run build` los copia a `dist/`.

## Dependencias de ejecución

| Paquete | Uso | Licencia declarada |
|---|---|---|
| React / React DOM / scheduler | Interfaz | MIT |
| Paper.js (paper-core) | Paths, Bézier, booleanas, recorte y flattening; sin compilador PaperScript | MIT |
| clipper-lib | Construcción robusta de contornos de trazo | BSL-1.0 |
| idb | IndexedDB transaccional | ISC |
| Zod | Validación y contratos de persistencia | MIT |
| Lucide React | Iconos vectoriales | ISC |
| gifenc | Codificación GIF local para animaciones | MIT |

Las versiones exactas y transitivas están fijadas en `package-lock.json`. TypeScript, Vite, Vitest y Playwright son herramientas de desarrollo, no servicios requeridos en producción. No hay CDN ni fuentes remotas.

## Referencias inspeccionadas el 19/11/2026

- [Patturn Studio](https://patturn.studio/): organización de paneles, Freeform/Rectangular/Circular, Warp Grid y dirección visual. Se inspeccionó su página pública; no se copiaron assets, branding ni código propietario.
- [Eschersketch](https://github.com/levskaya/eschersketch): `symmetryGenerator.js`, herramientas de dibujo y licencia MIT. Se contrastaron generadores de grupos y orientación de espejos.
- [guilbep/patterns](https://github.com/guilbep/patterns): simetrías, distinción p3m1/p31m y Penrose, licencia MIT. El repositorio actual tiene un alcance distinto de la descripción breve del PRD; se inspeccionó el código disponible, no se asumió que la descripción equivaliera a una biblioteca.
- [SVG Pattern Generator](https://github.com/ratpi-studio/svg-pattern-generator): arquitectura de generadores, curvas guilloché/trocoidales y controles contextuales; licencia MIT.
- [vladstudio/patterns](https://github.com/vladstudio/patterns): empaquetado mediante cápsulas, PRNG y determinismo; licencia MIT. No se incorpora el packer porque la distribución sin solapamiento no es requisito central del PRD.
- [Paper.js PathItem](https://paperjs.org/reference/pathitem/) y [Project](https://paperjs.org/reference/project/): booleanas, `intersect(trace:false)`, importación y proyectos temporales.
- Inkscape [Tiling tool](https://wiki.inkscape.org/wiki/Tiling_tool) y [OnCanvasSymmetryTool](https://wiki.inkscape.org/wiki/OnCanvasSymmetryTool): clones enlazados y edición desde instancias.
- [SVG del W3C](https://www.w3.org/TR/SVG/), MDN [pattern](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/pattern) y [clipPath](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/clipPath): coordenadas, repetición y recorte.

El motor del proyecto tiene implementación propia de los contratos y transformaciones matemáticas descritos. Las operaciones geométricas robustas reutilizan Paper.js y Clipper. Hasta v2.3 no se incorporó código de aplicaciones de referencia; las incorporaciones v3.0 se detallan al final. La subdivisión Penrose y Mulberry32 implementan algoritmos matemáticos conocidos; su salida y versión están documentadas y comprobadas mediante pruebas.

## Referencias conceptuales de v2

- [iOrnament: funciones](https://science-to-touch.com/en/features.html) y [demos](https://science-to-touch.com/en/demos.html): dibujo continuo con copias actualizadas y composición de capas. No se copian interfaz, assets ni código.
- [Bridges 2025, artículo 5](https://archive.bridgesmathart.org/2025/bridges2025-5.html): relación entre dibujo, operaciones de simetría y exploración visual.
- [The Mathematical Intelligencer, DOI 10.1007/s00283-025-10492-0](https://link.springer.com/article/10.1007/s00283-025-10492-0): referencia conceptual; la ficha publica el artículo en marzo de 2026 aunque el identificador incluya 2025. No se incorpora motor hiperbólico.
- [The Symmetries of Things, editorial Routledge](https://www.routledge.com/The-Symmetries-of-Things/Goodman-Strauss-Conway-Burgiel/p/book/9781568812205): vocabulario de simetría, grupos y dominios fundamentales.

V2 conserva las mismas dependencias de ejecución y licencias; no incorpora bibliotecas nuevas ni recursos remotos en producción.


## Recursos del incremento v2.1

`icono.png` fue aportado por el usuario y se integra sin modificar el bitmap. No procede de iOrnament ni de otra referencia investigada. Las construcciones de teselas y el overlay son código propio sobre las matrices y dependencias ya existentes; no se añaden paquetes ni servicios externos.


## Recursos v3.0 y referencias visibles

- TactileJS, Craig S. Kaplan: `lib/tactile.js` sin modificaciones, commit
  fd58ec372a4398e3dfc22663d120da186790834e, BSD-3-Clause. Motor isoédrico
  en src/vendor/tactile; licencia original y atribución incluidas en los avisos
  distribuidos. El adaptador TypeScript, validación y pruebas son propios.
- Composición funcional y cuatro ejemplos de peces/aves: implementación y
  vectores originales. La galería nueva incorpora además los datos del pez de
  Programming with Escher bajo GPL3, detallados a continuación.
- Los repositorios de hiperbólicas y otras familias se agregan al registro
  cuando son consultados. Consultar no significa que todo su código esté integrado.

**Referencias**, junto a la ayuda de atajos, abre un modal con scroll y enlaces
a los repositorios consultados, bibliotecas y referencias visuales/matemáticas.
La lista visible se mantiene en src/ui/ReferencesDialog.tsx. El enlace de avisos
completos funciona también en despliegues estáticos dentro de una subcarpeta.

Pablo autorizó usar referencias open source, incluidas copyleft, y pidió mantener
las atribuciones sin dedicar trabajo a una investigación extensa de licencias.
Al integrar código se conservan su licencia y avisos originales.


Los12 tipos IH marcados se construyen con código y datos propios mediante
reflexiones, red primitiva y estabilizadores interiores. Su clasificación se
contrasta con Kaplan/Schattschneider; no son aliases de los81 tipos de Tactile
ni contienen imágenes de la tabla. El catálogo visible enlaza las referencias.

## Hat / Spectre · mathematical cores

Adapted headless subsets of Craig S. Kaplan's2023 BSD-3-Clause implementations:
[isohedral/hatviz](https://github.com/isohedral/hatviz), commit
4bb9d01999e4e84accc2a78d0fa279ef20b47263, and
[spectreviz](https://cs.uwaterloo.ca/~csk/spectre/spectreviz.tar.gz).
Full license in src/vendor/aperiodic/LICENSE and distributed software notices.
Original source/archive SHA256 recorded in upstream.json; changes documented
beside the modules. No P5 runtime, reference artwork, images or animations used.


## Girih · references only

[IkarosKappler/girih](https://github.com/IkarosKappler/girih) (GPL2) was consulted;
no code, approximate decoration coordinates, textures or artwork were copied.
The new implementation derives its polygons and contact rays mathematically,
with references to Kaplan2005 and the Bielefeld Tilings Encyclopedia. Existing
Paper.js/Clipper provide boolean regions; no additional dependency is bundled.


## Poincaré · mathematical core

[Poincaré Paint](https://github.com/pisan-labs/poincare-paint), MIT,
Copyright2026 Yusuf Pisan. Three unmodified headless modules (iso, geometry,
tiling), pinned commit38abc004bb57133c894b7abeb1e8b07a255d1b77; SHA256 and full
license in src/vendor/poincare. Distributed software notices include MIT terms.
No UI/editor/media/storage copied. Own finite-polygon adapter and certified
cubic projection in src/hyperbolic. User-facing representation remains pending.


## Datos del pez de Functional Geometry

Se conserva `fish.path` sin cambios desde
[mapio/programming-with-escher](https://github.com/mapio/programming-with-escher/blob/master/fish.path),
blob Git42b1b75631ba2fc678a1a9397db8bfe67c029ab9. GPL-3.0 íntegra en
src/vendor/escher/LICENSE y avisos distribuidos. Los JSON/miniaturas que usan estos
datos llevan procedencia y enlaces en su metadata. El notebook remite al pez de
Functional Geometry y a la versión de Micah Hahn. No se incorporan imágenes del
grabado ni su textura. El árbol afín se construye con los operadores propios de
Patterns; no se trasladó código Python a la aplicación. `README.md` del recurso
explica fuente y marco unitario. No se renormaliza el dibujo al bounding box.

## Datos vectoriales incorporados el 22/11/2026

- **Lagarto de Escher (estudio de referencia).** Silueta trazada por reox
  (https://www.reox.at/blog/posts/create_escher_lizard_tesselation/), que declara la
  obra en dominio público y deriva del dibujo de Sean Michael Ragan
  (https://www.seanmichaelragan.com/html/%5B2008-04-18%5D_MC_Escher_lizard_vector_art.shtml,
  también dominio público). Se reutiliza el contorno de 58 puntos del archivo SVG;
  las repeticiones (retícula 72 mm, rotaciones 120°) son de Pattern Studio. Se rotula
  como reconstrucción aproximada (`APPROXIMATED`). La obra original de M. C. Escher no
  se reproduce.
- **Perfiles Bézier de jaredly/tessellations (MIT).**
  https://github.com/jaredly/tessellations — `docs/rhombus-red.path` y `docs/hex.path`
  se incorporan verbatim como perfiles de arista de los estudios ornamentales. Licencia
  MIT del proyecto de origen.

- **Trazados de Openclipart (dominio público).** Los estudios de referencia
  «Night and Day · aves de dos motivos» (249414, donchico), «Peces con ojos ·
  mosaico GDJ» (295026–295028, GDJ), «Lagartos en espiral · reconstrucción»
  (357838, HenryM) y «Lagarto torturado · mosaico de referencia» (340157,
  HenryM) usan geometría medida de esos SVG publicados en dominio público. Los
  archivos originales no se redistribuyen; sólo se incorporan coordenadas
  convertidas a curvas editables, con la procedencia en el JSON de cada estudio
  y en el modal Referencias.

Fuentes adicionales consultadas (sin material redistribuido): einarwh/escher-workshop
(MIT, comparación), Evin Revello · Graphic_Design (sin licencia declarada),
Openclipart 167216 (escena submarina rasterizada, analizada sin integrar),
Paulo Henrique Siqueira · tessellation (sólo recursos raster). Detalle completo
en docs/ESCHER_VECTOR_SOURCES.md.

## M. C. Escher · Referencias visuales

Las diez imágenes de `public/references/escher/` se reproducen en la sección
Referencias. Incluyen reproducciones de obras de M. C. Escher, una portada y
páginas de publicaciones. Obras de M. C. Escher © The M.C. Escher Company.
Los derechos de las fotografías y ediciones corresponden a sus respectivos
titulares. La licencia del código no se extiende a estas imágenes.
[Información sobre derechos de reproducción](https://mcescher.com/licensing/).

### Adaptaciones de la galería

Los 14 archivos `docs/examples/escher-*.pattern.json`, sus miniaturas en
`public/examples/` y la [lámina de estudios](images/escher.svg) son adaptaciones
de las referencias anteriores. El número y la posición en cada ficha
identifican la imagen utilizada. Los títulos de la galería son descriptivos.
Se mantienen los derechos de las obras de origen, separados de la licencia
del software.

Se reconstruyeron a mano los perfiles compartidos de las imágenes 5, 6, 7,
8 izquierda y ambas mitades de 9. Para las otras ocho versiones se emplearon
Sharp y Potrace como herramientas locales de lectura y vectorización por tintas.
Estas herramientas no se distribuyen con la aplicación. Los estudios 2 y 3
conservan el encuadre finito, sin generar una repetición de la página impresa.
