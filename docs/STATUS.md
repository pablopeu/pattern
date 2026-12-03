# Estado actual de Patterns

Actualizado: 3 de diciembre de2026. v3.0, v3.1 y v4.0 tienen sus documentos de
aceptación; la galería reúne23 estudios. La prioridad vigente de Pablo es el
saneamiento incremental posterior a la auditoría del sistema.

## Incremento de saneamiento

La base9f42890 carga ocho diálogos bajo demanda y muestra la galería sin construir
proyectos; redujo11% el JS inicial. Este incremento separa archivos, cámara y
reconciliación con interfaces tipadas y conserva su comportamiento.

- Archivos: controlador propio y vistas que reciben estado/acciones de archivos,
  sin Studio ni geometrías. Continúan las protecciones de sustitución/guardado.
- Cámara: estado, tamaño y reset propios, con actualización antes del paint.
  Captura, matrices inversas y gestos permanecen en Canvas.
- Cambios de documento: invariantes puras fuera de React; useStudio mantiene
  preferencias, reloj, historial y autosave con el orden anterior.

App pasa de1407 a1145 líneas, Canvas de2425 a2370 y useStudio de884 a828.
Es una mejora de organización; no se atribuye a ella una reducción de CPU/memoria.

## Verificación de este incremento

FAST dirigida PASS4 unitarias/13 E2E (97s), incluidos fallo real de IndexedDB y
estabilidad del panel en cuadros pintados. FULL PASS36 pasos/557s:37 infraestructura,1194 unitarias,233 E2E y16 estáticas. Los4 casos
nuevos del reconciliador verifican uniones, Fill manual/derivado, estilos uniformes
y mixtos, referencia de visualización y el documento anterior intacto.

Geometrías, fixtures, metadatos y logo se conservan. La comprobación completa corresponde al gate de este cierre.

Evidencia: .runtime/qa/2026-12-03T20-22-43-868Z-e1f8566a/report.json.
También21 validadores independientes, PHP37,12 enlaces reales y16 primeras
aperturas compiladas. Ambos builds correctos.

## Siguiente trabajo

Perfilar gestos, historial y autosave antes de optimizar. El resto de extracciones
se decide por límites de responsabilidad y evidencia. Siguen pendientes Fill
linkeado en ciertos ejemplos, galería restante y telemetría de cupo no disponible.
El saneamiento global no se declara completo.

## Operación y aceptación

Aplicación: `http://<IP_LOCAL>:4173`. Monitor: `http://<IP_LOCAL>:4174`.
Ambos servicios LAN se conservan. Push a main autorizado; los fallos de Actions/FTP
llegan a Pablo por email y no se inspeccionan después del push.

[Continuidad](CONTINUITY.md) · [Progreso](PROGRESS.md) · [QA](QA.md) ·
[Compartición](SHARE.md) · [Formato](PROJECT_FORMAT.md) ·
[Aceptación v3.0](ACCEPTANCE_V30.md) · [v3.1](ACCEPTANCE_V31.md) ·
[v4.0](ACCEPTANCE_V40.md) · [Galería](ACCEPTANCE_GALLERY.md).
