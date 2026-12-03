# Estado actual de Patterns

Actualizado:3 de diciembre de2026. La prioridad vigente es el saneamiento
incremental posterior a la auditoría; la galería reúne23 estudios. Los documentos
de aceptación históricos se conservan y no sustituyen los gates de cada cambio.

## Incremento de saneamiento

Sobre df762a2 se midieron historial, clonado y autoguardado en Chromium aislado.
El historial agrupa el arrastre real en1 commit y conserva undo/redo/recarga.
Se mantiene su estrategia de100 estados; no se afirma una mejora de memoria.

El autoguardado ahora serializa una vez y valida esa instantánea antes de abrir
IndexedDB. Tanto last como la copia de biblioteca reciben ese mismo texto y su
ID validado. El cambio corrige la escritura de contenido mutado después de
validar y reduce3→1 serializaciones, conservando JSON7, validación y transacción.

Comparación local aislada: mediana4,4→3,5ms en test1-corregido,2,4→2,0ms en100
fuentes y24,8→19,5ms en1000. Son observaciones de desarrollo; no son tiempos
garantizados de producción. El perfil CPU incluye React dev y Playwright.

## Verificación

FAST dirigida PASS8/8 E2E de protección y persistencia, incluidas2 regresiones
nuevas con IndexedDB real. FULL PASS36 pasos/594s:37 infraestructura,1194
unitarias,235 E2E (227 ejecutadas+8 reutilizadas),16 estáticas,21 validadores,
PHP37,12 enlaces y16 aperturas diferidas. Ambos builds correctos. Evidencia privada en
.runtime/qa/2026-12-03T21-06-36-034Z-e3a0eea6/report.json y perfiles
.runtime/editing-baseline-isolated.json / editing-after-isolated.json.
Geometrías, fixtures, formatos, atribuciones y logo se conservan.

## Siguiente trabajo

Medir render compilado y memoria retenida antes de rediseñar snapshots o seguir
optimizando interacción. Siguen pendientes Fill linkeado en ciertos ejemplos,
galería restante y telemetría de cupo. El saneamiento global sigue abierto.

## Operación y aceptación

Aplicación: `http://<IP_LOCAL>:4173`. Monitor: `http://<IP_LOCAL>:4174`.
Ambos servicios LAN se conservan. Push a main autorizado; no inspeccionar
Actions/FTP después. Primaria/secundaria del monitor null: no inferir cupo.

[Continuidad](CONTINUITY.md) · [Progreso](PROGRESS.md) · [QA](QA.md) ·
[Compartición](SHARE.md) · [Formato](PROJECT_FORMAT.md) ·
[Aceptación v3.0](ACCEPTANCE_V30.md) · [v3.1](ACCEPTANCE_V31.md) ·
[v4.0](ACCEPTANCE_V40.md) · [Galería](ACCEPTANCE_GALLERY.md).
