# Avances

## 2026-11-19 · Inicio

- Inspección: repositorio nuevo, sólo PRD v1, sin commits previos ni archivos de implementación.
- Elegido stack React + TypeScript estricto + Vite, Paper.js para operaciones geométricas, SVG para instancias, IndexedDB local y pruebas Vitest/Playwright.
- Preparación del monitor de cupo con telemetría local real y reanudación de la misma conversación.
- Aplicación accesible en LAN (puerto 4173); panel de actividad independiente (4174). Sin publicación ni repositorios remotos.
- Pendiente: implementar y verificar todos los criterios del PRD. Este registro no implica funcionalidades terminadas.

## 2026-11-19 · Motor y primera versión integrada

- Modelo TypeScript independiente de React: geometría canónica, transformaciones, generadores, patrones, regiones y aplicaciones vinculadas/congeladas.
- Motor afín con inversas; 17 grupos periódicos, 7 frisos, Cn/Dn y restricciones de red. Penrose finito distinguido de un patrón periódico.
- Editor SVG con instancias reutilizables, herramientas vectoriales, trazado en vivo, selección, nodos/tangentes, pan/zoom y vista dividida. Capas, operaciones booleanas y conversión explícita de paramétricas a paths.
- Generadores determinísticos y ocho ejemplos editables. Paneles contextuales y parámetros numéricos.
- Autosave IndexedDB, archivo JSON versionado validado, importación SVG sanitizada con escala física explícita cuando falta.
- Exportador en worker con cancelación: SVG, raster, DXF y recorte geométrico mediante Paper.js. Falta validar sus flujos completos en navegador.
- Verificado: `npm run build` correcto y 29 pruebas Vitest correctas. Se corrigió una subdivisión Penrose detectada por las pruebas de áreas.
- Disponible por LAN: estudio :4173 y panel de avances/cupo :4174.
- Pendiente inmediato: Playwright y revisión visual; auditoría de importación, recorte expandido, continuidad, edición desde instancias y persistencia. Implementar faltantes del PRD detectados en esa auditoría.

## 2026-11-19 · Validación funcional y correcciones

- Navegador Chromium real: renderizado y capturas desktop, dibujo antes de soltar, edición de nodo desde copia reflejada, medidas 100×50 mm y round-trip JSON, sanitización y transformaciones SVG, cuatro formatos de descarga y SVG aplicado expandido sin máscara.
- Corregido guardado explícito: completa la transacción local antes de descargar el JSON, evitando recuperar un autosave anterior al recargar inmediatamente.
- Biblioteca de proyectos local: conserva archivos anteriores al crear proyectos o abrir ejemplos. Importación y exportación de presets con validación.
- Historial agrupa los movimientos continuos de sliders en una acción. La vista dividida permite seleccionar la fuente.
- Recorte expandido de todas las celdas, incluidas redes oblicuas; conversión de strokes antes de aplicar transformaciones afines, conservando escala no uniforme.
- 37 pruebas unitarias pasan: añadidas áreas de regiones fundamentales, agujeros, Bézier recortadas, DXF, copias congeladas y culling con motivos fuera del origen.
- Añadidas guías de región fundamental (Dirichlet), ejes, centros y vista de inspección de uniones con verificación algebraica de la red.
- Monitor: pruebas de umbral, reset real, ventana semanal y detección de reanudación fallida.
- En curso: benchmark exigido, pruebas E2E ampliadas, despliegue estático/offline y documentación final. El PRD todavía no se considera completado.

## 2026-11-19 · Rendimiento, interoperabilidad y despliegue

- Benchmark reproducible: 100 objetos fuente, Warp Grid, simetría p4m, región irregular y 336 celdas de red (2.688 operaciones). Motor mediana ~0,6 ms, p95 ~1,2 ms.
- Detectado cuello de botella de renderizado (~72 ms/cuadro); corregido con una celda SVG nativa reutilizada para escenas grandes. Parámetros: mediana ~17 ms, p95 ~21 ms; arrastre de nodos mediana ~33 ms, con picos que quedan documentados. Las mediciones no son garantías para geometrías arbitrarias.
- Exportación de región fundamental real y celdas SVG con `<pattern>`. Metadatos de simetría y unidades incluidos.
- PNG/JPEG con dimensiones y metadatos de 200 DPI confirmados por Pillow. SVG expandido renderizado por CairoSVG y DXF abierto por ezdxf: 36 polilíneas 2D, unidades mm.
- Build estático probado en raíz y subdirectorio `/pattern/` por HTTP, bloqueando recursos de Internet. Editor y worker de exportación funcionan sin backend.
- 53 pruebas unitarias correctas. E2E ampliadas a pluma, edición desde instancias rotadas, biblioteca/presets, rechazo de regiones abiertas, mosaicos rasterizados p1/p4g/p6m y aplicaciones congeladas con undo/redo.
- Mejorada validación semántica: matrices singulares, paramétricas incompletas, compound paths e identificadores duplicados se rechazan antes de sustituir el documento.
- Pendientes de cierre: corrida completa de pruebas tras los últimos cambios, auditoría visual final, documentación operativa y matriz de aceptación.

## 2026-11-19 · Auditoría matemática y de interacción

- Corregida la importación SVG para resolver explícitamente `preserveAspectRatio`, viewBox, unidades físicas y viewport sin viewBox. Paper.js no resuelve por sí solo todas esas combinaciones; ahora conserva las matrices y el escalado de los trazos.
- Conservados grupos SVG, opacidades, extremos y uniones. Las referencias locales se validan antes de expandirlas; ciclos, anidaciones/expansiones excesivas y SVG anidados no compatibles se rechazan con explicación.
- Añadido contorneado real de uniones bevel, extremos butt/square/round y tolerancia ajustada a la escala física.
- Corregida la duplicación de patrones y grupos: generan IDs independientes para no editar accidentalmente la fuente original.
- Inspector geométrico prioritario y contextual; los controles de simetría no se presentan para Penrose. Frisos identificados explícitamente como periódicos en una dirección.
- Validadas regiones submilimétricas y autointersectadas con área de paridad; se eliminó un mínimo de 1 mm en los bounds. Un perímetro sin área no sustituye el autosave válido.
- Última suite E2E completa: 17 casos correctos. Vitest ampliado a 56 casos; monitor Python: 4 casos correctos. En curso corrida final posterior a las últimas validaciones.
- Documentación operativa y técnica incorporada en los seis archivos requeridos. Falta registrar auditoría final y commit de cierre tras verificar de nuevo el build y el despliegue afectados.

## 2026-11-19 · Integración final verificada

- TypeScript estricto, 57 pruebas unitarias y 19 flujos E2E completos pasan. Se añadieron cancelación de rasterización sin descarga tardía y polígono paramétrico como perímetro sin alterar el motivo.
- Los componentes de una región se unen respetando sus fill-rules: los agujeros pertenecen a compound paths o a una Diferencia, sin inventar huecos al superponer formas independientes.
- Persistencia de resultados Paper.js con 12 decimales; JSON conserva sus datos sin una nueva cuantización al guardar/abrir.
- Archivo fuente formateado para revisión y mantenimiento, con comando reproducible `npm run format`.
- `npm ci` comprobado en una instalación aislada del lockfile, conservando el servidor de revisión activo.
- Build de producción correcto, chunks separados y dependencias locales. Se mantiene dist/ generado en esta máquina.

## 2026-11-19 · Cierre del PRD

- Corrida final: **57 unitarias, 19 E2E y 4 del monitor correctas**. TypeScript y build correctos.
- Build final probado en raíz y `/pattern/` con base explícita, por HTTP y bloqueando recursos de Internet. El worker funciona en ambos despliegues.
- Validadores independientes volvieron a pasar: CairoSVG, PNG/JPEG 1522×1301 a 200 DPI, DXF 36 polilíneas 2D en mm.
- Escucha LAN comprobada: HTTP 200 en estudio :4173 y monitor :4174. No es posible comprobar desde aquí la conexión física de la otra PC.
- Auditoría AC-01…AC-20 y límites en `docs/ACCEPTANCE.md`; instalación, ejecución, pruebas y despliegue en README.md y TESTING.md.
- No hubo feedback pendiente al cierre. Se conservan ambos servicios para revisión del usuario y Git exclusivamente local.
- Se marca el encargo verificado para evitar una reanudación innecesaria al reset. El monitor vuelve a vigilar si se retira el marcador para cambios posteriores autorizados.

## 2026-11-19 · Remoto GitHub autorizado

- El usuario solicitó commit y push a `https://github.com/pablopeu/pattern`.
- Repositorio remoto comprobado vacío y rama de destino `main`; se conserva el historial local completo.
- Actualizadas las instrucciones y la documentación para reflejar la autorización del remoto. Sin cambios funcionales en la aplicación.

## PRD v2 · Baseline y auditoría inicial

- Especificación v2 leída completa; se reutilizan modelo canónico, matrices, grupos, renderer SVG, historial y exportación.
- Baseline ejecutado: TypeScript, 57 unitarias, 19 E2E, 4 del monitor y build correctos.
- Confirmado: p1 actual es periódico, no Libre; la creación captura coordenadas globales; el cambio de modo reinicia herramienta; las simetrías se ocultan al seleccionar; sólo se representa un patrón activo.
- Se inicia evolución a esquema 2, resolver efectivo común, captura inversa estable, galería programada y composición ligera mediante patterns[].
- Referencias públicas iOrnament/Bridges/Springer inspeccionadas conceptualmente. El artículo Springer figura publicado en marzo de 2026, aunque su DOI incluye 2025. No se incorpora geometría hiperbólica ni código/recursos propietarios.


## PRD v2 · Incremento funcional integrado

- Libre explícito, estado `FREE_NONPERIODIC`, proyecto inicial vacío y simetría efectiva centralizada. Los ocho ejemplos mantienen sus grupos originales.
- Esquema 2 y migración real 1→2, incluyendo snapshots congelados y presets. Fixtures capturados desde el commit v1 `2aa0987`; IDs/fuentes/generadores/unidades y regiones conservados.
- Configuración por grupo, origen/orientación, colocación independiente y adaptación reversible sin reescribir fuentes.
- Captura determinística por instancia y matriz inversa fija, cruces de celdas, trazo multipunto abierto y cambios de grupo con puntero capturado. Herramienta/selección continúan entre Diseño y Patrón.
- Galería de 27 opciones con dibujo real, icono matemático, encuadre físico común, hover/foco transitorio, confirmación única y generación diferida/cancelable. Corregida cancelación por cambios de preferencias sin cambio geométrico.
- Composición visible/ordenada mediante patterns[] propios/heredados/libres; exportación compuesta con IDs locales independientes. Aplicaciones congeladas guardan la simetría efectiva propia.
- Corrida integrada: **80 unitarias y 29 E2E correctas** (incluye los 19 de v1), TypeScript y build correctos; 4 tests del monitor y validadores CairoSVG/Pillow/ezdxf correctos. Estático en raíz y `/pattern/` funciona con Internet bloqueado.
- Pendiente antes del cierre de v2: terminar auditoría visual a 1366/1440, pruebas adicionales de toque/teclado/estilo y recuperación del conjunto activo, repetir benchmark aislado y build tras últimas correcciones, consolidar matriz AC-21…AC-42. No se declara completo todavía.


## PRD v2 · Cierre verificado

- Última corrida posterior a todos los cambios: **80 unitarias y 31 E2E correctas**, TypeScript y build correctos. Se mantienen íntegros los 57 tests unitarios y 19 flujos de v1.
- Build final servido en raíz y `/pattern/`: dos pruebas correctas con recursos externos bloqueados, dibujo y exportación desde worker.
- Corregida la galería para suspender tareas durante gestos, cachear URLs SVG e iconos y terminar tandas pese a cambios de preferencias. Mejora del p95 de nodo de 303.9 a 77.3 ms; las mediciones incluyen protocolo y no se convierten en una garantía universal de FPS.
- Primera fila de miniaturas visible y controles compactados a 1366×768; capturas también a 1440×900. Sin errores de consola ni desbordes.
- Nuevas pruebas de teclado, Espacio, toque, conservación del estilo de Lápiz, edición independiente de los tres conjuntos y selección válida tras undo.
- Formato nativo v2, fragmentos v1/v2 y fixtures completos, arquitectura de matrices/captura/preview, referencias y matriz AC-21…AC-42 documentados.
- Benchmark aislado y limitaciones en TESTING.md. Escucha LAN 4173/4174 comprobada con HTTP 200; sin feedback pendiente.
- Checkpoint funcional `b3113cd` ya subido. El cierre y la documentación se incorporan al mismo historial main autorizado. PRD v2 terminado; servicios de revisión se conservan.


## PRD v2.1 · Overlay y captura integrados

- Leído el nuevo PRD completo y retirado PROJECT_COMPLETE. Baseline v2: 80 unitarias/31 E2E correctas. Telemetría actual confirma reset; la muestra anterior al 88% estaba expirada.
- Overlay matemático de viewport con isometrías testigo, ejes/centros deduplicados, centros de medias traslaciones, dominio fundamental repetido y celda primitiva diferenciada. Frisos sin red vertical; radial sin periodicidad ficticia. Botón independiente de grilla, opacidad persistida y ausencia en exportaciones.
- Captura canónica independiente de las fuentes y del culling previo; mantiene prioridades explícitas y una inversa fija por gesto.
- Esquema 3 con migración 2→3 sólo de preferencias; entidades v1/v2 conservadas.
- **115 unitarias y 37 E2E correctas**, conservando la regresión v2. Cinco pruebas rasterizan el SVG real y verifican tinta bajo el cursor antes/después de soltar en dos posiciones vacías distantes: p6m, p4g, pg, friso p2mg y Dn.
- Teselas editables todavía en desarrollo: el generador legado no prueba encastre. Decisiones y pendientes en docs/V21_IMPLEMENTATION.md. No se declara v2.1 completo.


## PRD v2.1 · Teselas conectadas al editor

- Cinco construcciones: cuadrado, rectángulo, paralelogramo, triángulo equilátero (bordes con simetría central) y hexágono regular. Perfiles normalizados de nodos/tangentes, parejas exactas y corredores conservadores.
- Validación Paper.js independiente de área, autointersección, solapamiento vecino y cobertura de una región; casos regulares y Bézier.
- Modelo opcional versionado de tesela separado de fuente/generador/simetría local. Render vectorial recortado a la tesela y repetición según su red propia. Captura y selección usan la composición de matrices y respetan el clip de cada copia.
- Panel de familia/dimensiones/origen/orientación/contorno y edición de nodos/tangentes, con una acción por gesto. Motivo interior preservado.
- Cinco E2E de teselas pasaron: tinta real en dos copias distantes, borde emparejado, arrastre/undo/redo, persistencia y fuentes intactas. Unitarias ampliadas a **137 correctas**, incluyendo exportación y snapshots/presets.
- Pendiente: comparación raster de exportaciones, prueba de nodo de motivo desde copia reflejada dentro de tesela, deduplicación de contornos exportados, auditoría visual y benchmark overlay on/off; regresión final y logo icono.png solicitado.


## PRD v2.1 · Continuidad entre bordes y logo

- El motivo recortado incorpora las isometrías de adyacencia para que un trazo continúe realmente fuera de la tesela inicial, sin dividir ni modificar su única fuente. La exportación usa el mismo template derivado.
- Las pruebas de tinta eliminan los contornos de selección del SVG rasterizado, evitando confundir ayudas de edición con contenido real. **18 E2E v2.1 correctos**, incluidos cruces de borde y undo/redo en las cinco familias, copia reflejada y comparación de mosaicos exportados.
- Contornos de teselas deduplicados por curva y sentido, exportados sólo mediante opción explícita; DXF usa líneas centrales de borde.
- Logo visible reemplazado por `icono.png` provisto por el usuario, como asset local de Vite; pendiente inspección visual final junto con build raíz/subdirectorio.
- Cierre aún en verificación: benchmark overlay, regresión completa, documentación final y pruebas estáticas.


## PRD v2.1 · Integración verificada para cierre

- **140 unitarias**, **50 E2E**, **4 del monitor** correctas; TypeScript y build correctos. Se conserva la regresión v1/v2 completa.
- Cuatro pruebas de producción correctas: flujo anterior y flujo v2.1 con logo local/hexágono curvo/exportación desde worker, en raíz y /pattern/, bloqueando Internet.
- Validación externa ampliada: CairoSVG y PNG de hexágono curvo con tinta real a 787×630; DXF con 58 polilíneas 2D recortadas en mm. Caso aplicado v1 también correcto.
- Benchmark aislado y auditoría visual final registrados en TESTING.md; controles de guías detalladas desactivan la estructura completa para evitar estados contradictorios.
- Logo icono.png comprobado cargado y legible a 1366/1440; bitmap original conservado y asset incluido en ambos builds estáticos.
- Matriz completa v2.1 y restricciones constructivas documentadas en docs/ACCEPTANCE.md. No quedan funcionalidades requeridas pendientes; resta registrar el cierre en Git y conservar servicios LAN.


## PRD v2.1 · Cierre en main

- Incremento funcional y logo confirmados en GitHub mediante 1343761, precedido por c11008d. Historial completo preservado y sin cambios de dependencias.
- Estado de continuidad reescrito con evidencia final, decisiones geométricas y operación del monitor. PRD v2.1 terminado y sin trabajo requerido pendiente.
- Se conserva la aplicación en 4173 y el monitor/feedback en 4174. Se detiene sólo el servidor HTTP temporal de QA en 4180; artefactos locales permanecen disponibles.
- Se marca PROJECT_COMPLETE después del push del cierre para evitar otra reanudación automática sin tarea pendiente. Cualquier feedback posterior autorizado reabre el ciclo.

## PRD v2.2 · Estilos compartidos y contornos de trazo

- Esquema 4: estilo vigente, presets de valor, paletas/recentes/favoritos; dash/perfil por geometría. Migración 3→4 incluye fuentes, perímetros y snapshots; presets de patrón 1–4 compatibles. La regresión v1 compara exactamente los campos anteriores y verifica sólo los tres defaults añadidos.
- Panel derecho independiente, pin persistido, Escape/autocierre; indicador permanente con color, unidad, línea y estado mixto. Selección no sobrescribe vigente; política visible para sincronizar sólo los atributos editados. Controles compartidos con inspector izquierdo, HEX/alfa, paletas, presets CRUD y editor visual del perfil con mouse/teclado.
- Grosor/opacity por slider y arrastre del perfil: una acción de historial por gesto. Abrir/cerrar panel conserva mm/píxel y origen documental; diseño inspeccionado a 1440/1100/768 sin overflow horizontal. Logo icono.png conservado.
- Motor común de contornos derivado del anterior: guiones por longitud de eje, fase/arrays impares, ancho variable Hermite monótono, subdivisión adaptativa, tapas/uniones/inglete y unión Clipper para autointersecciones. SVG nativo para dash uniforme; variable vectorial; recortes respetan fase. Eje fuente intacto; DXF expande perfiles y separa guiones.
- Evidencia: **151 unitarias** de estilos/trazo + regresión; **5 E2E v2.2** con tinta raster real, mixed selection, presets/recarga, cámaras/responsive y undo de gestos; los 50 E2E previos pasaron entre la corrida general y repetición aislada. Corrida general tuvo dos interferencias de QA (hot reload y carpeta de artefactos compartida) y detectó un defecto real de uniones redondas en guiones variables, corregido y verificado. No ejecutar suites Playwright concurrentes con la misma carpeta ni editar módulos activos mientras corren. Build y 4 pruebas del monitor correctos.
- Pendiente obligatorio: conectar Fill planar, preview/confirmación/candidatos, referencias/vínculos, órbitas y teselas; exportaciones/validación externa, regresión final y documentación. PRD v2.2 **en curso**.

## PRD v2.2 · Fill planar integrado (incremento, PRD aún abierto)

- Grafo vectorial de medias aristas: intersecciones y subdivisiones Bézier exactas, caras acotadas, agujeros con orientación compatible con nonzero/evenodd, rectas coincidentes, tangencias y autointersecciones. Cierre numérico 1e-6 mm; tolerancia ampliada explícita (0–5 mm) junta endpoints/T-junctions sólo en geometría derivada.
- Balde F: previsualización, confirmación por mouse/Enter/botón, candidatos alternativos/Tab, cancelación real terminando worker; caras y consulta espacial cacheadas. Cola de hover acotada a una consulta activa y última posición. Límites: 1200 curvas/entradas, 20000 intersecciones, 40000 medias aristas y 2000 caras. Guías/overlays ajenos al grafo.
- Objeto cerrado recibe color en su fuente respetando huecos/instancia/bloqueos. Cara nueva es una sola entidad; prueba de simetría para fuente canónica cuando hay un solo conjunto y placement, órbita concreta verificada en casos restantes. Tesela ofrece candidato de interior material y se repite en sus matrices reales.
- Referencias versionadas de geometría/curvas/instancias/contexto. Recálculo vinculado en worker al commit del gesto; parches se incorporan a estados de historial de la misma revisión geométrica. Fijo conserva contorno; eliminación/topología/configuración incompatible conserva último válido y marca stale. Edición manual de región desactiva vínculo. Presets importados conservan rellenos como valores fijos.
- Scene y exportación soportan órbitas independientes, orden de capas compartido y materialización de fondos de teselas. Eje editable original preservado; aplicaciones congeladas no reciben recálculo desde fuentes vivas.
- Verificado: **175 unitarias**, TypeScript/build correctos; **5 E2E Fill** con tinta real, agujero, celdas distintas, tesela persistida, actualización vinculada y mouse/autocierre (también forman parte de la regresión completa en curso). Cinco E2E de estilos ya verificados. Capturas de panel desktop/768 y relleno periódico inspeccionadas.
- Cierre de ciclo por cupo próximo al umbral. **Pendiente de PRD**: auditoría avanzada de Fill/órbitas/teselas, exportaciones externas v2.2, pruebas estáticas raíz/subdirectorio, benchmark y matriz visual final. Ver continuidad para riesgos concretos pendientes. No crear PROJECT_COMPLETE.
- Monitor real alcanzó90% usado y confirmó timer para22:48:28 Argentina. Corrida general interrumpida con exit143 tras57 casos correctos; se verifican aparte los tres restantes antes del commit. No hubo fallos de aserciones en los57 completados.
- Verificación de cierre del incremento Fill: **60 E2E distintos correctos** (57 general +3 restantes dirigidos), **175 unitarias** y build correctos. Se preservaron los 50 anteriores junto a10 nuevos de v2.2. Se registra checkpoint; PRD v2.2 continúa pendiente de los puntos de auditoría indicados en CONTINUITY.

## Feedback LAN · Panel de apariencia exclusivamente derecho

- Atendido feedback recibido 20/11 01:29 UTC: colores/trazos no deben repetirse al pie del inspector izquierdo. Se retiraron de allí todos los controles de estilo; queda un acceso explícito que abre el panel vertical derecho con la selección como destino.
- Se conservan el estilo vigente, pin, autocierre al interactuar con lienzo y escala documental. El indicador compacto mantiene muestras/unidad/patrón visibles también por debajo de900 px.
- **175 unitarias correctas**, dos E2E dirigidos correctos: flujo de feedback con ubicación real a la derecha/autocierre/768 px, y regresión de lápiz/estilo al recorrer grupos (adaptada para usar panel derecho). Capturas v22-right-only-1440.png y v22-right-only-closed-768.png.
- El usuario autorizó explícitamente continuar durante los últimos minutos de la ventana previa al reset. Se respeta esa indicación y no se duplica el monitor.

## PRD v2.2 · Límites geométricos y recuperación de preview

- Preview de contorno variable con fallback explícito: si excede límites se muestra eje provisional naranja, motivo del fallo y acceso a corregir su estilo. No se desmontan lienzo ni galería. SVG/export siguen usando el cálculo estricto, sin exportar ese eje provisional.
- Presupuesto acumulado de 24000 muestras, 100000 polígonos, 400000 vértices, 4096 curvas y2048 segmentos pintados; coordenadas locales acotadas y tolerancia positiva finita. Caché de preview acotada por tamaño/cantidad. Rectas no necesitan ocho subdivisiones artificiales por guion; mantienen refinamiento adaptativo de anchura.
- createFaceFill rechaza keys, referencias, paths y contexto que excedan los límites del archivo antes de añadir la entidad. Se evita guardar un documento inválido tras una operación excesiva.
- **178 unitarias y build correctos**. E2E real de secuencia excesiva: aviso visible, galería/lienzo vivos, corrección desde panel derecho sin errores de página. Unitarias verifican fallo explícito de export, presupuesto acumulado y rechazo de relleno excesivo.
- Reset real confirmado por telemetría del ciclo nuevo, inicialmente1% usado; monitor persistente retomó working. Continúa auditoría del PRD.

## PRD v2.2 · Recoloreo, órbitas y recálculo explícito

- Recolorear una cara ya derivada reutiliza su objeto desde cualquier copia; candidatos de cara idénticos se omiten. Comparación geométrica admite recorrido invertido, necesario en reflexiones y en órbitas concretas con placements reflejados. Selección de Fill guarda la matriz real pulsada.
- Miniaturas representan regiones de órbita y fondos de teselas en orden de capas; preparación externa del generador no duplica fuentes Fill ni las deforma otra vez. Caché toma fill-rule y visibilidad material; un límite totalmente transparente invalida el vínculo sin borrar el último contorno.
- Acción «Recalcular y vincular región»: worker cancelable, referencias/familias de límites y coincidencia geométrica para exigir una única cara equivalente (no cursor aproximado). Contorno conservado ante topología incompatible; estilos/ID preservados. Se integra como una acción undo/redo y descarta resultados tardíos tras cancelar o cambiar geometría. Errores del worker de vínculos marcan stale conservando contorno.
- Corregida comparación de contexto de todos los inputs capturados, incluidos conjuntos presentes que no delimitan la cara seleccionada.
- **187 unitarias correctas**. Los **13 E2E de Fill** pasaron entre corrida y repetición de reflexión tras corregir orientación: Bézier exacta, huecos nonzero, abertura/tolerancia explícita sin cambiar fuentes, caras entre instancias/celdas, reflejo/rotación y selección, recoloreo sin duplicado, fondo en miniatura, recálculo+undo/redo, cancelación tardía y primer toque/confirmación táctil reales. Build de cierre en verificación. Continúa auditoría de teselas curvas, export externa y producción estática.
- Build de cierre de este incremento correcto; se registra commit y push en main.

## PRD v2.2 · Teselas curvas, marcos afines y panel superpuesto

- Vínculos de cara comparan configuración geométrica: showOutline es preferencia visual y no invalida una región. Cambios de perfil de borde siguen la red de tesela existente si la cara sigue siendo inequívoca. Se revalida toda la órbita concreta tras editar límites; si alguna copia deja de ser cara, se conserva el último contorno y se marca stale.
- La actualización conserva el marco afín editable de la región usando la transformación inversa correspondiente. Los fondos fijos se recortan al material nuevo sin alterar su fuente; los vinculados cubren el interior actualizado.
- A768 px el indicador se muestra dentro de la cabecera del panel superpuesto y vuelve a la barra cuando se cierra. No queda tapado ni pierde capacidad de abrir/cerrar el panel.
- **191 unitarias correctas**. Cuatro E2E dirigidos pasaron entre corrida y repetición: cara entre distintas teselas con perfil modificado, fondo fijo/vinculado con tinta real, indicador superpuesto accionable, y Pluma/Escape desde un input sin cambio de coordenadas. Se corrigió una expectativa de QA: cambiar el vigente sin selección no altera retroactivamente el trazo iniciado; se comprobó que el siguiente sí utiliza el grosor nuevo.
- Pendiente: auditar precisión física acumulada (contorno/afinidades/templates), validación externa SVG/DXF/raster, builds estáticos raíz/subdirectorio y regresión final.

## PRD v2.2 · Precisión física y exportación independiente

- Contorno usa tangentes/normales Bézier exactas por lado de cada unión y refinamiento adaptativo de los bordes, no sólo del eje. Tapas cuadradas/rectas en extremos curvos, puntos cuadrados orientados por la tangente y líneas degeneradas conservan su semántica. Variación de ancho discontinua en la costura de un path cerrado se trata con tapas de extremo.
- Presupuesto de tolerancia en coordenadas físicas: cota singular afín (overflow-safe), tolerancia de templates compartidos ajustada por placements externos, cuantización Clipper adaptativa y presupuestos separados para refinamiento/arcos. Precisión imposible rechazada explícitamente (no clamps que fingen tolerancia). Rango validado antes de flatten; cachés acotadas también por tamaño.
- Los dashes de longitud cero se expanden a contornos SVG: Chrome/CairoSVG difieren sobre su extremo terminal nativo. Intervalos conservan el punto inicial y excluyen nuevos segmentos que comienzan exactamente al final del eje, con epsilon numérico controlado.
- **200 unitarias y build correctos**. Pruebas contra normales densas de la curva original verifican contorno con afinidad anisótropa, expansión ×1000 y template ×10 dentro de tolerancia física. Tapas exactas y casos de rechazo tienen pruebas geométricas.
- Se agregaron scripts reproducibles para6 escenarios de export v2.2: guiones/perfiles/alfa/puntos, template escalado, cara planar con agujero nonzero, composición/órbita restringida, hexágono curvo relleno con motivo y aplicación congelada tras vaciar la fuente viva.
- CairoSVG/Pillow/ezdxf aprobaron los6. Se comprueba cada punto/espacio del punteado, colores, huecos, DPI, crop, unidades mm, contornos 2D y ausencia de overlays/fallbacks. Comparación SVG editable vs expandido: MAE máxima0,067/255; comparación Chrome vs CairoSVG: máxima0,887/255. Reporte .runtime/exports/v22/validation-report.json. Smoke E2E de estilo/perfil/límites pasó antes del último ajuste geométrico; regresión final aún pendiente.

## Privacidad de direcciones LAN

- Por pedido del usuario, documentación pública con `<IP_LOCAL>` en lugar de direcciones concretas. Las IP se consultan sólo en la máquina local; los servicios siguen en los puertos 4173 y 4174.
- Se limpiaron los dos valores encontrados en todo el historial publicado de main mediante un clon aislado y push con force-with-lease. Verificados 403 blobs históricos de texto sin direcciones privadas; árbol HEAD idéntico antes/después de reescribir. Main local sincronizado con GitHub sin tocar el índice ni los cambios de aplicación en curso. prd_v2.3.txt permanece sin incluir en este incremento de privacidad.

## Feedback continuo desde el monitor LAN

- El feedback nuevo se envía a esta misma conversación mediante codex queue --resume, tanto durante trabajo activo como esperando reset o con PROJECT_COMPLETE presente. La entrega tiene un hilo independiente del control de cupo; el POST HTTP lo despierta inmediatamente.
- IDs persistentes, registro de encolados/revisados y exclusión mutua evitan reenvíos normales tras polling/reinicio. Los errores se reintentan después de30s; un warning de resume no repite un mensaje que el CLI ya aceptó. No se confunde «en conversación» con «leído». Un corte del proceso justo entre aceptación externa y escritura local puede requerir revisar eventos.
- Dashboard distingue entrega pendiente, en conversación y revisado. Los dos feedback históricos ya leídos se marcaron revisados sin reenviarlos.
- **9 pruebas Python correctas**: cuotas reales, ventana semanal, warning de resume, entrega en trabajo/espera/completado, reintentos persistentes, concurrencia y POST HTTP real con cola simulada. Monitor reiniciado una sola vez; HTTP4174 correcto y app 4173 conserva su PID anterior.

## Fill directo y alcance real de la tinta

- Atendido feedback: clic o primer toque aplica relleno persistente; se eliminó «Confirmar relleno». La cola captura punto/estilo, tolera hover pendiente y cambios de tamaño por autocierre del panel, y descarta operaciones si cambian los límites. Cancelación y deshacer siguen disponibles; repetir el mismo color no agrega pasos vacíos en el historial.
- Se corrigió el orden de autocierre: calcular coordenadas del clic antes de permitir el cambio de ancho del lienzo. Dieciséis E2E de Fill correctos, verificando tinta real, modelo guardado, primer toque, clics rápidos, retirada del puntero, huecos, órbitas, recálculo, teselas curvas y undo/redo.
- Culling y selección consideran perfil/ancho/afinidades: se puede seleccionar el cuerpo ancho fuera del eje sin seleccionar fuera de una punta fina. Epsilon inclusivo conserva límites exactamente sobre el viewport. Tres pruebas geométricas nuevas; total **203 unitarias correctas** y TypeScript estricto correcto.
- Build de producción correcto para raíz y base /pattern/. **6 pruebas estáticas correctas**, tres por ruta, bloqueando orígenes externos; incluyen Fill de un clic, perfiles/preset y descargas JSON/SVG mediante worker.
- Validación independiente completa nuevamente: archivos v1/v2.1 y 6 escenarios v2.2 aprobados por CairoSVG/Pillow/ezdxf. Informe .runtime/exports/v22/validation-report.json.
- Benchmark Fill real en worker:25 caras en rejillas rectas y curvas, construcción59,0/76,6 ms y consultas p95=0,2 ms, un solo build por 60 consultas; límite de1.200 entradas informado en100,1 ms. rAF máximo16,8 ms en estas escenas. Desplazamiento con 100 fuentes y overlay apagado/encendido:medianas33,36/33,44 ms; incluye protocolo y un frame, no equivale a FPS.
- La regresión completa de75 flujos de navegador está en curso en .runtime/v22-full-regression.log; el cierre global del PRD sigue pendiente de su resultado y de finalizar la matriz de aceptación/documentación.

## Cierre auditado · PRD v2.2

- **203 unitarias, 75/75 E2E en una corrida de 6,7 min, 9 pruebas del monitor y6 estáticas correctas**. Se conservan íntegramente los 50 flujos v1/v2/v2.1. Builds raíz y /pattern/ correctos; CairoSVG/Pillow/ezdxf aprueban las regresiones y los seis escenarios v2.2.
- Matriz de los 22 criterios obligatorios completada en docs/ACCEPTANCE.md. Arquitectura, geometría, formato de proyecto y pruebas actualizados a estilos/perfiles/Fill/esquema 4. No quedan criterios v2.2 pendientes conocidos.
- README: explicaciones y ejemplos primero, tres capturas inspeccionadas con proyectos JSON descargables; instalación/despliegue/seguimiento al final. scripts/capture-readme.mjs reproduce imágenes y valida el round-trip de los JSON desde un navegador aislado.
- Privacidad: documentación y todo el historial publicado de main con placeholders de IP. Se vuelve a comprobar el historial público tras el push de cierre. Servicios app 4173 y monitor 4174 mantenidos; el feedback permanece vigilado incluso con PROJECT_COMPLETE.
- prd_v2.3.txt aportado en el árbol de trabajo se conserva sin incorporar a este alcance. No se implementó ni se declara completado.


## PRD v2.3 · Auditoría y primera navegación contextual

- Nueva autorización explícita de Pablo: continuar prd_v2.3.txt con monitor.
  Retirado PROJECT_COMPLETE; servicios LAN existentes conservados.
- Inventario inicial en docs/UX_V23_INVENTORY.md: funciones de archivo,
  dibujo/edición, simetrías, generadores, teselas, composición/capas,
  aplicación, vista, estilos/Fill y exportación, con ubicación y pendientes.
- Siete categorías con etiquetas visibles; rail de herramientas compacto;
  paneles dejan de apilar todas las categorías. Tabs por categoría en sesión
  y plegado sin desmontar; navegación sin cambios geométricos ni undo.
- Formas identifica Polígono paramétrico con acción, preview y edición de
  parámetros; comparte handler con el acceso del rail y toma estilo vigente.
- Cinco E2E nuevos aprobados en 1366×768,1440×900,1920×1080 y 390×844. Prueban
  documento intacto al navegar, accesos visibles, pestañas/plegado y polígono.
- Regresión de tinta detectó cierre prematuro en capture del panel derecho:
  se elimina para capturar primero el punto en todos los trazos. Repetición
  de tinta/guiones y Fill rápido:2/2 correctos. 203 unitarias/TypeScript y
  build correctos; verificación final del incremento registrada en continuidad.
- Captura real .runtime/v23-shapes-1366.png inspeccionada sin desbordamiento
  horizontal. PRD sigue pendiente: galería ampliada, propiedades/estilos por
  tabs, controles compactos, comandos, auditoría completa y regresiones.

- Cierre de ventana:90% usado real; monitor programó reanudación después del
  reset06:47:54 UTC +60s. Verificación final posterior al ajuste de Canvas:
  203 unitarias/TypeScript, build y5 E2E nuevos correctos. Se cierra el
  incremento y se conservan los servicios para revisión LAN.

## PRD v2.3 · Catálogo ampliado de simetrías

- Reset real observado:0% usado en ventana nueva. Servicios LAN conservados.
- Selector compacto con grupo activo, recientes de sesión y favoritos locales;
  catálogo nativo modal con miniaturas dinámicas, familias, estrellas y paginación
  adaptable para pantalla estrecha. Todas las27 opciones disponibles sin scroll
  de galerías anidadas. Hover no confirma; clic usa changeSymmetryChoice y undo.
- Modal con fondo inerte, foco acotado, Escape y retorno al botón de apertura.
- 203 unitarias/TypeScript y2 E2E dirigidos correctos (1366×768 y 390×844):
  recorren27 opciones, hover sin modificar proyecto, radial/sectores, favoritos,
  cierre/restauración de foco y undo. Logs .runtime/v23-gallery-*.log.

## PRD v2.3 · Propiedades, estilos compactos y comandos

- Geometría extraída a ObjectProperties en el panel derecho: Forma, Transformar,
  Nodos y Acciones conservan edición, Bézier, booleanas, grupos y transformaciones.
  Polígono muestra lados/tamaño/rotación/tipo de relleno/trazo/preview sin scroll.
- Apariencia por tabs Colores/Trazo/Perfil/Fill/Paleta/Presets/Objeto/Opciones.
  Puntos de perfil y paletas extensas tienen selección/paginación explícita.
  Lápiz abre trazo; Fill abre sus opciones; nodos y selección muestran propiedades.
- Buscador Ctrl+K con nombres/acentos, flechas, Enter/Escape, conectado a handlers
  existentes (herramientas, categorías, grupos, polígono, grosor, SVG y archivo).
- 203 unitarias/TypeScript, build y12 E2E nuevos correctos. Cuatro resoluciones
  verifican los controles principales de todas las tabs derechas sin scroll,
  documento intacto al navegar y edición real. Log v23-properties-*.log.
- Pendiente aún: compactar teselas/generador/aplicación, exportación accesible,
  adaptar y ejecutar todas las regresiones anteriores y cerrar la auditoría.

## PRD v2.3 · Contextos compactos y diálogos accesibles

- Teselas separa Forma/Colocación/Bordes/Tangentes; generadores muestran hasta
  cuatro parámetros relevantes por página e instancias seleccionables.
  Aplicación separa Perímetro/Transformar/Vínculo. La lista de conjuntos pasa
  al único contenedor de Capas. Simetrías separa red de colocación del motivo.
- Exportación separa Contenido/Tamaño/Precisión y usa diálogo modal nativo;
  importación, biblioteca y ayuda también conservan foco y fondo inerte.
  Archivo cierra al actuar fuera/Escape; el panel izquierdo tiene cierre y Escape.
- 203 unitarias/TypeScript,21 E2E de propiedades/estilos/regresiones dirigidas y
  cuatro recorridos adicionales sin scroll correctos (1366×768,1440×900,
  1920×1080,390×844). Incluyen todas las tabs de teselas, p1, generador warp,
  preferencias, aplicación y exportación/foco. Logs v23-contexts-*.log y
  v23-properties-regressions.log.
- Recorridos previos se adaptan a categorías, tabs y catálogo usando helpers
  de interacción real. Se conservan aserciones de modelo/tinta/persistencia.
  Pendiente ejecutar y corregir la regresión completa sobre estos recorridos.

## PRD v2.3 · Auditoría de regresiones y cobertura secundaria

- Primera corrida completa:85 correctos,6 fallos. Cuatro eran una aserción
  del título que ahora incluye un botón de cierre; uno necesitaba abrir el
  catálogo en el recorrido de26 grupos. El restante detectó una regresión
  real: Lápiz forzaba destino vigente. Se conserva ahora el destino elegido,
  como en v2.2;6 repeticiones dirigidas aprobadas.
- Resize pliega el izquierdo si el derecho ocupa overlay estrecho; no quedan
  dos paneles superpuestos tras reducir la ventana. Centro radial tiene
  nombre explícito. Formas identifica la herramienta libre/paramétrica.
- Tres E2E nuevos correctos: geometría/nodos/reflexión/grupos/booleana+undo,
  CRUD completo de presets/paleta y resize/Escape con selección conservada.
  Scripts de benchmark adaptados a las categorías sin cambiar las métricas.
- 9 pruebas del monitor correctas; no se enviaron feedback de prueba. Pendiente
  corrida completa final de94 E2E y producción estática sobre el resultado.

## PRD v2.3 · Verificación visual final

- Corrida completa de94 E2E aprobada (4,2min), con los 75 recorridos previos.
- Inspección de las cinco capturas reales detectó padding excesivo que cortaba
  texto en selects compactos. Se conserva su altura y se corrige la línea útil.
- Corregir trazo abre directamente Trazo y respeta la intención explícita al
  seleccionar el objeto. Fill muestra un acceso con el color a Colores.
  Los modales restituyen foco también si el disparador era el SVG del lienzo.
- 9 E2E dirigidos posteriores correctos, incluidos textos completos y ausencia
  de scroll en las cuatro resoluciones. Se prepara build raíz/subdirectorio,
  verificación estática y una corrida completa sobre el último ajuste visual.

## Cierre auditado · PRD v2.3

- **203 unitarias/TypeScript,94/94 E2E en corrida final de 4,2 min,9 pruebas del
  monitor y6 estáticas correctas**. Conservados los 75 recorridos anteriores.
  Builds raíz y `/pattern/` correctos; validación CairoSVG/Pillow/ezdxf de
  regresiones previas y los seis escenarios v2.2 correcta.
- Matriz final en ACCEPTANCE_V23.md e inventario A01–E06 con ruta de todas las
  funciones. Categorías y tabs, propiedades derechas, catálogo completo,
  comandos y contextos compactos comprobados en las cuatro resoluciones.
- Se corrigieron recorridos de QA estático (exportar contornos sin salir del
  modal; probes después del ajuste de cámara). Servidor temporal reiniciado
  desacoplado al detectar su cierre de sesión; ambas rutas repetidas3/3.
- README actualizado: explicaciones/navegación/ejemplos primero, cinco capturas
  reales inspeccionadas y cuatro JSON validados; instalación/trabajo al final.
  Arquitectura, formato4 y pruebas documentados. Benchmarks adaptados y ejecutados.
- No se cambian motor, matemáticas, schemaVersion 4, dependencias ni icono.png.
  Sin criterios pendientes conocidos del PRD; se conservan los servicios LAN
  y la vigilancia independiente de feedback. Se registra cierre verificado.

## PRD v2.3 · Cabecera estrecha comprobada visualmente

- La inspección a 390px detectó Archivo/Exportar fuera del ancho visible aunque
  el documento no tenía overflow. La cabecera se distribuye en dos filas con
  logo/acciones arriba y modos debajo; Archivo conserva una etiqueta visible.
- El E2E de navegación ahora comprueba los bounds completos de Archivo,
  Buscar comandos y Exportar en las cuatro resoluciones. Se inspeccionaron
  capturas reales1366×768,1440×900,1920×1080 y 390×844, además de las del README.
- Se repiten compilación, estático y regresión con este último ajuste; las
  afirmaciones de cierre quedan sujetas a esos resultados finales.

### Cierre posterior a la auditoría móvil

- 94/94 E2E correctos en 4,3 min sobre el ajuste final, exit_code 0 registrado
  por el runner independiente.203 unitarias/TypeScript y ambos builds correctos;
  repetición estática3/3 raíz y3/3 subdirectorio con Internet bloqueado.
- Inspección visual de las cuatro resoluciones y bounds de todas las acciones
  principales de cabecera. Nombre del documento accesible en Preferencias
  también en móvil; ninguna función del inventario queda sin ruta.
- Se cierra v2.3 sin criterios pendientes conocidos. README con cinco imágenes
  y cuatro JSON, instrucciones de uso primero e instalación/trabajo al final.
  Servidor temporal de QA detenido; app 4173 y monitor 4174 se conservan vivos.

## Hosting FTP automático · Workflow preparado

- Por pedido de Pablo, publicación de dist/ mediante GitHub Actions con cada
  push y ejecución manual opcional. Cuatro Repository secrets existentes
  comprobados por nombre; sus valores no se extraen ni se guardan localmente.
- FTP_FOLDER se interpreta como subcarpeta de public_html y se normaliza con
  barra final. Se admiten nombre solo o prefijo public_html sin duplicarlo;
  no se aceptan destino vacío/raíz, traversal ni saltos de línea en el output.
- Node 24, npm ci, tres pruebas de despliegue, TypeScript +203 unitarias y build
  antes de subir. Actions fijadas por SHA; permisos de lectura y transferencias
  serializadas, sin limpieza total de la carpeta. README al final documenta
  configuración y uso. App 4173 y monitor 4174 conservados.
- Verificación local:3 tests de despliegue, 203 unitarias/TypeScript, build y
  actionlint 1.7.12 correctos. Pendiente publicar el commit y observar la primera
  ejecución real de FTP en GitHub.

## Hosting FTP · Primera publicación real correcta

- Commit df4e712 publicado en main; el push disparó Deploy FTP automáticamente.
- Ejecución 44744523772 completada con success: checkout/Node 24, npm ci,
 3 pruebas de despliegue, 203 unitarias/TypeScript, build, validación del
 destino y transferencia FTP correctos. Sin pasos manuales ni secretos locales.
- Evidencia: https://github.com/pablopeu/pattern/actions/runs/44744523772.
- README documenta cada push, cuatro secrets, destino public_html/subcarpeta/,
 barra final automática y revisión en Actions. El push documental de cierre
 dispara una segunda sincronización que se comprueba antes de finalizar.

## Footer de autor e iconos · Vista previa LAN, sin publicación

- Por pedido de Pablo, footer basado en el contenido de FutureForge local:
  Patterns — Hecho con pasión por un cuchillero. ¿Te gustan los cuchillos?
  Seguime en:, con seis enlaces originales del autor. Una línea, verdes y
  tipografía del editor; teclado protegido de atajos del lienzo. En móvil,
  desplazamiento horizontal sólo del footer para conservar legibilidad.
- La nueva altura requería compactar espacios de Generador en pantallas bajas;
  se preservan tamaños de campos y se recupera ausencia de scroll en 1366×768.
- favicon_io.zip aplicado: ICO/PNG16/32, Apple180 y Android192/512; manifest con
  nombre/colores de la app y rutas relativas. Archivo ZIP original intacto y
  sin seguimiento; icono.png y el motor no se alteran.
- 203 unitarias/TypeScript, build y 13 E2E de disposición correctos. Inspección
  de las cuatro resoluciones; seis enlaces con apertura segura y Enter operativo.
  Assets/manifest verificados por HTTP en raíz y /pattern/, PNG decodificados
  y scope/start_url correctos. Captura .runtime/footer-preview.png.
- Todo queda en Git local para revisar en LAN. **NO PUSH** hasta aprobación
  explícita: cada push activaría el despliegue FTP. Servicios 4173/4174 conservados.


## Metadatos y carátula · Entrega local para revisión

- Por pedido de Pablo, caratula.jpg copiada sin modificaciones a public/:
  JPEG1176×775 y ~141KiB. Se conserva el archivo fuente original sin seguimiento.
- Descripción, autor, robots/canonical; Open Graph website/es_AR con título,
  descripción, URL, imagen absoluta/tipo/dimensiones/alt; X/Twitter con tarjeta
  summary_large_image, @peu_ar y textos coherentes. Todo en HTML estático.
- URL https://peu.net/pattern/ comprobada por HTTP contra Pattern Studio
  actualmente publicado. La carátula nueva se publicará al aprobar el push.
- Build correcto y probe real Chromium sin JS en raíz y /pattern/: tags únicos,
  coherencia título/descripción, imagen HTTP200 decodificada y dimensiones reales.
  cmp confirma bytes idénticos. Evidencia .runtime/social-meta-{build,qa}.log.
- Footer/iconos preservados en commit local 84d7415; esta entrega continúa
  exclusivamente local. GitHub conserva 4bd8938; **sin push ni despliegue**.
  Servicios LAN 4173/4174 activos, sin duplicados; pendiente revisión de Pablo.


## Fill persistente en Penrose y accesos del panel derecho · Corrección LAN

- Repro real previo: Fill en Penrose se guardaba pero quedaba oculto debajo de
  las caras opacas del generador. sceneLayers dibuja fondos, rellenos y contornos
  en ese orden, sin alterar fuentes ni schemaVersion 4. Fuente pura usa el mismo
  orden. Tinta y perímetros comprobados también en SVG editable/expandido.
- Activar Fill es una acción explícita: un segundo clic, F o búsqueda vuelven a
  abrir controles aunque Fill ya esté activo. En móvil conserva un solo panel.
- Barra derecha persistente con ocho accesos y toggle inferior: abrir sección,
  plegar/desplegar recordando tab, Objeto habilitado con selección. Iconos Lucide,
  nombres accesibles y estado activo. Espacio móvil reservado evita tapar el
  cierre del panel contextual izquierdo.
- 203 unitarias/TypeScript correctos. Primera corrida integrada:96/99; ajuste
  móvil del rail y de la interacción de prueba con panel superpuesto, muestreo
  raster 4× junto a borde curvo con idénticos puntos/umbrales. Revisión posterior:
  7/7 casos relacionados correctos, incluidos los tres fallos iniciales.
- Regresión nueva confirma presión/soltado/salida, undo/redo, Fuente pura,
  recuperación y píxeles reales en ambas representaciones SVG de Penrose.
  Otras cuatro cubren Fill repetido, teclado y accesos en 1440/390.
- README actualizado; capturas en .runtime/fill-penrose-fixed.png y
  right-rail-{1440,390}.png. Se mantiene la revisión LAN, sin push.


## Fill con muchas curvas y actualización de iconos · Verificación en curso

- Nuevo favicon_io.zip aplicado byte a byte en sus seis destinos; revisión
  f6108aa8c880 en favicon/Apple/manifest/Android evita reutilizar caché anterior.
  Nombres, scope/start_url relativos y colores del manifest preservados;
  icono.png y caratula.jpg intactos.
- Revisión integrada anterior:98/99, pendiente móvil corregido al limitar ancho
  del overlay derecho para dejar accesibles categorías izquierdas. Cuatro casos
  UI/Penrose pasan después, con ajuste de encuadre de Penrose finito.
- Por nuevo feedback de Pablo, Fill conserva los presupuestos de seguridad pero
  analiza una región completa alrededor del clic cuando la vista global es densa.
  Un objeto cerrado puede recolorearse sin construir el grafo planar. Para varios
  trazos, un contorno fuente sólo propone la ventana: se valida con TODAS las
  curvas/capas/instancias que la cruzan, preservando agujeros e índices originales.
- Los rellenos vinculados se refrescan con el mismo recorte de análisis al exceder
  presupuesto global. Fuente canónica, Béziers y schemaVersion 4 conservados.
- 204 unitarias/TypeScript y 2/2 E2E nuevos correctos: área de cuatro trazos densos
  repetidos y objeto cerrado de1501 curvas. Se verifica otra celda, fuentes intactas,
  perímetro, tinta raster real, persistencia, agujero y vínculo en unidad geométrica.
  Evidencias fill-local-{check,e2e,build}.log; corrida integrada final en curso.


## Recálculo manual de Fill denso · Verificado

- Recalcular y vincular región también usa el análisis local si el presupuesto
  global se excede. Conserva ID, familia de límites, agujeros y comprobación de
  solapamiento; no acepta una cara por cercanía al punto solamente.
- 204 unitarias/TypeScript correctos. La unidad de geometría densa comprueba
  recálculo con hueco y área exacta; los dos E2E de densidad vuelven a pasar,
  incluyendo el botón real y persistencia. Build final correcto.
- Corrida integrada previa a este ajuste puntual:101/101, incluida navegación
  móvil corregida. Se verificó el ajuste después con unidad y E2E dirigido.
  Logs fill-local-final-{check,build}.log y fill-local-recalculate-e2e.log.


## Cierre verificado · Iconos nuevos y feedback de Fill/paneles

- Revisión de iconos f6108aa8c880 aplicada en seis assets y URLs de caché; tamaños
  ICO16/32/48, PNG16/32, Apple180, Android192/512. Archivo fuente intacto.
- 204 unitarias/TypeScript y build final correctos. Corrida completa101/101 en
  3,1min, y luego2/2 densos al ampliar recálculo manual; no se rebajaron umbrales
  de tinta. Muestreo4× conserva puntos físicos cerca de bordes curvos.
- 6 estáticas finales correctas en raíz y /pattern/, sin recursos externos.
  Probes reales confirman iconos/manifest versionados, HTTP200, PNG decodificados
  y bytes exactos. Penrose de340 caras probado también en producción local.
- README con instrucciones de accesos, Fill local y nueva imagen real de Penrose.
  Capturas inspeccionadas en escritorio y móvil, controles accesibles. Servidores
  de QA cerrados; app4173 y monitor4174 conservados.
- Commits locales coherentes:474fa8c (Fill/paneles),2afe5b4 (densidad/móvil),
  52c58eb (recálculo). Actualización final de iconos se guarda local. GitHub sigue
  en4bd8938; **sin push ni publicación** hasta revisión y aprobación de Pablo.


## Fill y color en el mismo panel · Revisión de navegación

- Por feedback de Pablo, Fill muestra color/HEX y opacidad directamente, Trazo
  incluye el color de línea. Colores sale de las pestañas; acceso conjunto de
  dos muestras queda abajo en la barra derecha. Cabezal contextual y Aplicar a
  reemplazan etiquetas genéricas. Sin botón para saltar de Fill a Colores.
- Regla de relleno queda en Opciones avanzadas con explicación de cruces/huecos.
- Se retira el banner permanente de estadísticas. Progreso/Cancelar cálculo sólo
  tras700ms ocupado; Otra región sólo si hay varias candidatas. Errores reales
  mantienen su aviso y la cancelación termina el Worker como antes.
- 204 unitarias/TypeScript, build y8 E2E de disposición/reapertura correctos.
  Aserciones nuevas verifican color visible dentro de Fill, ausencia de Colores
  en tabs, regla oculta y ausencia de cancelar en reposo. Helpers de pruebas
  navegan por el nuevo acceso conjunto y el avanzado real, sin relajar tinta.
- README y captura actualizados, vista LAN activa. Checks integrados en curso;
  sin push, como pide la revisión previa de Pablo.

- Cierre:204 unitarias/TypeScript, build,8 E2E dirigidas,101/101 integradas y6
  estáticas correctas. Playwright confirma passed/failedTests=[]; wrapper npx
  recibió143 después del reporte completo. Artefacto copiado a
  .runtime/fill-flow-last-run.json. Captura de producción e iconos verificados;
  servicios LAN vivos y QA temporal cerrada. Commit local, sin publicación.


## Archivo/Exportar cierran panel derecho · Publicación autorizada

- Ambos accesos cierran primero el panel derecho, incluso fijado. Exportar comparte
  acción entre cabecera y comandos; Archivo conserva apertura nativa con teclado.
  Enter/Espacio del summary dejan de activar atajos de dibujo.
- 204 unitarias/TypeScript, build y4 E2E dirigidas correctos en1440/768/390:
  menú sin intercepción, pin, mouse/Enter, diálogo/Escape y proyecto intacto.
- Pablo autorizó «al terminar push a gh»: publicar todo el historial pendiente,
  levantando la espera previa de revisión LAN. Verificar el despliegue FTP real.
- Monitor indicó91% usado. Cierre del incremento; sin iniciar otro trabajo.


## Publicación real del feedback y presentación · Correcta

- Main8614d95 publicado con los ocho commits antes pendientes. GitHub Actions
  Deploy FTP44773564280 terminó en success:3 tests de despliegue,204 unitarias,
  TypeScript, build y transferencia FTP reales correctos.
- https://github.com/pablopeu/pattern/actions/runs/44773564280.
  Hosting https://peu.net/pattern/ confirmado: bundle idéntico al build local,
  OG/caratula.jpg e iconos f6108aa8c880 presentes.
- Se publica también este registro de cierre; verificar su ejecución y guardar
  resultado en .runtime/LAST_DEPLOY.json. Servicios LAN se conservan. Cupo bajo10%:
  finalizar después de comprobar despliegue, sin abrir otro incremento.


## Estudio nuevo P3 · Implementación y comprobación

- Pedido de Pablo directo y por monitor atendido una sola vez. Catálogo P3 primero,
  Libre último y resto en el mismo orden. Factory de estudio UI conserva motor
  neutro y schemaVersion4; no modifica documentos existentes ni migraciones.
- Nuevos estudios: estructura visible50%, P3, dibujo libre, cámara100% centrada.
  Nuevo proyecto restablece herramienta/vista aunque se hubiera hecho zoom.
  Recuperación respeta simetría/opacidad guardadas. En móvil panel inicial plegado
  y controles de cámara ajustados al ancho disponible.
- Botón cuadrado identificado como Grilla (5mm), conserva función e independencia
  de Snap. Pablo pidió negro puro para distinguir puntos a100%; ajuste a cerrar.
- 206 unitarias/TypeScript y build correctos;5 E2E dirigidas pasan. Dos pruebas
  nuevas de arranque y dos unidades cubren defaults/orden/persistencia. Regresiones
  antiguas de Libre ahora explicitan fixture neutro; comprobación asíncrona de
  autosave conserva igualdad del nombre esperado.
- Primera corrida general interrumpida por límite del ejecutor; corrida final
  desacoplada con resultado/exit code persistido en .runtime/p3-full-final-result.json.
  Fuente y logs locales; servicios activos. Push autorizado al completar checks.


- Grilla negra aplicada: radio0,25mm y punto centrado en la celda de repetición,
  que antes lo recortaba en la esquina. Coordenadas globales5mm preservadas.
  Dos pruebas de arranque verifican píxeles oscuros reales a100%, además de
  opacidad, escala/origen y preferencias guardadas. Captura actualizada en README.
- Selección/origen de regresiones v2 se activa explícitamente con la herramienta
  correspondiente, conservando todas las aserciones de geometría y capas; el
  arranque actual es Dibujo libre. Seis estáticas del build final correctas.


## Cierre de P3 por defecto y grilla negra · Verificado

- 206 unitarias/TypeScript y build finales correctos.106/106 E2E en una corrida
  completa de198,5s, exit0; seis estáticas del build final en raíz/subcarpeta.
  Datos del runner en .runtime/p3-full-final-result.json, logs p3-final-*.
- Puntos negros completos y alineados con Snap comprobados por píxeles reales a
  escala100 en1440/390. Nuevos defaults y orden exacto en unidades; cámara y
  herramienta/Nuevo/recuperación en E2E. Todas las regresiones previas conservadas.
- README actualizado: inicio en P3, grilla/Snap y captura real de nuevo estudio.
  AGENTS registra defaults explícitos. Fuente original caratula.jpg/favicon_io.zip
  intacta, sin seguimiento. Servicios LAN conservados.
- Se procede al push pedido por Pablo y verificación del workflow FTP real.


## Publicación de defaults P3 y grilla negra · Correcta

- Commit e2ca8be publicado en main por autorización explícita. Deploy FTP
  44796746721 success:206 unitarias/TypeScript,3 pruebas de despliegue,build y FTP.
  https://github.com/pablopeu/pattern/actions/runs/44796746721.
- https://peu.net/pattern/ entrega el bundle idéntico al build final comprobado;
  registro .runtime/p3-published.html. README con captura de puntos negros reales.
- Se publica este registro de cierre y se verifica su workflow; resultado en
  .runtime/LAST_DEPLOY.json. Servicios4173/4174 conservados.


## Cámara compartida, celda editable, guardado y cabecera · Implementados

- Cabecera Patterns / Patrones Geométricos, texto mayor y junto al logo sin separador.
  Campo Nombre en Archivo; diálogo al guardar con propuesta local AA-MM-DD-HH-MM,
  cancelación sin cambios, nombre persistido y descarga JSON editable.
- Trazo con icono PenLine; slider0–2mm independiente de entrada numérica50mm.
  Nueva referencia100%=antiguo200%, sin modificar milímetros del modelo.
- Split muestra celda activa centrada/ajustada y composición repetida con escala
  compartida (botones/rueda/ajustes/reset/resize). Sin celda: motivo completo.
  Una celda permite pantalla única. Fuente pura conserva utilidad en Preferencias
  avanzadas para originales que atraviesan celdas y patrones aperiódicos.
- 206 unidades/TypeScript y build correctos;4 E2E dirigidas correctas. Corrida
  integrada de108 en curso y estáticas pendientes. Logs cell-header-*.
- README e imágenes reales actualizados. Servicios4173/4174 siguen vivos.
  Pedido explícito de Pablo: push al cerrar, sin inspeccionar Actions/FTP;
  recibe por email los fallos. AGENTS actualizado con esta preferencia.


## Cierre de celda, cámara, guardado y cabecera · Verificado

- 206 unitarias/TypeScript y build correctos.108/108 E2E integradas en
  190.5s, exit0, y6 estáticas raíz/subcarpeta correctas. Evidencia
  .runtime/cell-header-full{.log,-result.json}, cell-header-static-summary.log.
- Helpers heredados ahora abren Archivo sólo si está cerrado; prueba de gesto
  recorre0–2mm con undo/redo completo, manteniendo pruebas de perfiles y tinta.
  Verificados nombre local, cancelación, JSON real y recuperación; escala
  física/centro/rueda/resize y conservación de grosores numéricos mayores a2mm.
- Dibujo real desde la celda crea una fuente y aparece en repetición; undo elimina
  ambas representaciones. Capturas de cabecera1440/1024/768/390 y split inspeccionadas.
- README, inventario UX y continuidad actualizados; logo/originales preservados.
  Push de main autorizado; registro final en .runtime/LAST_PUSH.json, sin consultar
  Actions/FTP por pedido de Pablo. Servicios4173/4174 conservados.


## Footer más legible · Verificado

- Texto #24382b y peso500 sobre el fondo claro; contraste real11,81:1.
- Build/TypeScript correctos; vista real1440/390 inspeccionada. Seis enlaces,
  alto38px y una línea conservados, sin overflow de página en móvil.
- Evidencia footer-contrast-build.log y footer-contrast-qa.json en .runtime.
  README/captura actualizados. Sólo CSS; no se repiten suites de geometría.
- Servicios4173/4174 conservados; push autorizado sin revisar Actions/FTP.


## Footer negro y énfasis selectivo · Verificado

- Negrita700 sólo en Patterns, ¿Te gustan los cuchillos? y PEU.NET.
  Seguime en: conserva peso500. Negro puro en texto/enlaces,12px e iconos más
  marcados; contraste real19,79:1, altura38px/una línea conservadas.
- Build/TypeScript y revisión1440/390 correctos: negritas exactas, seis enlaces,
  scroll móvil hasta PEU.NET y sin overflow de página. Evidencia footer-bold-*
  en .runtime. README/captura actualizados; servicios LAN siguen activos.
- Commit/push autorizados; no consultar Actions/FTP. Sin pendientes del pedido.


## Footer: destacados un punto mayores · Verificado

- Patterns, ¿Te gustan los cuchillos? y PEU.NET:12→13px, negrita700.
- Build/TypeScript y revisión1440/390 correctos; resto12px, alto38px y seis
  enlaces conservados, sin overflow de página. Evidencia footer-size-* en .runtime.
- README/captura actualizados; servicios LAN conservados y push autorizado.


## Referencia sin garabato suelto · Verificado

- Contorno de selección, nodos/tangentes y preview Fill comparten el recorte de
  celda en coordenadas mundiales, conservando las transformaciones de instancia.
  Funciona en split/Una celda; fuente completa, modelo y exportación intactos.
- Regresión real iniciando garabato fuera de P3: fallaba por234 píxeles fuera;
  ahora sin tinta exterior, incluso con nodos. Igualdad geométrica y undo/redo.
- 206 unitarias/TypeScript, build,2 E2E dirigidas,109/109 integradas en
  197.4s (exit0),6 estáticas raíz/subcarpeta correctos. Logs cell-clip-*
  en .runtime. README/captura nueva del caso actualizados e inspeccionados.
- Servicios LAN conservados; push autorizado sin consultar Actions/FTP.


## Cámara fija al ver una celda · Verificado

- Split y Patrón → Una celda mantienen el centro. Bloqueo de pan por Espacio,
  botón central, herramienta Desplazar y rueda. Zoom/restablecer centrados.
  Volver al patrón repetido recupera pan; fuente y geometría conservadas.
- 206 unitarias/TypeScript, build,4 dirigidas,111/111 E2E en203.8s,
  exit0,6 estáticas correctos. Logs cell-fixed-* en .runtime. README actualizado.
- Nuevo pedido posterior: referencias web de Escher/otros patrones y ejemplos
  editables mejores. Pendiente después de este cierre; comprobar cupo real.


## Publicación de cámara fija y continuidad de ejemplos

- bd96641 publicado en main;111/111 E2E,206 unitarias, build y6 estáticas correctos.
- Lectura inicial de referencias del museo/galería Escher (peces, aves, reptiles),
  Truchet y artículo de Lu/Steinhardt. Enlaces e implementación pendiente en
  CONTINUITY.md. Todavía no se añadieron ejemplos; preservar8 fixtures anteriores.
- Monitor indica10% restante secundario, winding_down. Cierre del incremento sin
  iniciar implementación nueva; timer del monitor apunta al reset real+60s.
  PROJECT_COMPLETE ausente; servicios4173/4174 conservados para revisión/feedback.


## PRD v3.0 y ciclo de 5 horas · Preparados para reanudar

- prd_v3.0.txt recibido; incluye ejemplos. Pendiente Fase0 y todas sus fases;
  no se inició implementación antes del reset solicitado por Pablo.
- Regla aclarada: sólo primaria5h pausa/reanuda. Secundaria sólo avisa y Pablo
  decide banked resets. Timer corregido a20/11/2026 20:24:46 Argentina, basado en
  reset primario real+60s; ya no espera25/11. AGENTS/README/dashboard actualizados.
- 12 pruebas Python correctas; monitor reiniciado sin duplicar y app conservada.
  API real confirma política y timer. Servicios4173/4174 activos; PROJECT_COMPLETE
  ausente. Commit de preparación, sin comenzar PRD3.0 durante esta ventana.


## V3.0 · Fase0 auditada y baseline verificado

- Leídos PRD y documentos obligatorios, inspeccionados motores/contratos/UX.
  Identificada reutilización de fuente única, matrices, Scene, captura y exportador.
- Baseline206 unidades/TypeScript,111 E2E en203,5s (exit0),12 monitor,build,
  6 estáticas raíz/subcarpeta correctos. Logs v30-baseline-* en .runtime.
- Plan incremental, inventario UX, matriz AC y revisión inicial de referencias/
  licencias documentados. Notebook GPL no se copia; ejemplos serán originales.
- Fases1–7 pendientes. Próximo: composiciones recursivas/espirales con UI, JSON,
  exportación y galería de ejemplos. Servicios LAN conservados; primaria real0%
  al reanudar. Secundaria sólo avisa; sin PROJECT_COMPLETE.


## V3.0 Fase1 · Núcleo funcional afín

- Operadores rotate/flip/beside/above/over/quartet/cycle/scale/translate,
  recetas de anillos/cuadrantes/ramificación y cuatro recetas de semejanza.
- Compilación determinística a matrices y hojas con IDs/niveles, sin duplicar
  fuentes; presupuesto/culling/detalle e inversas verificables. Fuente intacta.
- 216 unidades/TypeScript correctos, incluidas10 nuevas. Integración UI/archivos/
  exportación/ejemplos pendiente: no se declara completa Fase1.


## V3.0 Fase1 · UI, escenas, archivos y ejemplos integrados

- Esquema5/presets5, migración4 pura, definición opcional de composición y
  procedencia original. Fuente única, escenas finitas y captura inversa.
- Simetrías → Composición con recetas y parámetros agrupados; fuente/resultado,
  paletas y recetas personales. Archivo → galería modal paginada/buscable.
- Cuatro motivos/proyectos vectoriales originales: peces al límite, aves en
  cuadrantes, cardumen en espiral y aves en roseta. Ocho clásicos conservados.
- 220 unitarias/TypeScript,build,6 E2E nuevas correctos (cuatro resoluciones,
  edición/undo/JSON/SVG y recetas locales). Se corrigieron desbordes/altura y
  defs SVG necesarias para composición sobre Libre. Logs v30-* en .runtime.
- Cierre de Fase1 todavía pendiente: culling/contextos Fill, mediciones, validación
  independiente/exportaciones, README visual y regresiones generales.


## V3.0 Fase1 · Verificada y documentada

- Culling integrado al lienzo con tinta real, colocación inversa, IDs estables
  y detalle por píxel; exportación con detalle físico guardado. Presupuesto
  previo al culling. Contextos Fill incluyen composición geométrica; paleta no
  invalida topología. Fondo de tesela queda guardado para reactivar cobertura.
- 223 unidades/TypeScript,117/117 E2E (205,2s/exit0),build,8 estáticas sin
  Internet (4 raíz+4 subcarpeta) correctos. Cuatro ejemplos comparados por
  CairoSVG/Pillow/ezdxf: tinta, paletas, mm/DPI, editable/expandido y DXF2D.
- README actualizado con capturas de la aplicación, cuatro proyectos JSON
  portables y explicaciones antes de instalación/trabajo. Medición local del
  motor4096 colocaciones: mediana5,4ms/p9512,5ms, sin promesas de FPS.
- Fase1 y AC08/09 verificados; Fases2–7 siguen pendientes. Próxima Fase2:
  relaciones generales e IH. Referencia BSD TactileJS sólo cubre81 tipos; los12
  marcados adicionales requieren implementación/validación propia. No hay93
  tipos implementados aún. Servicios LAN/monitor primario conservados.


## V3.0 Fase2 · Núcleo isoédrico81 verificado

- Motor independiente con definiciones canónicas, matrices, partes J/U/S/I,
  parámetros y órbitas. TactileJS BSD3 fijado por SHA, archivo intacto/hash
  verificado y licencia distribuida; sin imágenes/demos ni dependencias nuevas.
- 387 unidades/TypeScript correctas (164 nuevas), dos por cada uno de81 tipos,
  además de cobertura y rechazos. Área/densidad,2π en vértices, isometrías/inversas,
  contornos Bézier, autointersecciones, orientación, solapamientos y presupuesto.
  Build correcto. Logs v30-iso-core-* en.runtime.
- Integración UI/modelo/JSON/exportaciones aún pendiente; no se declara completa
  Fase2. Doce IH marcados explícitamente pendientes, sin aliases ficticios.
  Fase1 publicada en0a9a3ce; no se inspeccionaron Actions/FTP.


## Referencias visibles · Feedback de Pablo

- Botón de libro junto a Ayuda abre modal nativo con scroll:16 repositorios
  consultados/bibliotecas más referencias matemáticas y visuales. Enlaces
  externos y avisos completos; búsqueda Ctrl+K. Se actualizará con nuevas fuentes.
- 387 unidades/TypeScript y build correctos. Navegador real a1366/1440/1920/390:
  scroll efectivo,16 enlaces, bounds completos, Escape/restauración de foco y
  estado del documento conservados. Logs references-{check,build,browser}.log.
- THIRD_PARTY_NOTICES/README/AGENTS actualizados según pedido: reutilizar
  referencias open source y mantener avisos/atribuciones, sin investigación
  extensa de licencias. Continúa integración IH del PRD3.0.


## Repositorio público ordenado · Pedido de Pablo

- Cinco documentos técnicos en docs/, seis PRD en docs/prd/ y logo en
  src/assets/icono.png, con bytes originales de PRD/logo conservados. README
  enlaza los documentos nuevos y docs/README.md sirve de índice. AGENTS y
  configuraciones fundamentales siguen en raíz.
- Originales locales caratula.jpg/favicon_io.zip conservados bajo.runtime,
  excluidos. .gitignore reforzado para entornos, FTP local, logs y subidas crudas.
- Revisión185 archivos seguidos sin IP privadas, patrones de tokens ni claves
  privadas; sin artefactos runtime/dist/dependencias seguidos. Enlaces locales
  revisados y475 unidades/TypeScript/build correctos sobre el trabajo actual.
  E2E IH en curso; el próximo push incluirá la reorganización verificada.


## V3.0 Fase2 · IH81 en el editor y archivos

- Catálogo visual con búsqueda IH, filtros, miniaturas de tesela/mosaico,
  presets rectos/curvos y cobertura81/93 explícita. Parámetros por páginas,
  edición de bordes/tangentes, centro de espejo, restricciones rectas y nodo
  de Casteljau que preserva la silueta. Ctrl+K y cuatro resoluciones sin overflow.
- Fuente única, captura/Scene/JSON5/presets/Fill y exportación conectados; nuevo
  kind evita que lectores anteriores eliminen datos desconocidos silenciosamente.
  Last-valid ante deformación inválida; no se toca el dibujo interior original.
- 475 unidades/TypeScript y build correctos;6 E2E dirigidas correctas
  (5 iniciales+IH41 repetido después de precisar selector de test). Suite completa
 123 en curso; nuevas estáticas IH/referencias pendientes.
- Fase2 todavía pendiente:12 tipos marcados, ejemplos figurativos y cierre
  transversal. Docs/recursos organizados antes del próximo push en85d22aa.


## IH81 · Regresión transversal y publicación

- 475 unidades/TypeScript,123/123 E2E integradas (208,2s),10 estáticas
  raíz/subcarpeta y build correctos. Referencias/avisos también probados en
  estático. Resultado final exit0 en v30-iso81-full-result.json.
- Raíz reorganizada, enlaces/documentos actualizados y captura real del catálogo
  en README. Mantener configuración de herramientas/AGENTS en raíz.
- Fase2 sigue pendiente:12 tipos marcados y ejemplos figurativos. Prototipo
  independiente de las12 construcciones cerró ciclos/redes/aspectos sin
  conflictos, pero aún no está integrado al editor ni se declara completo.


## IH1–IH93 · Catálogo completo verificado

- 12 construcciones propias por reflexión/estabilizador interior completan los
  81 tipos de referencia. Datos reproducibles y pruebas de clausura de cada
  borde/aspecto, grupo H, área, cobertura, isometrías y orientación.
- 524 unidades/TypeScript,124/124 E2E (207,8s),10 estáticas y build correctos.
  Siete E2E dirigidas incluyen fuente IH19 editable con copias internas.
- Los12 marcados pasaron CairoSVG/Pillow/ezdxf: tinta interior, SVG
  editable/expandido(error máximo0,067/255), PNG/JPEG96DPI y DXF2D/mm;
  fuentes JSON conservadas. Sin nuevos paquetes ni assets externos.
- AC06 verificado; Fase2 sigue pendiente de ejemplos figurativos y del flujo
  silueta enlazada→composición. Fases3–7 aún pendientes.


## Vistas completas, Desplazar vista y footer móvil

- Unificados bounds, recorte y marco de celda de traslación; IH89 ya no pierde
  la parte superior. Cámara centrada con espacio para controles; Ajustar y
  Restablecer muestran la referencia entera, sin reajustar al editar bordes.
- Desplazar vista junto al zoom; celda fija bloquea pan y permite zoom.
- Footer móvil apilado sin scroll de página, incluidos teléfonos horizontales;
  enlaces/contraste conservados, escritorio mantiene38px y una línea. README actualizado.
- 524 unidades/TypeScript, build,128/128 E2E(209,6s) correctos. Tras ajuste de
  altura móvil:5/5 dirigidas,372 encuadres IH y7 tamaños/orientaciones de footer;
  10 estáticas raíz/subcarpeta correctas. Evidencia cell-frame-final-* en.runtime.
- Primera corrida127/128 detectó overflow2px en ayuda IH19 móvil; texto acortado,
  caso dirigido y corrida completa128 posteriores correctos. Sin relajar aserciones.
- PRD Fase2 aún pendiente de figuras/flujo hacia composición/colores alternados;
  fases3–7 pendientes. Servicios LAN y monitor conservados; sin cierre del PRD.


## Snap de nodos independiente, vértices unidos y curvas abiertas

- Snap de barra controla proximidad entre nodos; grilla independiente en
  Preferencias. Distancia1–40px (inicial8), constante al variar zoom. Búsqueda
  del más cercano en coordenadas visibles, incluidas copias transformadas;
  indicador de destino. Preferencias completo en cuatro resoluciones.
- Al arrastrar un vértice coincidente se desplazan los extremos unidos, con
  matrices inversas propias y tangentes conservadas. Unión inferida por
  coordenadas, persistente al guardar/abrir; Alt permite separar, bloqueados
  excluidos. No se agregó propagación para mover objetos o editar números.
- Dos áreas comparten una línea:5 trazos,2 rellenos, sin duplicar el borde.
  Comprobados snap con grilla apagada,3 extremos movidos juntos y undo/redo.
- Bézier abierta sin relleno implícito en SVG/preview/hit-test/recorte expandido;
  color conservado para cerrar después. Fill sobre región de varios trazos
  sigue siendo independiente. Probado abierto/cerrado en navegador.
- 529 unidades/TypeScript, build,131/131 E2E(210,5s/exit0) y10 estáticas
  raíz/subcarpeta correctos. Evidencia node-snap-* en.runtime. Primera corrida
  detectó overflow de Preferencias1366; compactado y cuatro tamaños/final
  correctos. Prueba de arrastre exige coincidencia exacta de extremos y
  tolerancia4 decimales frente a ratón/DOM float32. README actualizado.
- Cierre por primaria95% usada; monitor programa reset primario real+60s,
  secundaria sólo avisa. Servicios LAN conservados. PRD v3.0 aún pendiente
  de ejemplos figurativos/flujo de composición/colores y fases3–7.


## Feedback recibido durante pausa de cupo · Pendiente del reset

- Reporte nuevo: snaps de ambos extremos de una curva/línea se desenganchan
  al unir el segundo. El vínculo por coincidencia no garantiza permanencia.
  Pendiente corrección y regresión específica; no implementado en esta pausa.
- Solicitado menú de clic derecho para separar snap, insertar nodo sobre curva
  y borrar nodo. Pendiente, prioritario al reanudar.
- Regla nueva: con primaria<=10%, incremento cerrado y monitor vivo, guardar
  feedback para ejecutar tras reset real de5 horas. Entrega activa con cupo
  disponible se conserva. Cambio del monitor pendiente, sin modificar timer.
- Sólo registro documental ahora; no nuevo incremento ni suite. Código anterior
  cerrado/publicado en7ded3ed; servicios conservados.


## Reanudación real · Cola de feedback durante pausa

- Reset primario confirmado: nueva ventana0% usada. Monitor ahora guarda
  feedback con waiting_reset y no despierta trabajo con primaria<=10%. Tras
  reset/banked reset lo entrega una vez; semanal nunca bloquea. Panel refleja
  la cola.14 pruebas Python correctas, sin mensajes de prueba al hilo real.
- Recargado sólo monitor después de cerrar el anterior, sin duplicación; app
  conserva PID, ambos servicios activos y HTTP200.
- Feedback de snaps, menú contextual, preferencias y Fill aún pendiente;
  se atiende antes del PRD, tal como pidió Pablo para el trabajo nocturno.


## Snaps permanentes, edición contextual y finalización de Bézier

- Unión explícita por ID/marco de copia: ambos extremos independientes,
  arrastre/números/transformaciones propagados, JSON y undo/redo. Separación
  explícita no se revierte por coincidencia. Duplicados/presets remapean grupos.
- Menú de clic derecho añade nodo sin cambiar la curva, borra nodo o separa
  snap; con Bézier activa termina sin Enter. Edición contextual no tapa móvil.
- Esquema/preset6, migración pura5→6, lectura1–5. Matrices y grupos validados.
  README/formato actualizados.533 unidades/TypeScript y build correctos;
  4 E2E dirigidas desktop y1 móvil, más2 anteriores de snap correctas.
- Contexto móvil inspeccionado; inserción comprobada contra curva original
  en101 muestras, clic de navegador dentro1,5px. Regresión integrada final
  pendiente tras feedback de preferencias/Fill; PRD sigue pendiente.


## Preferencias continuas y Fill fluido · Regresión nocturna verificada

- Perfil de trabajo validado en localStorage, independiente de nuevo estudio
  y undo geométrico. Snap/grilla/radio/unidades/vínculos/paneles continúan entre
  proyectos; P3/100%/centro/estructura50%/lápiz conservados. Fondos artísticos
  respetados y fondo preferido para nuevos estudios.
- Fill azul inicial, selector HSV visible con foco/teclado/puntero/táctil, HEX
  opcional debajo. Elegir color activa Fill y actualiza color vigente.
- Regiones derivadas bajo límites del conjunto, sin cambiar el orden de objetos
  normales. Paletas de composición conservan ojos/detalles al separar siluetas.
- 537 unidades/TypeScript,140/140 E2E(219,7s/exit0),10 estáticas y build correctos.
  Cuatro flujos dirigidos de preferencias/selector/píxeles en1440/390, más5 de
  fixtures históricos correctos. Primera corrida detectó5 supuestos viejos de
  reset de preferencias; preparados explícitamente sin relajar geometría.
- CairoSVG independiente confirmó los4 bordes completos en SVG editable y
  expandido. Evidencia preferences-fill-*, feedback-verified-full-* y
  fill-boundary-* en.runtime. Monitor14 Python. README/formato/arquitectura actualizados.
- Feedback cerrado como incremento; continuar ejemplos figurativos del PRD.
  Fase2 todavía pendiente de figuras/flujo/colores; fases3–7 pendientes.


## Fase2 · Cuatro figuras originales y flujo hacia composición

- Galería16 con peces IH43, aves IH44, reptiles IH1 y ornamento IH63, arte
  propio/fuentes independientes, metadatos/referencias y miniaturas reales.
- Silueta enlazada se deriva en vivo de los bordes y pasa a composición
  compatible con detalles intactos. Mosaico la pinta por tesela física;
  composición finita la incluye como fuente, sin duplicar fuentes canónicas.
- 542 unidades/TypeScript,145/145 E2E(229,5s),10 estáticas y build correctos.
 5 dirigidas de galería/edición/undo/flujo. Exportaciones de4 ejemplos con
  CairoSVG/Pillow/ezdxf correctas: error máximo SVG0,094/255, PNG/JPEG96DPI
  y DXF2D/mm. Native6 de los4 conserva sus fuentes.
- README con2 capturas reales y4 JSON descargables, scripts reproducibles.
  AC07 verificado; colores alternados y fases3–7 aún pendientes.


## Fase2 · Alternancia de teselas y período exportable

- Paletas2–6 por clase de celda/aspecto, índices negativos estables para93 IH,
  grupos de pintura derivados y fuente única. UI contextual sin scroll a cuatro
  resoluciones; Fill recolorea clase vigente/recarga sin duplicar fondos.
- tiling2 dentro de JSON6, rechazo explícito en lectores previos. Cambio de
  paleta no invalida caras ni vínculos. CeldaN×N común a referencia y exportación.
- Corregido recorte de varios ejes abiertos CompoundPath en Paper.js; se reúnen
  en una geometría para conservar opacidad.637 unidades/TypeScript/build OK.
-10 estáticas y14 monitor OK;4 figuras con tinta de cada color, SVG/PNG/JPEG/DXF
  independientes. Celda repetida vs vista directa: error máximo0,176/255.
  README/capturas/JSON actualizados. Primera regresión149/150: un fallo de
  igualdad de inputs derivados durante actualización asíncrona en móvil; dos
  dirigidas posteriores correctas sin cambios. Confirmación completa150/150
  (229,8s/exit0), sin relajar aserciones. Fase2 verificada.
- Primaria90% usado: cierre, commit y push autorizados; timer de reanudación
  primario+60s (07:31 ART21/11/2026), sin iniciar Fase3.
- Fases3–7 pendientes, PRD no completo.


## Fase3 · Hat/Spectre reales y ejemplos finitos

- Sustituciones headless BSD3 con atribución/hashes,13 semillas, matrices e
  IDs estables. Hat admite reflexiones; Spectre cúbico conserva una sola mano.
  Unión booleana verifica áreas, conexión y ausencia de agujeros significativos.
- Generador2 dentro de JSON6, fuente única editable/retorno, paletas y marcos
  de jerarquía, culling estable.657 unidades/TypeScript y build correctos.
-6 E2E nuevas verifican cuatro resoluciones, recarga tras guardado, dibujo de
  fuente, exportación y Fill con píxel real/persistencia bajo perímetro.
  Regresión156/156(239,9s) correcta. Ajuste posterior de encuadre de marcos/HUD:
  dirigidas finales Aperiódicas+IH93×4:11/11 correctas(48,7s), incluidos marcos
  visibles fuera del HUD;10 estáticas finales correctas.
-3 ejemplos matemáticos,2 capturas y3 JSON públicos. CairoSVG/Pillow/ezdxf:
  SVGeditable/expandido error máximo0,077/255, raster96DPI y DXF2D/mm.
- Hat4:7921 solicitadas/77 visibles con1 fuente, motor mediana2,8ms y
  p95observado3,6ms (20 muestras después5 calentamientos), sin medir render/FPS.
- Falta Girih/entrelazado para Fase3; fases4–7 pendientes.


## Fase3 · Girih, entrelazado y clasificación verificados

- Cinco polígonos medidos, rayos54°, ensamblados finitos, catálogo y unión manual
  con rechazo de colisiones/huecos. Fuente única; contrato generador3/JSON6.
- Solver de cruces/hebras con XOR, fases estables al girar/trasladar, autocruces,
  tangencias y ciclos impares. Bandas vectoriales con huecos reales; cortes
  aceptados explícitamente se declaran artísticos. Ejes fuente aproximados0,02mm
  sin modificar el original; presupuesto4096 recuperable con fuente editable.
- Regresión164/164(248,2s). Guardia afín posterior:677 unidades/TypeScript,14
  dirigidas(37,3s),10 estáticas y build finales correctos. Ocho E2E nuevas cubren
  cuatro resoluciones, catálogo, unión/rechazo/recarga, fuente impar/corrección,
  píxeles de fase y recuperación de4100 nodos sin pérdida.
- Dos ejemplos/JSON y dos capturas reales. CairoSVG validó5 cruces por archivo,
  ambos SVGs: color superior y hueco transparente; error máximo0,025/255.
  PNG/JPEG96DPI/240mm y DXF2D/mm; fuente1/0 objetos respectivamente.
- Fase3 cerrada; Fases4–7 pendientes. Próximo: núcleo Poincaré, sin declarar
  representación lista hasta completar UI/JSON/exportación y fuente intacta.


## Fase4 · Núcleo Poincaré, sin interfaz todavía

- Tres módulos matemáticos MIT fijados por hash, sin DOM, avisos distribuidos.
  Adaptador de polígonos {p,q}, marcos canónicos estables, arcos/adyacencias,
  culling por distancia al polígono y límites finitos explícitos.
- Proyección cúbica adaptativa con cota derivativa certificada, detecta lazos/S;
  rechazo si presupuesto/profundidad no permiten la precisión solicitada.
-704 unidades/TypeScript, build y10 estáticas correctos,27 nuevas. Seis modelos con70–337 polígonos
  renderizados por CairoSVG frente a muestreo Möbius independiente: error medio
  máximo0,029/255. Motivos rellenos con cota≤0,01mm en disco200mm. Diagnósticos
  locales, sin afirmar exportador/UI ni continuidad de bordes del motivo.
- Detalles, límites y pasos pendientes en HYPERBOLIC_CORE.md. Fase4 parcial;
  faltan representación derivada, fuente/regreso, cámara/LOD, trazos, nativo,
  artística, ejemplos y exportación antes de auditar AC12–13.


## Fase4 · Fuente plana a contornos derivados

- Adaptador puro de fuente preparada con límites256 objetos/4096 curvas,
  rellenos debajo de contornos, agujeros, transformaciones y estilos de trazo.
  Bézier abierta sin relleno implícito; fuente original intacta.
- Proyección con presupuesto global de segmentos por fuente, radio físico y
  cota cúbica certificada separada de estimación del contorneador de trazos.
-711 pruebas/TypeScript. CairoSVG comprueba píxeles de hueco/cuerpo/trazo
  variable bajo identidad, traslación periférica y reflexión; proyección≤0,005mm.
- Aún sin UI ni cambio de JSON; Fase4 parcial. Falta adaptación desde escena
  y presupuesto entre celdas, cámara/LOD, flujo fuente/regreso/artística/export.


## Fase4 · Cámara hiperbólica y detalle conservador

- Cámara SU(1,1) con centro seguro, semilla bajo la vista, marcos mundo/display
  separados; motivo no cambia de orientación al navegar. Filtro LOD por cota
  del círculo circunscrito, sin afirmar aceleración del BFS.
-717 pruebas/TypeScript y build; seis pruebas nuevas. Ocho diagnósticos
  independientes correctos, dos con cámara desplazada (70/343 celdas).
- UI/nativo/artística/exportación final siguen pendientes. Próximo: compositor
  derivado con presupuesto global entre celdas y reporte de propiedades separado.


## Fase4 · Compositor acotado y auditoría completa {p,q}

- Fuente preparada una vez; presupuesto global entre celdas, reporte separado
  modelo EXACT/motivo APPROXIMATED/bordes no garantizados/precisión/truncamiento.
  SVG diagnóstico con medidas físicas y metadatos escapados, sin ruta UI/export.
-905 unidades/TypeScript:92 pares válidos auditados en ciclos completos de
  vértice, adyacencias raíz y cámara de norma0,9; cero errores numéricos.
- CairoSVG: dos discos de85 celdas,43273/43206 segmentos≤150000, huecos,
  colores y grosor variable verificados. Proyección≤0,005mm, contorneador
  estimado por separado. Fuente original intacta en éxito y presupuesto excedido.
- Fase4 parcial. Próximo: contrato nativo de representación separado del
  generador y migración pura, selección/preparación desde escena/recortes,
  flujo fuente/regreso con worker/cancelación, modo artístico, ejemplos y
  exportaciones físicas finales. Fases5–7 pendientes; PRD no completo.


## Fase4 · Worker cancelable del núcleo

- Cliente AbortSignal y worker por trabajo, terminado en éxito/error/cancelación.
  Sin controles UI ni persistencia nuevos. Validación {p,q} antes de fuente.
-905 pruebas/TypeScript; Chromium real:85 celdas,21 ticks de respuesta observados,
  fuente intacta, aborto previo/activo y recuperación de errores correctos.
- Fase4 parcial: integración nativa/UI, preparación de escena/recortes, modo
  artístico, ejemplos públicos/exportaciones aún pendientes. Cierre de ventana
  al umbral primario, servicios y monitor conservados; push autorizado a main.


Cierre de ventana: primaria90% usado; timer confirmado 2026-11-21 12:32:53 ART, sin esperar
secundaria (44%).905 pruebas/TypeScript y build final correctos. Historial
publicado en main hasta fb00c80; revisión textual pública sin IPv4 privadas.
4173/4174 conservados con los mismos procesos, sin duplicados. Última nota de
continuidad se publica en commit separado. No se inició otro incremento.


## Feedback · Proteger el trabajo y ordenar el monitor

- Confirmación antes de reemplazar proyectos/ejemplos/biblioteca y eliminar
  selecciones, aplicaciones o instancias: Cancelar / Guardar / Descartar.
  Escape cancela; guardar espera la transacción local, no reemplaza si falla.
  Cancelar el guardado invalida también la operación pendiente.
- Monitor: feedback primero y avances después, ambos recientes primero; commits
  al final con orden conservado. HTML se sirve en vivo sin duplicar/reiniciar servicio.
-907 unidades/TypeScript,6 E2E dirigidas y14 pruebas del monitor correctas.
  Chromium confirma orden/texto seguro. Captura real y README actualizados.
- Regresión completa170/170(271,7s/exit0) y build correctos. Pasada anterior
  166/170: dos fixtures sin confirmar reemplazo y dos lecturas antes de persistir
  el ID de importación; corregida sincronización/consentimiento de pruebas,
  conservando las aserciones de contenido. 10 estáticas raíz/subcarpeta finales correctas.
- Después del commit, revisar el nuevo feedback que Pablo avisó por conversación.
- Primaria renovada comprobada; secundaria sólo avisa. Después del feedback,
  continuar integración nativa/UI de Fase4; núcleo no completa el PRD.


## Feedback de navegación · Uniones al mover el marco de simetría

- Origen/orientación de una red sin tesela física transporta la colocación del
  motivo junto con su marco: S'=D S D⁻¹, P'=D P. Mantiene cierres entre copias
  sin tocar puntos, handles ni referencias de unión. Rellenos vinculados con
  dependencias de igual movimiento transportan sus referencias y contexto.
-935 unidades/TypeScript.28 nuevas:17 wallpapers,7 frisos,2 radiales, fuente
  intacta, JSON/undo, conjuntos independientes y Fill vinculado real.
- Dos E2E desktop/móvil verifican la lente de dos Bézier en copias P3 distintas:
  ambos extremos unidos, píxel azul real de exportación, origen/rotación, undo,
  redo y recarga. Tres dirigidas finales correctas con regresión del origen v2.
  La primera prueba móvil exigía cerrar el panel antes de pulsar Deshacer; fixture
  corregido sin forzar clics ni reducir aserciones. Cinco pruebas de snaps existentes
  también correctas en la primera corrida. Regresión completa se hará con la UX.
- Continúa feedback193816e: simplificar entradas izquierdas, aclarar conjuntos/
  candados/modos, favoritos accesibles, sliders y entrada visual a Teselas.


## Feedback193816e · Navegación útil, controles y bloqueo verificados

- Rail izquierdo reducido a Simetrías/Teselas/Capas/Preferencias. Herramientas
  directas y propiedades a la derecha; polígono regular en hexágono+. Aplicar
  arriba abre sus controles, cierra el derecho en móvil y puede reabrirse.
- Alcance explícito: Este conjunto cambia sólo el activo (pasa a propia si
  heredaba); Compartida sólo afecta los que la usan. Favorito actual accesible
  por estrella, recientes conservados. Red en grupos cortos excluyentes de
  tamaño y orientación/origen; tres sliders, P3 ajuste fino±6° provisional
  según ejemplo recibido, campo numérico preserva otros valores.
- Teselas con tarjetas Encastre/Aperiódicas/Girih; Forma sólo con opciones reales.
  Corregido panel vacío tras nuevo estudio con última pestaña Bordes/Tangentes.
- Objetos y conjuntos distinguidos; filas muestran cantidad de trazos. Candado
  impide seleccionar, modificar y borrar; visibilidad/desbloqueo siguen disponibles.
  Protegido también frente a recetas de edición y selección residual.
- Abrir otro contexto durante un puntero capturado se difiere hasta terminar el
  gesto: mantiene las coordenadas originales y permite cambiar de grupo con Ctrl+K.
  La señal sigue el puntero real, independiente del historial/gestos de paneles.
-938 unidades/TypeScript,179/179 E2E(285,3s/exit0),10 estáticas raíz/subcarpeta
  y build finales correctos. Primera completa169/179: fixtures de alcance/labels,
  dos desbordes de paleta por pocos píxeles y regresión de reflujo durante captura;
  todos corregidos. Captura fija volvió a pasar con los mismos puntos esperados.
- Guía WORKSPACE_GUIDE.md responde todas las dudas; README/capturas reales y4 JSON
  básicos regenerados. Script de capturas espera Fill aplicado aunque el antiguo
  banner esté oculto, y luego el guardado. No vuelve a mostrar un banner permanente.
- Fases0–3 verificadas. Fase4 sigue sin contrato nativo/UI/artística/exportador
  público; no declarar PRD completo. Próximo: fuente preparada desde escena/celda/
  recorte con estilos contorneados, versión nativa y flujo plano→derivada→fuente.


Confirmación de cierre: señal de fin de interacción diferida a microtarea después
del snapping/commit de burbujeo. Nueva completa179/179(285,3s/exit0),938 unidades.
Primaria90% usado: terminar checks/documentación/commit y esperar reset; no se
inicia otro incremento. Monitor conserva timer real, secundaria sólo avisa.


## Fase4 · Fuente finita desde escena, celda o ventana

- Ruta plana compartida con exportación, con recorte de ventana desplazada,
  celda rectangular/de red o dominio fundamental. Incluye copias que cruzan el
  límite y Fill vinculado entre curvas de distintas instancias.
- Regiones de pintura con ID/rol conservados al recortar y materializar teselas.
  Guiones/perfiles contorneados antes del recorte; rellenos debajo de líneas,
  huecos/reglas/opacidades conservados y fuente canónica intacta.
- Presupuestos explícitos y fallo atómico; fuente preparada ligada a p/q.
  Informe separa recorte numérico y contorneado de precisión del mapeo cúbico.
- Worker prepara proyecto y proyecta dentro del hilo desechable, conserva
  cancelación previa/activa y recuperación.946 unidades/TypeScript correctos,
  8 nuevas de integración. Chromium:85 celdas del proyecto; SVG/raster29 celdas
  con píxeles de transparencia/azul/contorno y cota de proyección≤0,005mm.
- Regresión179/179(4,8min/exit0), build y10 estáticas raíz/subcarpeta correctos.
  Logs flat-source-* en .runtime. Contrato nativo/UI/artística/ejemplos pendientes:
  no completa Fase4. Servicios LAN conservados, sin feedback nuevo pendiente.

## Fase4 · Integración nativa y vista geométrica verificadas

- Fuente finita publicada7541051 con946 unidades,179 E2E y10 estáticas/build.
- Nuevo contrato de visualización independiente del generador, JSON7 y migración
  pura desde6. Versiones/modelos/parámetros inválidos y fuentes inexistentes se
  rechazan.952 unidades/TypeScript correctos, incluida conservación de fuentes.
- Vista no editable de Poincaré en verificación: fuente/celda/ventana, p/q,
  cámara, precisión, estructura, cancelación, vuelta a fuente y guardado nativo;
  SVG físico y raster PNG/JPEG. 5 pruebas dirigidas finales correctas, incluidos escritorio y móvil.
  Primeros fallos de prueba por selector ambiguo de imágenes/iconos y etiqueta
  incorrecta del diálogo Guardar; corregidos sin relajar las aserciones.

- Regresión184/184(4,9min/exit0),5 dirigidas finales después de impedir guardar
  opciones sin actualizar también tras cancelar un cálculo sin resultado; build
  y12 estáticas finales raíz/subcarpeta correctos, con galería/worker/SVG sin Internet.
- Comprobado con el build anterior REAL: lector JSON6 rechaza documento JSON7,
  sin abrirlo como fuente plana.952 unidades/TypeScript finales correctos.
- Galería23: peces{7,3} y aves{5,4}, originales adaptados,100 celdas y170477/
  119989 segmentos bajo250000. JSON/miniaturas/capturas reales desktop/mobile;
  fuente editable intacta. Motivos compartidos en módulo sin ciclo de imports.
- README actualizado con instrucciones, imágenes, límites y JSON antes de
  instalación. Sin IP privadas en archivos públicos. Servicios LAN conservados;
  push autorizado sin inspeccionar despliegue. Fase4 sigue parcial: modalidad
  artística, bordes pareados canónicos y color por clase pendientes, además de
  fases5–7. No PROJECT_COMPLETE.


## Fase4 · Núcleo del disco artístico y geometría compartida

- Deformación radial explícitamente ARTISTIC; mapa suave invertible al disco,
  cota analítica por hull para S/lazos, subdivisión de Casteljau y límites globales.
  Conserva pinturas/huecos/opacidad/IDs y fuente intacta, sin afirmar hiperbólica.
- Escena finita, normalización de regiones, subdivisión y ciclo de vida del worker
  compartidos; arte no necesita p/q ficticios. Poincaré mantiene API/modelo/cota.
-964 unidades/TypeScript,12 nuevas (inverso,1001 muestras por curva,4 compresiones,
  estilos, escala física, límites y XML);5 E2E públicas Poincaré finales correctas,
  build y12 estáticas raíz/subcarpeta correctos. Regresión184 anterior conservada;
  no se repitió completa al no cambiar flujos públicos ni quedar fallos abiertos.
- Worker artístico real:108 pinturas/101669 segmentos/cota≤0,005mm,53 ticks de
  respuesta observados, cancelación previa/activa, recuperación y fuente intacta.
  CairoSVG independiente: error medio0,1696/255,6 probes correctos; presión fina/
  gruesa, agujero y recorte reales. Poincaré worker85 celdas/raster29 conserva
  exactamente píxeles y cota previos. Evidencia art-core-* en .runtime.
- ARTISTIC_DISK_CORE.md detalla mapa, derivadas, cota, límites y reproducción.
  Selector/contrato nativo artístico/ejemplos públicos pendientes del siguiente
  incremento; bordes canónicos y color por clase aún pendientes en Fase4.
  Servicios LAN conservados. No PROJECT_COMPLETE.


## Fase4 · Modalidad artística integrada, ejemplos y regresión verificadas

- Diálogo común con selector geométrico/artístico; parámetros propios y fuente/
  recorte/medidas conservados al cambiar. Arte explícitamente ARTISTIC, sin
  controles p/q/geodésicas. JSON7/visualización1 por kind estricto, guardado/
  reapertura/regeneración y retorno a fuente; lector geométrico7 anterior REAL
  rechaza el tipo artístico. Margen de clamp evita exceso de1ULP sobre radio0,9
  detectado por la prueba, sin aflojar el contrato.
- Fuente intacta también después de editar con herramienta Línea y regenerar:
  nuevo ID aparece en SVG. SVG físico80mm, PNG/JPEG302px a96DPI con hueco,
  color/perfil reales; worker cancelado y reintentado, sin geometría parcial.
- Galería25,2 nuevos originales artísticos: peces117 pinturas/40850 segmentos y
  anillos108/40669. Fuente única+instancias; presupuesto explícito12000 cúbicas
  sólo en el ejemplo detallado de peces, dentro del límite24000. Miniaturas/
  JSON7/capturas UI reales, README imágenes/uso antes de instalación.
-968 unidades/TypeScript;10 E2E específicas(27,8s),regresión189/189(5,1min/exit0),
  build y14 estáticas raíz/subcarpeta finales correctos. Ambas modalidades con
  worker/galería/descarga sin Internet. Logs/artefactos art-ui-* excluidos de Git.
- Siguiente: bordes compartidos por triángulos reflejados. Diseño NO implementado
  en HYPERBOLIC_CHAMBERS.md, contrastado con fuentes primarias; no declara
  exactitud ni criterios completos sin pruebas. Color por clase también pendiente,
  luego fases5–7. Servicios LAN originales conservados, sin feedback nuevo.


## Fase4 · Cámaras reflejadas y bordes compartidos del núcleo

- Mapas por dos afines cuadrado→triángulo en Klein y proyección Poincaré;
  continuidad en quiebre y cota Lipschitz allí, Hessiana en regiones suaves.
  Partición correcta para92 pares, cámaras directas/reflejadas y S/lazos.
- Topología DSU por adyacencias; puntos O/E/V compartidos y caché de geometría de
  bordes y curvas coincidentes/reversas, con rectas normalizadas después del
  estilo. Todos los segmentos emitidos cuentan contra el presupuesto global.
  C0 de cámaras, adaptación APPROXIMATED; no declara C1/simetría plana preservada.
- SVG agrupa copias disjuntas del mismo contorno, sin sobrepintar alpha ni mutar
  el resultado.1077 unidades/TypeScript(109 nuevas),10 E2E públicas(27,8s),build
  y14 estáticas finales raíz/subcarpeta correctos. Regresión189 anterior conservada.
- Tres workers8 celdas/112 cámaras/43008–57456 segmentos;196 curvas de borde
  reutilizadas,cota≤0,005mm,ajuste canónico7,35e−14mm separado/no certificado.
  Cancelación activa y recuperación, fuente intacta. CairoSVG independiente
  máximoerror0,1156/255,14 bordes3×3 con alfa128 uniforme, huecos y presión.
  Sonda de presión corregida para muestrear píxel contenedor y margen anti-alias;
  no se relajaron aserciones de color/alfa. Artefactos/logs chambers-* privados.
- Referencias incorpora dos fuentes primarias matemáticas (18 repos conservados).
  HYPERBOLIC_CHAMBERS.md detalla construcción y pruebas. Todavía sin UI/nativo/
  ejemplo público de esta adaptación; siguiente incremento los conecta. Color
  por clase y fases5–7 pendientes. No PROJECT_COMPLETE. Servicios LAN conservados.


## Fase4 · Cámaras reflejadas públicas, contrato y ejemplo

- Selector de adaptación inscrita/cámaras reflejadas en Poincaré; detalle inicial
  prudente, controles compartidos, aviso C0/tangente y fuente plana editable.
  Dispatcher validado dirige cada contrato al worker correcto. Exportación física,
  cancelar/reintentar, guardar/reabrir y retorno con fuente intacta, móvil/desktop.
- JSON7 con Poincaré componente2; migración pura desde1 a inscrita/4096 curvas.
  Lector anterior REAL congelado rechaza2, sin interpretar el disco como plano;
  métodos desconocidos rechazados. Artistic-disk permanece1.
- Galería26, nuevo original Bordes compartidos {7,3}: campo con hueco+Bézier,
  ventana60×60mm,24 celdas/336 cámaras/119420 segmentos/876 curvas reutilizadas.
  Miniatura, JSON y captura real; README uso e imágenes antes de instalación.
- 1080 unidades/TypeScript,14 E2E específicas iniciales y194/194 de regresión
  completa(5,1min/exit0), build y16 estáticas finales correctos(8 raíz+8 subcarpeta).
  Primer intento estático expuso selector de prueba anidado en el mismo botón;
  corregido sólo el selector y ambas suites completas correctas después.
- Monitor95% primaria usado: cierre de incremento, sin comenzar otro. Reanuda
  después del reset primario real; secundaria sólo aviso. Servicios LAN originales
  conservados,0 feedback pendiente. Color por clase, auditoría Fase4 y fases5–7
  pendientes. No PROJECT_COMPLETE ni inspección Actions/FTP tras el push.


## Feedback test1 · Borrado múltiple directo y deshacible

- Delete/Backspace y Eliminar selección ya no abren el diálogo de reemplazar
  estudio; borran la selección actual y se pueden deshacer. Se conserva protección
  de nuevo/carga/ejemplos y bloqueo de objetos.
- Nodos con selección múltiple explica edición individual y ofrece Eliminar
  objetos seleccionados. Pruebas reales Shift+click, Delete, Backspace, undo y
  conservación de objetos bloqueados en escritorio/móvil.
- 1080 unidades/TypeScript,6 E2E de protección y2 de multiselección correctas;
  build correcto. Primeros selectores de test/mobile tap ajustados a DOM
  real y cierre de panel superpuesto, manteniendo aserciones de resultado.
- Feedback restante: uniones al variar ancho60→61, Fill stale del archivo aportado,
  reemplazar galería y buscar motivos parametrizados adaptables. Servicios LAN
  originales conservados, primaria real reiniciada; secundaria sólo aviso.


## Feedback test1 · Tamaño de red, unión antigua y archivo corregido

- Cambios de tamaño/base del mismo grupo transportan la construcción por
  conjugación afín con placement; nodos, tangentes y gauges canónicos intactos.
  74 casos de marcos rígidos/tamaño60→61/bases afines en17 wallpaper,7 frisos y
  2 radiales. Teselas físicas y cambio de grupo conservan su semántica.
- Original de Pablo conservado. Rescate explícito genera test1-corregido.json:
  una unión antigua con desfase0,3mm reparada, dos Fill stale recalculados contra
  áreas cerradas actuales. Fuente/candados/estilos/IDs controlados, sin mutar carga
  normal ni original. Ampliación de límites sólo habilitada en el script de rescate,
  con dueños anteriores, solapamiento y unicidad; ambigüedad sigue rechazándose.
- 1136 unidades/TypeScript y12 E2E específicas correctas: protección/borrado,
  estudio real desktop/móvil, recarga/ancho60→61, Bézier de distintas copias con
  Fill real. Primeras pruebas de ancho ajustadas para abrir el grupo de controles
  correspondiente. Primera suite completa197/198: falló sólo la aserción antigua
  de confirmar Delete, actualizada al borrado directo;7 navegaciones dirigidas
  correctas(24,6s), build y16 estáticas finales(8 raíz+8 subcarpeta) correctos.
  Repetir suite completa tras el cambio del panel para cerrar regresión actual.
- Pablo ya recibió enlace al JSON corregido. Nuevo feedback de parpadeo al
  abrir/cerrar panel derecho: próximo incremento antes de renovar galería.


## Panel derecho · Corrección del cuadro intermedio

- ResizeObserver actualiza tamaño del lienzo y viewBox antes de pintar mediante
  flushSync; conserva distribución original desktop/móvil. Prueba con PNG reales
  del compositor Chromium: código anterior dibuja66→50→66px durante apertura/cierre;
  corregido mantiene66px durante toda la secuencia. Botón y selección automática.
- 2 E2E nuevas1440/1920 correctas(16,9s),1136 unidades/TypeScript. Suite completa200
  flujos200/200 correcta(5,3min/exit0), build y16 estáticas finales correctos
  (8 raíz+8 subcarpeta, sin Internet). Superposición desktop
  explorada y descartada por ocultar puntos de edición; CSS original conservado.
- Pablo confirmó desde su PC LAN: «ya no hace más el flick».
- Próximo: reemplazar galería por ejemplos nuevos de funciones representativas.
  Fuente vectorial real de Functional Geometry localizada en mapio/programming-
  with-escher, con licencia GPL3 disponible. Todavía sin incorporar datos/código;
  mantener avisos al hacerlo. Servicios LAN originales conservados.


## Galería renovada y exploración sin pérdida de información

- Galería15 con miniaturas/JSON reales:7 originales,5 construcciones matemáticas
  y3 estudios con datos licenciados. Se retiran del menú los ejemplos anteriores;
  fixtures y compatibilidad interna quedan en archive.ts. Referencia de peces de
  Functional Geometry, fuente única y receta Henderson con412 instancias a nivel3.
- GPL3 y archivos originales íntegros/hashes comprobados; créditos en Referencias,
  JSON y SVG plano/derivado. Lector previo REAL rechaza nueva receta. No incorpora
  imagen del grabado. Nuevos ejemplos con encastres priorizados; variantes artísticas
  diferenciadas. README con imágenes/uso antes de instalación.
- Galería sin scroll en6 resoluciones, incluida320×568 y844×390. Familias/recetas
  recuerdan colores, marco y parámetros en JSON; composición usa silueta derivada
  sin reescribir fuente. Colocación por grupo recuperada tras explorar otra red.
- 1152 unidades/TypeScript.8 E2E nuevas de galería/perfiles correctas previamente;
  primera regresión210 tuvo202 correctas. Se corrigieron fixture histórico/foco,
  preset cuyo Fill no coincidía con palette[0], selector de color y helper de panel;
  repetición completa final en curso. Datos15 regenerados después de la corrección.
- Informe solicitado por Pablo: docs/STATUS.md, actualizar checks antes de commit.
  PRD v3.0 todavía parcial; v3.1 no se inicia hasta cerrar/v3.0. Servicios LAN
  originales activos, cupo secundario sólo aviso, sin PROJECT_COMPLETE.


## QA eficiente · Primera verificación real

- Runner/reporter compactos, evidencias completas, selección conservadora,
  bloqueo de suites, timeout/cancelación y reutilización por huellas.
-25 pruebas nuevas de infraestructura correctas. FAST real:28 infraestructura
  (incluidas3 FTP)+19 E2E,81s PASS. INTEGRATION y FULL todavía pendientes de cierre.
- qa_admin confirmado por metadatos reales: rol/modelo gpt-6-luna/low/readonly,
  retorno al padre; sin cambiar modelo principal ni configuración global.
- Preparados cierre Git explícito y gate quality→deploy del mismo SHA/dist.
  Documentación operativa: QA.md. Siguiente: cerrar gates y métricas, commit/push.
- Pablo cerró44ead3f y validó210 E2E del incremento anterior. Después de QA va
  el PRD de galería más pulida; luego pendientes v3.0, sin empezar v3.1.


## QA eficiente · Integración y diagnóstico localizado

- INTEGRATION PASS:28 infraestructura,19 E2E,8 estáticas/build,113s.
- Primer FULL:1152 unitarias y208/210 E2E; dos comprobaciones de imágenes no
  esperaban su descarga. Misma aserción con espera correcta:4/4 dirigidas PASS.
-28 pruebas del supervisor correctas; conteos de FAIL conservados, flags de
  estáticas/baseURL aislados y concurrencia local hasta4/CI2. FULL final en curso.


## QA eficiente · Reutilización E2E por archivo

- Segunda FULL:209/210 E2E,401s; un test tomaba el documento antes de finalizar
  el refresco asíncrono de vínculos. Se espera el punto fijo persistido y se
  mantiene la comparación completa antes/después de abrir paneles:2/2 dirigidas PASS.
-30 pruebas del supervisor correctas. Inventario real+fuentes/contexto/evidencia
  permiten reutilizar archivos completos aprobados. La FULL actual ejecuta sólo
  v22-fill.spec.ts y verifica los demás contra sus pruebas reales anteriores.
  El gate global sigue pendiente hasta completar también validadores y builds.


## QA eficiente · Cierre verificado

- FULL PASS:34 infraestructura,1152 unitarias,210 E2E verificadas,16 estáticas,
  builds raíz/subdirectorio y21 pasos independientes. Gates/exits/evidencia reales.
- Tras corregir esperas,21 E2E nuevas+189 reutilizadas; gate256s. Guardia final de
  cancelación/incompletos: FULL133695ms. Repetición idéntica290ms, sin otra batería.
- Resumen211B frente a25462B histórico; medición de texto, no equivalencia de cupo.
  Modelos verificados/fallback, Git explícito y CI dependiente de calidad listos.
- Siguiente galería de referencia y pulido visual; después pendientes v3.0.
  Reporte STATUS.md y aceptación QA_ACCEPTANCE.md. Servicios LAN conservados.

## Fix E2E de IH43 y CI dividida

- Diagnóstico real del run fallido44999316961 (dos intentos, mismo fallo):
  209/210, carrera del worker de silueta linkeada, no un hang; los15 min son
  qa:full completo en el runner.
- tests/tile-colors.spec.ts: settledSource espera tres lecturas estables antes
  de capturar la fuente; 5/5 del archivo en verde local.
- Workflows separados: Deploy FTP (rápido, ~2 min) y QA gate (full, paralelo,
  sin bloquear). Artefacto pattern-dist retirado (sin consumidor y con bug
  latente de ruta). README y docs/QA.md actualizados.
- Pendiente motor: reescritura canónica espuria al abrir ejemplos linkeados.

## PRD galería · incremento 1

- 3 estudios nuevos integrados y verificados: lagarto de Escher (APPROXIMATED,
  fuente trazada de dominio público) + 2 ornamentales Bézier EXACT (MIT).
- Catálogo pasó de 15 a 18; test de portabilidad actualizado al conteo nuevo.
- docs/ESCHER_VECTOR_SOURCES.md con la tabla de las 11 fuentes y su estado;
  modal Referencias y THIRD_PARTY_NOTICES ampliados; miniaturas reales generadas.
- qa:fast: 1152/1152 unitarias; E2E 209/210 con un flake de timing que pasa
  aislado (v22-fill dense). Runner E2E con presupuesto 1800s.

## v3.1 · Publicaciones

- Backend PHP sin BD en public/api y public/s: ID Base62, GZIP atómico, hash,
  límites, rate limit/cuota con flock, idempotencia, retiro con secreto, OG+CSP.
- Frontend: botón Compartir, diálogo con miniatura real, redes, Instagram
  honesto, retiro local, sugerencia tras guardado con preferencia persistente.
- Integración PHP real: 28 comprobaciones (scripts/share-php-test.mjs).
  E2E de compartición: 3 pruebas. Benchmark: JSON p50 5,1 KiB, gzip p50 2,1 KiB.
- Docs: SHARE.md, ACCEPTANCE_V31.md, README y workflow de CI actualizados.

## v4.0 · Experiencia

- Preferencias de experiencia (idioma/tema/modo) en localStorage propio
  `pattern.experience.v1`, separadas del documento; sin undo ni dirty.
- i18n completo ES/EN: 84 claves tipadas, 777 frases UI, 186 mensajes técnicos
  (incluye defaults de geometría y motor). Barrido permanente en
  tests/i18n.spec.ts tras dos pasadas por feedback de Pablo.
- Tema claro/oscuro con tokens semánticos (245 literales migrados) y bootstrap
  pre-React sin destello. Lienzo oscuro #1b211c con trazo #e7eee1 y relleno
  #a9cfe0 para geometría nueva (pedido de Pablo); fondos elegidos intactos.
- Modo simple por defecto con curaduría declarativa (ui-mode.ts): rail
  esencial, chips de simetría, teselas periódicas, galería amigable y escapes
  explícitos a avanzado. Sin mutación de documentos.
- tests/experience.spec.ts: 6 pruebas (detección, manual, simple, integridad,
  8 combinaciones) + 6 de i18n. qa:fast PASS 25/25 y 132/132.

## Galería · incremento de referencia

- 4 estudios nuevos integrados con geometría medida: Night and Day (aves
  claro/oscuro), Peces GDJ, Lagartos en espiral y Lagarto torturado. Todos
  APPROXIMATED, con fuente Bézier editable y procedencia por estudio.
- reference-assets.ts guarda los trazados extraídos; reference-builders.ts los
  convierte en estudios con redes p1 o receta de semejanza del motor.
- Miniaturas y JSON de ejemplo por el pipeline real (capture-gallery).
- README con inglés primero y español después, enlace en el subtítulo.


## Saneamiento · Compartición, concurrencia y QA

- Manifest del build y base de página compartida unificados; ID en atributo HTML.
  Paper core elimina la dependencia del compilador PaperScript y reduce su bundle
  241115→211728 bytes conservando atribuciones/API geométrica.
- Lock de mutación para publicar/retirar: límites, idempotencia y contadores
  se coordinan con la escritura. PHP de pruebas usa varios workers reales.
- QA selecciona las regresiones específicas nuevas e incluye PHP y la apertura
  compilada de enlaces; huellas incluyen versión/extensiones/entorno PHP.
- Dirigidas:37 comprobaciones PHP,9 aperturas compiladas y3 pruebas de selector.
  Primera prueba compilada detectó PaperScript/CSP; FAST cancelada antes de la
  corrección, no aprobada. FAST posterior PASS:35 infraestructura,859 unitarias,216 E2E (431s). FULL PASS:35 infraestructura,1185 unitarias,230 E2E,16 estáticas;34 pasos en179s.
- Continuidad de1816 líneas archivada sin perder contenido; punto vigente breve.
  Formato JSON7 y estado operativo/documentación actualizados; PRD locales intactos.
- Próximo: catálogo/diálogos bajo demanda y
  separación de responsabilidades de UI. Saneamiento global todavía pendiente.
- Cierre real: FULL PASS34 pasos/179s;35 infraestructura,1185 unitarias,
  230 E2E (216 reutilizadas+14 nuevas ejecuciones),16 estáticas,21 validadores,
  PHP37 y12 aperturas compiladas. Evidencia: .runtime/qa/
  2026-12-03T19-04-19-147Z-a62920cb/report.json. Servicios LAN conservados.


## Saneamiento · Catálogo y diálogos bajo demanda

- Catálogo de presentación separado de los constructores:23 descriptores generados,
  miniaturas locales verificadas y metadatos públicos idénticos a la base.
  Abrir/explorar la galería no construye estudios; seleccionar crea sólo el elegido.
- Ocho diálogos diferidos con caché del módulo, espera cancelable y error que
  conserva el acceso al guardado. Cancelación evita aperturas y creación tardías.
- API síncrona, fallback histórico, geometrías, fixtures y atribuciones conservados.
- FAST dirigida PASS5 unitarias/3 E2E (11s). Primera FAST detectó inferencia de tipos
  en el loader: corregida con fábricas async tipadas, sin relajar TypeScript.
- Una medición inicial con Suspense mostró300ms extra; cargador explícito elimina
  esa espera. Build compilado:8 aperturas correctas, muestra local83–135ms.
- JS inicial1285719→1144710 bytes; gzip local405498→359436. No se atribuye ahorro
  de bytes a mejoras de latencia o a compresión real del hosting.
- FULL de cierre en curso; después separación de responsabilidades de UI/estado.
- FULL inicial:1190 unitarias correctas y221/233 E2E;12 esperas asumían carga
  síncrona o confundían cancelar apertura/cálculo. Se espera galería cerrada,
  ID realmente persistido y diálogo de exportación concreto; comparaciones de
  fuente, geometría y archivo intactas. FAST de los5 archivos PASS39/39 (79s).
  FULL final en curso con evidencia anterior íntegra reutilizable por archivo.
- Diagnóstico de caché: una FULL fresca tenía proofs vacíos y se rechazaba como
  candidata aun con archivos íntegros aprobados. Segunda FULL cancelada antes del
  cierre para corregir el guard; su E2E incompleta no se reutiliza.2 regresiones
  nuevas PASS: reutilización real sin lanzar Playwright y rechazo de hashes
  heredados ausentes/alterados. FULL final posterior a la corrección en curso.
- FULL final PASS36 pasos/170s:37 infraestructura,1190 unitarias,233 E2E
  (32 archivos completos reutilizados:194+39 casos),16 estáticas,21 validadores,
  PHP37,12 enlaces y16 aperturas de funciones. No se reutiliza la E2E cancelada.
  Reporte .runtime/qa/2026-12-03T19-51-32-315Z-15e6cda8/report.json.
- Carga inicial relativa1144710 bytes, gzip359436 frente a1285719/gzip405498 de
  la base. Primeras aperturas finales90–138ms en local; mediciones con hashes en
  la evidencia del gate. Sin porcentajes de mejora de latencia ni de hosting.
- Siguiente: separación de responsabilidades de App/Canvas/estado; saneamiento
  global pendiente. Servicios LAN conservados, cierre/push autorizado.


## Saneamiento · Responsabilidades de archivos, cámara y estado

- Flujos de archivos separados en useProjectFiles (puerto de16 campos/acciones)
  y ProjectFileDialogs (sin Studio/geometrías). Se conservan guardado protegido,
  validación, fallo real de IndexedDB, identidad del documento y orden de diálogos.
- useCanvasViewport recibe sólo el reset; conserva medición y viewBox sincronizados
  por flushSync antes del paint. Captura/inversas/zoom/fit/gestos quedan en Canvas.
- Reconciliador puro extraído de useStudio: uniones, Fill manual/derivado, estilos
  de selección y referencia de visualización. Historial/autosave/fechas permanecen
  en su propietario y con el mismo orden de ejecución.
- App1407→1145 líneas, Canvas2425→2370, useStudio884→828. Sin reclamos de ahorro
  de CPU/memoria; se mantiene la estrategia de clonado y snapshots.
- FAST dirigida PASS4 unitarias/13 E2E (97s). FULL de cierre en curso; selección
  QA actualizada para los nuevos límites. PRD/fixtures/logo intactos.
- Próximo: perfiles reales de gestos, historial y autosave antes de optimizar.
- Cierre real: FULL PASS36 pasos/557s,37 infraestructura,1194 unitarias,
  233 E2E (220 ejecutadas+13 reutilizadas),16 estáticas,21 validadores,
  PHP37,12 enlaces y16 aperturas de funciones. Evidencia en .runtime/qa/
  2026-12-03T20-22-43-868Z-e1f8566a/report.json. Sin fallos del gate.
- App contiene262 líneas menos; cámara/reconciliación tienen límites propios.
  No se alteran estrategias de historial/autosave, gestos ni formatos.
  Siguiente: perfiles antes de optimizar. Servicios LAN conservados.


## Saneamiento · Perfil de edición y snapshot de autoguardado

- Herramienta profile-editing mide clonado, reconciliación, commit, serialización,
  validación y autosave real con entradas/hashes,16 muestras tras3 calentamientos.
  Estudio real test1-corregido (269199 bytes),100 fuentes (156009) y1000 (1533789).
- Comparación aislada con sólo autosave histórico de df762a2:3→1 serializaciones.
  Medianas locales4,4→3,5ms;2,4→2,0ms;24,8→19,5ms, respectivamente.
  Artefactos .runtime/editing-baseline-isolated.json / editing-after-isolated.json
  y perfiles CPU adjuntos. Sin otros gates activos durante esa comparación.
- Arrastre real25 movimientos con100 fuentes:1 commit/0,2ms antes y después,
  undo/redo/recarga correctos. React dev y viajes Playwright forman parte de la
  observación de interacción; no extrapolar a producción ni a memoria retenida.
- Fallo reproducido: mutar ID/nombre/geometría después de llamar a autosave
  permitía escribir contenido distinto del validado. Se conserva un único texto
  validado y su ID antes del primer await para las dos claves de la transacción.
-2 regresiones reales nuevas: instantánea bajo mutación durante apertura y
  rechazo de documento inválido conservando ambas copias. FAST dirigida PASS8/8
  E2E (29s), .runtime/qa/2026-12-03T21-03-39-340Z-9e5ccdce/report.json.
- Primera FAST STALE por cambios durante ejecución; además falló la nueva
  regresión y una comparación textual sensible al orden de propiedades.
  La comparación se corrigió para usar documentos validados equivalentes; una
  dirigida separada confirmó1/2 y el fallo real antes de corregir autosave.
  No reutilizar la corrida STALE. FULL final pendiente.
- Historial, clonado,600ms de espera y formatos intactos. Próximo: medir render
  compilado/memoria retenida antes de ampliar optimizaciones de interacción.
- Cierre real FULL PASS36 pasos/594s:37 infraestructura,1194 unitarias,
  235 E2E (227 ejecutadas+8 reutilizadas de FAST),16 estáticas,21 validadores,
  PHP37,12 enlaces reales y16 aperturas diferidas. Ambos builds correctos.
  Evidencia .runtime/qa/2026-12-03T21-06-36-034Z-e3a0eea6/report.json.
  Sin fallos del gate. Sin nuevas dependencias ni cambios de fixtures/PRD/logo.
  Servicios LAN conservados; cierre y push a main autorizados.


## Feedback · Logo visible en tema oscuro

- Header: invert(1) y screen sólo con data-theme=dark. Fondo del PNG integrado
  al header; original src/assets/icono.png conservado, sin nuevas imágenes.
- Comprobación visual real en1440/390px con claro/oscuro correcta. Capturas y
  estilos computados en .runtime/header-logo-*.png / header-logo-check.json.
- QA FAST/INTEGRATION pendientes de cierre. No se agregan pruebas que repliquen
  esta regla CSS; se ejecutan las regresiones existentes de experiencia/UI.
- Auto inicial claro/oscuro correcto. Una comprobación extra de cambio del tema
  del SO en caliente detectó que la interfaz no escucha ese evento (preexistente,
  fuera del ajuste de logo); se deja pendiente explícito. Evidencia acotada en
  .runtime/header-logo-auto-check.json. No se presenta como seguimiento dinámico.
- Cierre real: FAST PASS8 unitarias/68 E2E (148s); INTEGRATION PASS (41s)
  reutiliza esos pasos y aprueba build,8 estáticas y8 aperturas diferidas.
  Reporte .runtime/qa/2026-12-03T21-58-25-078Z-c00fae93/report.json.
  Hash del PNG original idéntico a HEAD; servicios LAN conservados.


## Feedback · Recuperar ajustes en el header

- Causa reproducida: experience-menu oculto hasta700px. En escritorio sólo
  mostraba el icono; ahora se identifica como Ajustes/Settings en ambos idiomas.
- Menú siempre disponible; en móvil ocupa la segunda fila junto a los contextos.
  Popover anclado al disparador, dentro del viewport. Modos en flujo para evitar
  solaparse con Ajustes; título oculto hasta900px para conservar otras acciones.
-2 regresiones nuevas reales:10 anchos320–1440px en español/inglés; apertura,
  3 selectores accesibles, tema/modo persistentes tras recarga, documento intacto,
  acciones del header dentro de pantalla y sin elementos tapados.
- FAST dirigida PASS8 E2E/44s. Reporte
  .runtime/qa/2026-12-03T22-30-18-167Z-8c639236/report.json. INTEGRATION en curso.
  Originales/PRD/logo intactos; servicios LAN conservados.
- Revisión visual detectó el rail derecho sobre el borde del desplegable móvil.
  INTEGRATION inicial CANCELLED a68s antes de modificar código; no se reutiliza
  su E2E parcial. Header elevado sólo con Ajustes abierto, sobre panel/rail y
  debajo de modales. Regresión ampliada con hit-test en centro y ambos bordes de
  los3 selectores. FAST final en curso; aprobación anterior no cubre esta revisión.
- FAST final PASS8 E2E/44s con hit-test en bordes/centro y preferencias tras
  recarga. Reporte .runtime/qa/2026-12-04T02-16-50-585Z-a64470a7/report.json.
  Verificación visual final móvil320px: selectores completos, sobre el rail.
  INTEGRATION final en curso.
- Cierre real INTEGRATION PASS (366s):51 unitarias,174 E2E,8 estáticas,
  PHP/build/enlaces compilados/aperturas diferidas aprobados. Evidencia
  .runtime/qa/2026-12-04T02-18-06-836Z-92580c56/report.json. Sin fallos del gate.
  Mantener aplicación4173 y monitor4174. Commit/push a main autorizados.

## 2026-12-28 · El ojo de la marea y Contracorriente

- Pareja original de carpas sobre red p1 de 100 × 64 mm, girada −23°. Cada
  silueta cubre 3200 mm². Las diez piezas editables incluyen máscaras, aletas,
  escamas, ojos y líneas interiores. El dibujo se repite sin bitmaps.
- La proyección exponencial transforma posición y tangentes de cada curva.
  Ocho brazos por catorce niveles dan 112 parejas. La roseta es finita.
  El test de costuras compara los cuatro puntos de cada cúbica entre vecinos
  interiores en ambas composiciones. Se verifican los JSON publicados.
- Catálogo bilingüe de 25 estudios. Generación de metadatos con exclusión
  de .runtime para evitar agotar observadores. Capturas con capture-gallery
  y SVG del exportador, abiertos en Chromium por LAN con HTTP 200.
- La revisión visual detectó un grupo p1 residual al pasar a simetría libre.
  Corregido y probada la recuperación de ambas obras tras recargar.
  FAST inicial cancelado durante cambios. Corregidas las traducciones y
  aprobados los cinco casos dirigidos de navegador más dos nuevos de recarga.
  Primera integración interrumpida, proceso Playwright residual detenido.
  INTEGRATION final PASS en 664 s, TypeScript, PHP, infraestructura 37,
  unitarias 1196, E2E 239, build, estáticas 8, compartir y carga diferida.
  Evidencia en .runtime/qa/2026-12-28T03-10-32-671Z-d7b8488c/report.json.
- Se conservan los estudios históricos. Queda abierta la valoración artística.


## 2026-12-28 · Sustitución de la galería pública

- 16 matrices de dibujo originales en `src/examples/prints/` y 19 paletas.
  Dos siluetas, cada una con cinco capas editables, producen 16 grabados y
  siete composiciones circulares. En las parejas mixtas coinciden los perfiles
  laterales. Se mantienen Contracorriente y El ojo de la marea.
- Las curvas del borde opuesto invierten orden y controles. En las rosetas
  se proyectan los nodos y sus tangentes, con una cantidad finita de niveles.
  La prueba de las 25 obras revisa archivos portátiles, área en plano y
  coincidencia interior de las cúbicas, sin exigir vecinos fuera del contorno
  finito. Se comparan controles directamente para evitar errores de redondeo.
- Correcciones tras la revisión a escala de impresión y el muestreo del borde
  de las tintas. Se ajustaron la cola y el surtidor de las ballenas, la punta
  de la pala, las alas, las viseras y los detalles de las lámparas.
- Las 23 fichas anteriores se conservan en learning.ts y learning-metadata.json.
  La navegación interna de aprendizaje usa `?collection=archive` sólo en loopback.
  Los ensayos históricos apuntan allí y conservan sus verificaciones. Los archivos
  existentes y los IDs siguen disponibles para reabrir proyectos.
- Tarjetas ampliadas, imágenes periódicas a sangre y remolinos completos, búsqueda
  localizada sin tildes. Verificado en LAN en ambos idiomas incluso con el
  parámetro del archivo, 25 miniaturas por idioma en orden, sin descargar el
  catálogo histórico. Capturas de revisión a 390, 812, 1366 y 1440 px.
  `node scripts/capture-gallery.mjs --sheet` genera la lámina desde el exportador
  SVG. Comprobados 25 títulos y 989 instancias visibles por HTTP en LAN.
- FAST PASS 466 s (2026-12-28T14-01-55-799Z-d66cb853), INTEGRATION PASS 56 s
  (2026-12-28T14-09-41-910Z-632484ee), FULL PASS 163 s. Evidencia final en
  `.runtime/qa/2026-12-28T14-10-54-444Z-efee543b/report.json`, 37 pruebas de
  infraestructura, 1219 unitarias, 242 E2E reutilizadas de 32 archivos,
  validadores independientes y 8 pruebas estáticas en raíz y 8 en subcarpeta.
  Cupo primario sin datos en el monitor. Pendiente de revisión artística en LAN.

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

## Paletas y Referencias · 28 de diciembre

Tres pares complementarios y trazos interiores reducidos en Encastres.
Diez copias en public/references/escher con créditos y enlace de derechos.
Originales en docs/escher, sin modificar. Imágenes verificadas en LAN en
español e inglés, escritorio y móvil. FAST, INTEGRATION y FULL PASS.
1223 unitarias, 245 E2E, 8 estáticas por instalación. Evidencia en
`.runtime/qa/2026-12-28T16-18-57-212Z-a43da6ad/report.json`.
Próximo incremento solicitado por Pablo, convertir cada dibujo de las diez
referencias en un estudio independiente, separando las páginas con varios.

## 14 estudios de Escher · 28 de diciembre

42 fichas públicas. Las 14 nuevas cargan por separado su archivo nativo
de docs/examples. Doce p1 y dos composiciones finitas. Lámina reproducible
con `node scripts/capture-gallery.mjs --escher --sheet`. Para las miniaturas
usar el mismo comando sin --sheet. Verificados los 14 guardados y la lámina
en LAN. FAST, INTEGRATION y FULL PASS. 1224 unitarias, 246 E2E y 8 estáticas
por instalación. Evidencia en `.runtime/qa/2026-12-28T19-02-55-797Z-8d2572b9/report.json`.
Pablo pidió mejorar el pez de Aves y peces y algunas aves de Bandada naranja.

## Aves y peces y Bandada naranja · 28 de diciembre

Dos versiones del pez con cola bifurcada, aleta y perfil nuevo. Reconstrucción
manual de las 24 aves de la celda de Bandada naranja y marfil. Regresión de
costuras cúbicas en ambas direcciones, áreas y cruces. Miniaturas y lámina
regeneradas y verificadas en LAN. FAST e INTEGRATION PASS. 1225 unitarias,
246 E2E y 8 estáticas en raíz. Evidencia en
`.runtime/qa/2026-12-28T19-19-25-239Z-8ec56106/report.json`.
Pendiente la valoración artística de Pablo. Los 14 estudios son adaptaciones.

## Autoguardado · 28 de diciembre

En QA de GitHub 52367455608, snap.spec.ts leyó un solo relleno mientras el
lienzo mostraba dos y el indicador decía Guardado local. Se reprodujo la
confirmación tardía con transacciones reales de IndexedDB. Cada edición
marca el guardado pendiente y descarta avisos de escrituras anteriores.
La nueva prueba falló antes del cambio. Después, 6/6 ejecuciones dirigidas
y FAST, INTEGRATION, FULL PASS. 1225 unitarias, 247 E2E y 8 estáticas por
instalación. Evidencia en `.runtime/qa/2026-12-28T20-10-26-889Z-f51222b8/report.json`.
La nueva ejecución remota queda pendiente de notificación de GitHub.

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
