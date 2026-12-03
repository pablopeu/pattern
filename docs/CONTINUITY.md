# Continuidad de Pattern Studio

## Prioridad vigente

Pablo autorizó el 3 de diciembre iniciar el saneamiento propuesto en la auditoría.
Primero cerrar las correcciones de compartición/concurrencia/QA; después reducir
carga inicial y coordinación de componentes. Conservar funciones, geometría
canónica, regresiones, atribuciones y logo. No declarar terminado el saneamiento.

## Incremento actual

- Página PHP compartida: base del sitio única, ID en atributo HTML y manifest
  generado por el build de Vite. Sin script inline bloqueado por CSP.
- Paper core reemplaza Paper completo: conserva la API geométrica y elimina el
  compilador PaperScript que fallaba bajo CSP. Bundle 241115→211728 bytes.
- Publicar y retirar usan un lock de mutación compartido para que límites,
  idempotencia y contadores se coordinen con las escrituras.
- QA reconoce compartir, esfera, animación e idioma/experiencia; ejecuta PHP real
  y abre páginas compartidas compiladas. Huellas incluyen PHP/extensiones/entorno.
- Dirigidas: 37 comprobaciones PHP, 9 aperturas compiladas y 3 pruebas de selección
  QA correctas. FAST PASS:35 infraestructura,859 unitarias y216 E2E (431s). FULL PASS:35 infraestructura,1185 unitarias,230 E2E,16 estáticas;34 pasos en179s.

## Pendientes

- Después: catálogo con metadatos separados y diálogos bajo demanda; medir tamaño
  inicial y primera apertura. Luego extraer responsabilidades de App/Canvas/estado.
- Revisar el recálculo de la silueta Fill linkeada al abrir ciertos ejemplos: el
  fixture abstracto conserva 60 en su Fill frente a tesela de48; no confundir esa
  derivación con corrupción del transporte. La prueba de transporte usa el estudio
  de corte y compara su fuente íntegra, sin regenerar fixtures.
- Galería restante y telemetría del monitor siguen pendientes. No tocar PRD locales.

## Operación y evidencia

Servicios LAN 4173/4174 conservados; no duplicarlos. Última consulta del monitor:
primary/secondary null, observación del22/11; no inferir cupo desde datos viejos.
Push a main autorizado. No inspeccionar Actions/FTP después del push.
Evidencia FULL: .runtime/qa/2026-12-03T19-04-19-147Z-a62920cb/report.json.
PHP37/37, apertura compilada12/12 (9 relativas+3 base fija), validadores21/21.
De230 E2E,216 se reutilizaron desde la FAST íntegra y14 se ejecutaron al cerrar.
Diagnósticos lean-* y estado Git del cierre en .runtime/work-close.json, privados.

[Historial de continuidad](history/CONTINUITY_through_2026-11-24.md) ·
[Progreso](PROGRESS.md) · [Estado público](STATUS.md).
El archivo histórico conserva los avances anteriores; sus instrucciones de fase
son históricas y no reemplazan esta prioridad vigente.
