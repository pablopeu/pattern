# Arquitectura

## Documento canónico

`src/app/model.ts` define el proyecto serializable. Una geometría fuente existe una vez. Un patrón contiene geometrías, generador con versión/semilla y simetría; una aplicación enlaza un patrón y un perímetro mediante una matriz. Una aplicación congelada incluye un snapshot del patrón.

React es la interfaz. Paper.js es un servicio geométrico temporal, no el formato persistente ni una segunda copia editable del documento. Las operaciones crean paths sin insertarlos y los liberan al terminar.

## Módulos

| Directorio | Responsabilidad |
|---|---|
| `app/` | Contratos, ejemplos, estado e integración |
| `editor/` | Interacciones, dibujo, selección, inversas de instancias, viewport e historial |
| `geometry/` | Matrices afines, unidades, Bézier y adaptadores Paper.js |
| `symmetry/` | Generadores de grupos, cierre, redes, dominio fundamental, guías y verificación |
| `generators/` | Familias determinísticas, colocaciones y subdivisión Penrose |
| `fill/` | Disposición planar, candidatos, vínculos, órbitas y worker cancelable |
| `patterns/` | Evaluación del motivo y culling de sus transformaciones |
| `application/` | Perímetros, agujeros, intersecciones y conversión de trazos |
| `export/` | SVG, worker cancelable, DXF, raster y densidad física |
| `persistence/` | Esquemas, validación semántica, migraciones, IndexedDB, SVG y presets |
| `ui/` | Controles contextuales, paneles, estilos y exportación |
| `scripts/` | Servicios LAN, monitor, benchmark y verificaciones independientes |

## Evaluación

```
Geometría fuente → generación de motivo/colocaciones → operaciones de simetría
→ traslaciones visibles → transformación de aplicación → máscara/recorte → exportación
```

Warp Grid deforma el motivo antes de aplicar el grupo. Esto conserva las simetrías de la órbita completa. Penrose interrumpe la repetición y devuelve una región finita. Cambiar de generador conserva la fuente; convertirlo a paths es una acción explícita y reversible.

La clasificación matemática proviene de la construcción, no del aspecto visual. La verificación adicional comprueba preservación de red y cierre del grupo módulo traslaciones.

## Renderizado

El editor usa SVG. Las geometrías están en `<defs>` y las instancias usan `<use>`. Sólo se enumeran traslaciones que pueden contribuir al viewport, considerando la extensión real del motivo y sus colocaciones. El pan y zoom pertenecen al viewport, no transforman coordenadas del documento.

Cuando `instancias × objetos` supera 15.000, la vista reutiliza un `<pattern>` SVG con la base de red real. El navegador puede cachear una celda y repetirla. La edición sigue siendo vectorial: el hit test resuelve la transformación correspondiente y usa su inversa. Esta optimización no cambia la exportación ni el documento.

La vista dividida monta dos vistas del mismo estado. Los borradores de dibujo entran en el modelo de pantalla durante pointermove. Un arrastre se confirma como una operación de historial al terminar; los sliders agrupan pointerdown/pointerup.

## Estado e historial

`useStudio` mantiene el proyecto actual y un historial acotado a 100 estados inmutables. Los borradores no agregan cientos de acciones. Undo/redo sustituye el documento canónico; la escena se deriva nuevamente. Los parámetros del estudio se guardan con el proyecto; los perfiles de trabajo y experiencia viven en almacenamiento local separado.

La edición desde una instancia aplica la inversa de la colocación/simetría para mover la fuente; los nodos añaden la inversa de la matriz del objeto. No se materializan clones independientes al mover una copia.

## Exportación

Un Web Worker evalúa, expande y recorta la geometría. Cancelar termina el worker. La vista previa muestra el mismo SVG que origina la descarga. Para PNG/JPEG, Canvas rasteriza ese SVG al tamaño físico/DPI solicitado y se escriben pHYs/JFIF correctos.

Paper.js calcula intersecciones de regiones y curvas abiertas. Clipper construye contornos de trazos con aproximación controlada antes de aplicar la matriz afín, conservando escalas no uniformes. DXF usa subdivisión adaptativa de Paper.js en coordenadas físicas ya transformadas.

## Operación

`dist/` sirve el editor estático sin Node ni Python en producción; las publicaciones opcionales requieren PHP8.1+. Vite y el monitor Python sirven únicamente al desarrollo/revisión LAN. El monitor permite tres rutas HTTP explícitas; no sirve el repo ni los logs de sesiones. Los proyectos permanecen en IndexedDB del cliente o JSON descargado.

## Evolución v2

`src/symmetry/config.ts` centraliza la resolución pura de Libre/propia/heredada, las configuraciones por grupo, el congelado efectivo y la verificación conservadora de una celda rectangular común. Canvas, galería y exportación consumen patrones resueltos; las aplicaciones vinculadas resuelven contra la principal confirmada y las congeladas almacenan un conjunto autónomo.

El orden es `G · P · Q · S`: operación/traslación de grupo, colocación independiente del patrón, colocación del generador y transformación del objeto. Cambiar grupo modifica sólo configuración y perfiles. Adaptar a celda modifica P; cambiar origen/orientación conjuga las operaciones y rota la red, conservando las coordenadas fuente absolutas.

`editor/capture.ts` produce candidatos ordenados por prioridad explícita, hit geométrico, distancia de referencia e ID estable. El contexto del gesto guarda patrón, herramienta, matriz C e inversa. Cada punto usa C⁻¹ hasta finalizar; cada nodo existente añade la inversa del objeto. El orden de nodos SVG no elige el contexto.

`SymmetryGallery` agenda las 27 miniaturas después de 180 ms y cede el hilo entre opciones. Comparte una generación de motivo por tanda; cancela por firma de contenido y conserva las miniaturas anteriores. Las preferencias sin cambios geométricos no cancelan una tanda útil. Durante gestos de canvas/sliders la generación se suspende; URLs SVG e iconos se cachean para evitar recodificación y reconstrucción por cada punto. Hover se aloja fuera de Project/History/IndexedDB y sólo afecta los patrones correspondientes al objetivo del preview.

La composición reutiliza `patterns[]` como capas visibles ordenadas. Cada conjunto mantiene generador, modo y colocación; no se introduce un scene graph. El SVG compuesto asigna prefijos a las referencias locales de cada conjunto y los demás formatos reutilizan la misma geometría efectiva. Un friso, radial, Libre o Penrose no certifica una baldosa bidimensional común.

Los trazos se registran una vez al iniciarse y su contenido final actualiza las versiones históricas que contienen ese ID. Así un cambio de grupo durante una Pluma abierta sigue siendo una acción separada, y undo no recupera un path parcialmente capturado. El viewport de cada canvas permanece estable al cambiar entre Diseño y Patrón.

## Incremento v2.1

`structure.ts` deriva marcas con una isometría testigo T(Bn)G, no sólo con representantes de una celda. Incluye centros intermedios, ejes deslizantes y marcos girados. Recorta al viewport y deduplica coincidencias; los centros conservan su orden máximo. Un caché de contenido acotado evita recomputar cuando sólo cambia una fuente. El renderer aplica opacidad al grupo completo y vector-effect para grosor visual constante. Las miniaturas usan el mismo cálculo, las exportaciones no lo reciben.

`tiling/tiles.ts` construye vértices, bordes emparejados, redes, colocaciones y contornos únicos. `validate.ts` contrasta esas construcciones con Paper.js. La definición opcional permanece separada del generador y de las fuentes. `TilePanel` y `TileEditor` actualizan nodos/tangentes normalizados mediante el historial existente; no materializan vecinos editables.

`buildScene` compone una escena interior de motivo, sus continuaciones por adyacencia y las copias de la tesela. El renderer comparte una plantilla vectorial recortada, con contornos deduplicados externos. La captura filtra las copias por su clip real, incorpora la matriz exterior y mantiene una inversa fija.

`materializeTiling` crea únicamente una plantilla temporal para exportaciones expandidas/DXF. Reutiliza el mismo interior y el recorte real, conservando aplicaciones vinculadas/congeladas. SVG editable conserva defs/use y clips; los demás formatos usan la geometría derivada. Contornos se solicitan aparte y no se convierten accidentalmente en bordes duplicados para corte.

Esquema nativo 3 y presets 3, con lectura compatible v1/v2; formato geométrico canónico intacto. El logo del usuario es un asset PNG local de Vite, sin servicio remoto.

## Estilos, contornos y Fill · v2.2

El contrato `DrawingStyle` es compartido por geometrías, estilo vigente y presets. El panel derecho aplica parches de atributos; seleccionar no modifica los valores vigentes. La política explícita para cambios desde selección y los gestos continuos se integran con el historial del documento.

`geometry/stroke-outline.ts` deriva contornos con guiones/perfiles a partir del eje editable. Canvas, miniaturas y exportación usan ese motor. Preview puede mostrar un eje naranja con error y acceso a corregir; exportación exige contorno válido. Culling y hit-testing consideran el alcance físico del perfil y las afinidades, con comprobación del contorno para no seleccionar fuera de un extremo fino.

Fill construye una disposición planar en un worker con Paper.js: intersecciones cúbicas, subdivisión, medias aristas y caras con agujeros. Hover reutiliza el índice y limita mensajes en vuelo. Cada clic o toque captura punto y estilo, se encola por separado de hover y crea o recolorea una fuente reversible; cerrar el panel o retirar el puntero no pierde el clic. Cambiar realmente los límites invalida los clics pendientes.

Las regiones que no admiten una sola fuente propagada exacta usan una órbita concreta verificada. `patterns/layers.ts` comparte el orden entre regiones independientes y tandas de motivo. Los vínculos recalculados se incorporan a la misma revisión de geometría; el recálculo explícito es una operación cancelable independiente. Los snapshots de aplicaciones congeladas usan sus propios datos, también al exportar.


## Navegación contextual v2.3

App coordina siete categorías mediante ui/navigation.ts, sin modificar el
proyecto. Panels conserva la pestaña de cada categoría durante la sesión y
se pliega con hidden sin desmontar el contenedor. ObjectProperties reutiliza
los handlers anteriores de geometría en la derecha. StylePanel organiza
colores/trazo/perfil/Fill/paletas/presets/objeto/opciones y conserva estilos
vigentes o de selección. Los puntos de perfil, colores e instancias extensos
se seleccionan explícitamente, evitando columnas crecientes de controles.

SymmetryGallery mantiene un selector compacto y un catálogo modal paginado
según ancho. Ambos llaman changeSymmetryChoice; hover usa preview transitorio.
Recientes se guardan en sessionStorage y favoritos en localStorage, fuera del
JSON y del historial. Los controles de red y colocación tienen tabs separadas.

CommandPalette filtra un registro de handlers de App (herramientas, categorías,
simetrías, creación, grosor, archivo/exportación). No ejecuta otra lógica
geométrica. Modal usa dialog.showModal para fondo inerte, foco acotado,
Escape y retorno al disparador. Exportación/importación/biblioteca/ayuda usan
la misma base. No se añaden dependencias de runtime ni se modifica el motor.


## V3.0 · Composición finita separada de la fuente

composition/model y functional describen recetas/operadores; evaluate compila
un árbol acotado en matrices, IDs de hoja y niveles. composition/generated
normaliza el marco fuente y compone las colocaciones del generador existente.
Scene conserva geometrías canónicas y expone metadatos de disposición finita.
La composición suspende la repetición wallpaper y la cobertura de teselas,
conservando sus parámetros para volver a ellas. No implica teselación exacta.

sceneLayers comparte geometría/colocaciones por nivel entre SVG de pantalla y
exportador. El primer relleno del motivo puede variar de color; ojos/trazos y
contrastes conservan el estilo. Captura conserva IDs determinísticos y matrices
inversas; Fuente pura muestra el motivo original. Modos de vista/encuadre quedan
fuera del historial geométrico. JSON5 y presets5 conservan recetas/procedencia.

CompositionPanel se aloja en Simetrías → Composición. ExampleGallery es modal,
busca/filtra/pagina proyectos originales y los8 ejemplos clásicos. No introduce
un editor alternativo, un rail nuevo ni un servicio de producción.

## Uniones persistentes y preferencias de trabajo

Los nodos pueden compartir junction ID y marco de instancia. El motor de
restricciones en editor/junctions.ts propaga coordenadas/transformaciones sin
copiar fuentes; useStudio lo aplica a cambios del modelo, incluidos los números
del inspector. Separar un extremo persiste una marca explícita. El contexto de
clic derecho es transitorio, y la subdivisión de Casteljau conserva la curva.
Archivo/preset6 protege estos vínculos frente a lectores anteriores.

app/work-preferences.ts mantiene un perfil validado en localStorage separado
del documento y de undo. Se escribe por cambios explícitos, se aplica al cargar
y al crear estudios; los valores geométricos de arranque quedan fuera del perfil.
Los fondos artísticos de archivos/ejemplos no se reemplazan. La recuperación y
el JSON siguen funcionando cuando localStorage está bloqueado.

Fill muestra un selector HSV propio con teclado/puntero/táctil, HEX opcional
inferior y color inicial azul. Elegir color en los controles de relleno activa
la herramienta y actualiza el color vigente. sceneLayers ordena rellenos
regionales bajo los ejes de su conjunto; la paleta de composiciones conserva
la misma clase de color primaria al separar siluetas y detalles.

## Carga de funciones y catálogo

App mantiene el editor y el guardado disponibles y carga ocho diálogos al abrirlos.
`ui/DeferredDialog.tsx` cachea sólo el módulo de cada función; conserva el lienzo
montado y muestra una espera modal cancelable. Una descarga fallida ofrece cerrar
para guardar y recargar; cancelar evita aperturas tardías. El estado propio del
diálogo se crea nuevamente al abrirlo, no se comparte con otras sesiones.

ExampleGallery usa `examples/catalog-metadata.json`, una proyección de presentación
sin geometría ni constructores, y miniaturas ya capturadas con el motor real.
`npm run examples:metadata` regenera esa proyección mediante Vite en middleware,
sin abrir otro puerto LAN. Una regresión compara los23 descriptores con el catálogo
canónico y comprueba sus imágenes locales. Los cambios de texto se realizan en sus
fuentes y se regenera la proyección; no se mantiene otra descripción a mano.

`examples/lazy-entry.ts` deriva metadatos del constructor sólo cuando un consumidor
los pide y conserva únicamente esos metadatos. `examples/load.ts` carga los
constructores y crea sólo el estudio elegido; una selección cancelada no construye
su proyecto al finalizar la descarga. En esa ruta, los constructores históricos quedan en otro
módulo, consultado sólo para identificadores antiguos. La API síncrona del catálogo
se conserva para fixtures, regresiones y herramientas.

## Archivos, cámara y reconciliación

`app/useProjectFiles.ts` coordina guardar, abrir JSON, SVG, presets y biblioteca.
Recibe un puerto tipado de16 campos/acciones del estudio y notifica el guardado
normal a App; la sugerencia de compartir sigue siendo decisión de App. No posee
historial, selección geométrica ni cámara. Conserva validación previa, bloqueo
por error de IndexedDB y comprobación de identidad del documento antes de continuar
una sustitución pendiente. Las mutaciones pasan por change/load y la protección
existente de reemplazo.

`ProjectFileDialogs.tsx` contiene inputs y vistas de esos flujos. Recibe estado y
acciones de archivos; no recibe Studio ni geometrías. Guardado, protección e
importación mantienen su orden respecto del resto de diálogos, sus portales,
etiquetas y disponibilidad inmediata, incluso si un módulo diferido falla.

`editor/useCanvasViewport.ts` posee vista, tamaño, refs del SVG/contenedor, reset
centrado y ResizeObserver. Su única entrada es el contador de reset de vista;
no recibe Studio ni documento. Conserva el flushSync que actualiza tamaño y
viewBox juntos antes del paint. Zoom/fit, captura, inversas y gestos siguen en
Canvas; no se extraen por obligación de bajar un conteo de líneas.

`app/reconcile-project.ts` aplica invariantes sobre un borrador ya clonado: uniones
de patrones/perímetros, vínculo Fill ante edición manual o derivada, estilos
uniformes de selección y referencia de la visualización. No usa React, almacenamiento,
reloj ni historial. useStudio conserva el orden recipe → preferencias de trabajo →
reconciliación → timestamp → commit. Los anteriores documentos no se modifican.

Esta separación organiza responsabilidades; no cambia la estrategia de snapshots,
structuredClone o historial.

## Instantánea del autoguardado

`persistence/storage.ts` serializa una vez, valida ese texto y captura su ID antes
de esperar la apertura de IndexedDB. La misma cadena se escribe en `last` y en
`project:<id>` dentro de la transacción existente. Una mutación posterior del
objeto del llamador no altera el contenido validado ni la clave de biblioteca.
Se conservan formato JSON7, validación completa, espera de600ms y recuperación.

`scripts/profile-editing.mjs` mide por separado clonado, reconciliación, commit,
serialización, validación y transacción real en un navegador aislado. También
arrastra un nodo de100 fuentes, verifica un commit por gesto y comprueba
undo/redo/recarga. El historial conserva100 estados; los datos medidos no justifican
reescribirlo todavía. Los tiempos de desarrollo incluyen React dev y viajes
Playwright; no son latencias garantizadas de producción ni mediciones de memoria.
