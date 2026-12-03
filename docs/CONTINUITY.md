# Continuidad de Pattern Studio

## Prioridad vigente

Saneamiento incremental autorizado por Pablo. Base publicada9f42890: diálogos y
catálogo bajo demanda,11% menos de JS inicial, caché QA corregida. Este incremento
separa responsabilidades de archivos, cámara y reconciliación. Conservar motor,
fuente canónica, regresiones, atribuciones y logo; el saneamiento global continúa.

## Incremento verificado

- useProjectFiles coordina archivos mediante16 campos/acciones del estudio;
  ProjectFileDialogs recibe sólo estado/acciones de archivos. App conserva
  navegación, comandos y decisión de sugerir compartir tras guardar.
- useCanvasViewport posee cámara/medición/reset y conserva flushSync antes del
  paint. Canvas conserva captura, inversas, zoom/fit y gestos.
- reconcileProjectChange aplica invariantes al borrador sin React, reloj,
  almacenamiento o historial. useStudio conserva orden de cambios y commits.
- Coordinadores: App1407→1145 líneas, Canvas2425→2370, useStudio884→828.
  Es separación de responsabilidades; no una promesa de menor CPU o memoria.
- FAST dirigida PASS4 unitarias/13 E2E (97s), incluyendo IndexedDB real, sustitución
  protegida y estabilidad entre cuadros pintados. FULL PASS36 pasos/557s:37 infraestructura,1194 unitarias,233 E2E y16 estáticas.

## Siguiente

- Perfilar gestos, historial y autosave antes de optimizarlos. Evaluar las siguientes
  extracciones de Canvas/estado según esos perfiles, sin trasladar Studio completo.
- Siguen pendientes Fill linkeado en ciertos ejemplos, galería restante y
  telemetría del monitor. No tocar PRD locales ni regenerar fixtures para pasar.

## Operación y evidencia

LAN4173/4174 conservados. Monitor con primaria/secundaria null y observación vieja;
no inferir cupo. Push a main autorizado; no inspeccionar Actions/FTP después.
Reporte .runtime/qa/2026-12-03T20-22-43-868Z-e1f8566a/report.json.
De233 E2E,220 se ejecutaron al cerrar y13 reutilizan la FAST dirigida. También
21 validadores, PHP37,12 enlaces reales y16 aperturas compiladas correctas.
Métricas de estructura y estado Git en .runtime/lean-boundaries-metrics.json y
.runtime/work-close.json. Datos de ejecución privados.

[Historial](history/CONTINUITY_through_2026-11-24.md) · [Progreso](PROGRESS.md) ·
[Estado](STATUS.md). URLs públicas con <IP_LOCAL>.
