# Continuidad de Pattern Studio

## Imagen superpuesta · 30 de diciembre de 2026

Capas permite cargar una guía PNG, WebP o JPEG con opacidad, visibilidad,
escala y posición. Por defecto queda fija en pantalla. Anclar al dibujo
la vincula a las coordenadas del lienzo. Vive en la pestaña hasta quitarla
o recargar, fuera del proyecto, el historial y las exportaciones.
README incluye la plantilla de remera y una captura real con El cielo entre las alas.

FAST, INTEGRATION y FULL PASS. 1225 unitarias, 248 E2E, 37 de infraestructura
y 8 estáticas por instalación. Prueba adicional en LAN con vista dividida,
escala, opacidad cero, eliminación y descarga de SVG sin la guía.
Evidencia en `.runtime/qa/2026-12-30T19-28-46-683Z-a5992077/report.json`.
Pendiente la revisión visual de Pablo en LAN.

## Autoguardado · 28 de diciembre

En QA de GitHub 52367455608, snap.spec.ts leyó un solo relleno mientras el
lienzo mostraba dos y el indicador decía Guardado local. Se reprodujo la
confirmación tardía con transacciones reales de IndexedDB. Cada edición
marca el guardado pendiente y descarta avisos de escrituras anteriores.
La nueva prueba falló antes del cambio. Después, 6/6 ejecuciones dirigidas
y FAST, INTEGRATION, FULL PASS. 1225 unitarias, 247 E2E y 8 estáticas por
instalación. Evidencia en `.runtime/qa/2026-12-28T20-10-26-889Z-f51222b8/report.json`.
La nueva ejecución remota queda pendiente de notificación de GitHub.

## Aves y peces y Bandada naranja · 28 de diciembre

Dos versiones del pez con cola bifurcada, aleta y perfil nuevo. Reconstrucción
manual de las 24 aves de la celda de Bandada naranja y marfil. Regresión de
costuras cúbicas en ambas direcciones, áreas y cruces. Miniaturas y lámina
regeneradas y verificadas en LAN. FAST e INTEGRATION PASS. 1225 unitarias,
246 E2E y 8 estáticas en raíz. Evidencia en
`.runtime/qa/2026-12-28T19-19-25-239Z-8ec56106/report.json`.
Pendiente la valoración artística de Pablo. Los 14 estudios son adaptaciones.

## 14 estudios de Escher · 28 de diciembre

42 fichas públicas. Las 14 nuevas cargan por separado su archivo nativo
de docs/examples. Doce p1 y dos composiciones finitas. Lámina reproducible
con `node scripts/capture-gallery.mjs --escher --sheet`. Para las miniaturas
usar el mismo comando sin --sheet. Verificados los 14 guardados y la lámina
en LAN. FAST, INTEGRATION y FULL PASS. 1224 unitarias, 246 E2E y 8 estáticas
por instalación. Evidencia en `.runtime/qa/2026-12-28T19-02-55-797Z-8d2572b9/report.json`.
Pablo pidió mejorar el pez de Aves y peces y algunas aves de Bandada naranja.

## Paletas y Referencias · 28 de diciembre

Tres pares complementarios y trazos interiores reducidos en Encastres.
Diez copias en public/references/escher con créditos y enlace de derechos.
Originales en docs/escher, sin modificar. Imágenes verificadas en LAN en
español e inglés, escritorio y móvil. FAST, INTEGRATION y FULL PASS.
1223 unitarias, 245 E2E, 8 estáticas por instalación. Evidencia en
`.runtime/qa/2026-12-28T16-18-57-212Z-a43da6ad/report.json`.
Próximo incremento solicitado por Pablo, convertir cada dibujo de las diez
referencias en un estudio independiente, separando las páginas con varios.

## Revisión de Encastres · 28 de diciembre

Cola ahorquillada más fina y plumas de cola en las golondrinas. Mariposas
con antenas, tórax, abdomen segmentado y nervaduras nuevas. En Del aire a la
seda dos especies completas comparten una curva asimétrica. La nueva pieza
sustituye a la versión híbrida en el catálogo. Se conservan los 28 estudios.
Referencias visuales de Pablo consultadas localmente, sin incorporarlas.
Lámina verificada en LAN (124 instancias) y galería a 390 y 1440 px.
FAST e INTEGRATION PASS, 1223 unitarias, 245 E2E y 8 estáticas en raíz.
Evidencia en `.runtime/qa/2026-12-28T16-04-18-283Z-c19921ad/report.json`.
Pendiente la valoración visual de Pablo sobre la lectura de ambas especies.

## Encastres · 28 de diciembre

Tres estudios editables al inicio de la galería (28 obras en total). Las
golondrinas y las mariposas teselan por separado. Del aire a la seda enlaza
las dos tramas con alas mixtas. Se conservan las 25 estampas previas.
`node scripts/capture-gallery.mjs --proof` produce `docs/images/encastres.svg`
con los mismos contornos sin talla en la segunda fila. Verificados en LAN
los seis paneles, las 98 instancias y la categoría a 390 y 1440 px.
Pruebas de costuras Bézier, área, cruces, persistencia y recarga. FAST e
INTEGRATION PASS, 1223 unitarias, 245 E2E y 8 estáticas en raíz.
Evidencia en `.runtime/qa/2026-12-28T15-40-20-673Z-def55c91/report.json`.
Pendiente la revisión artística de Pablo antes de reorganizar las obras previas.

## Galería de 25 estampas · 28 de diciembre

23 obras nuevas (16 grabados y 7 remolinos) más las dos carpas. Archivo de
aprendizaje separado para las 23 fichas históricas y sus regresiones. Lámina
vectorial en `docs/images/estampas.svg`. Verificación LAN en español e inglés,
25 obras sin fichas antiguas. FAST, INTEGRATION y FULL PASS. Evidencia final
`.runtime/qa/2026-12-28T14-10-54-444Z-efee543b/report.json` con 1219 unitarias,
242 E2E reutilizadas de 32 archivos y 8 estáticas por instalación. Sigue
pendiente la apreciación visual de Pablo. Servicios 4173 y 4174 activos.

## Estampas · 28 de diciembre

El ojo de la marea abre la galería. Contracorriente muestra la pareja plana.
Filtro Estampas, dos JSON nativos y dos SVG en README. Se conservan los 23
estudios anteriores. INTEGRATION PASS en 664 s, 1196 unitarias, 239 E2E,
8 estáticas y 37 de infraestructura. Evidencia en
`.runtime/qa/2026-12-28T03-10-32-671Z-d7b8488c/report.json`.
Próximo paso de curaduría pendiente de revisión visual de Pablo. Servicios LAN
4173 y 4174 activos. El monitor devuelve primaria sin datos.

## Feedback de ajustes del header · 3 de diciembre

Menú recuperado como Ajustes/Settings, siempre visible. En móvil usa la segunda
fila junto a los contextos. Popover anclado al disparador y sobre el panel/rail
al abrir; modos en flujo y título oculto hasta900px para conservar las acciones.
2 regresiones nuevas recorren10 anchos320–1440px en español/inglés:3 selectores
visibles y con bordes/centro accesibles, preferencias persistentes y documento
intacto. FAST final PASS8 E2E/44s. INTEGRATION PASS51 unitarias,174 E2E y8 estáticas,
build correcto (366s). Evidencia
.runtime/qa/2026-12-04T02-18-06-836Z-92580c56/report.json.
Primera INTEGRATION cancelada para corregir la superposición móvil; no se usa su
E2E parcial. Detalles en PROGRESS. Logo/originales y servicios LAN conservados.

## Feedback de header · 3 de diciembre

Sobre9dfaf2c: logo invertido y mezcla screen al resolver tema oscuro, también
con detección automática inicial del sistema. Tema claro conserva multiply y el PNG
original. Comprobación visual real desktop1440/móvil390 en ambos temas, correcta.
QA FAST PASS8 unitarias/68 E2E (148s). INTEGRATION PASS8 unitarias/68 E2E
reutilizadas,8 estáticas y8 aperturas diferidas, build correcto (41s).
Evidencia .runtime/qa/2026-12-03T21-58-25-078Z-c00fae93/report.json.
Limitación preexistente observada: la interfaz no sigue cambios del tema del SO
en caliente; no afecta la inversión al resolver/iniciar el tema oscuro.

## Prioridad vigente

Saneamiento incremental autorizado por Pablo. Base publicada df762a2: diálogos
bajo demanda, archivos/cámara/reconciliación separados y QA ampliada. Este
incremento perfila historial y autosave y elimina serializaciones duplicadas.
Conservar fuente canónica, regresiones, atribuciones, logo y ambos servicios LAN.

## Incremento actual

- autosave captura texto validado e ID antes de esperar IndexedDB; ambas claves
  reciben la misma instantánea. Corrige cambios del objeto entre validación y
  escritura y reduce3→1 serializaciones por guardado, conservando la transacción.
- Perfil reproducible en navegador aislado: estudio real test1-corregido y cargas
  de100/1000 fuentes,16 muestras tras3 calentamientos por etapa. Comparación con
  sólo autosave de df762a2, sin alterar el árbol ni el servicio LAN.
- Medianas locales autosave:4,4→3,5ms (estudio real),2,4→2,0ms (100 fuentes),
  24,8→19,5ms (1000). No son promesas de producción ni mediciones de memoria.
- Arrastre real de25 movimientos:1 commit,0,2ms de commit; undo/redo/recarga
  conservan la geometría. Historial100 estados y clonado quedan intactos.
- FAST dirigida PASS8/8 E2E, incluidas2 regresiones nuevas con IndexedDB real.
  FULL PASS36 pasos/594s:37 infraestructura,1194 unitarias,235 E2E y16 estáticas.
  No incorporar PRD locales ni regenerar fixtures.

## Siguiente

- Si hacen falta más mejoras de interacción, medir render compilado y memoria
  retenida con estudios complejos antes de rediseñar snapshots o reconciliación.
  El perfil dev incluye React de desarrollo y viajes Playwright.
- Siguen pendientes Fill linkeado en ciertos ejemplos, galería restante y
  telemetría del monitor. El saneamiento global no se declara terminado.

## Operación y evidencia

LAN4173/4174 conservados. Monitor con primaria/secundaria null y observación vieja;
no inferir cupo. Push a main autorizado; no inspeccionar Actions/FTP después.
FAST .runtime/qa/2026-12-03T21-03-39-340Z-9e5ccdce/report.json.
Perfiles y CPU en .runtime/editing-{baseline,after}-isolated.json/.cpuprofile.
FULL .runtime/qa/2026-12-03T21-06-36-034Z-e3a0eea6/report.json:
227 E2E ejecutadas+8 reutilizadas de FAST,21 validadores independientes,PHP37,
12 enlaces reales y16 aperturas diferidas. Ambos builds correctos.
Datos de ejecución privados.

[Historial](history/CONTINUITY_through_2026-11-24.md) · [Progreso](PROGRESS.md) ·
[Estado](STATUS.md). URLs públicas con <IP_LOCAL>.
