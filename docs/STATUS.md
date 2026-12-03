# Estado actual de Patterns

Actualizado: 3 de diciembre de2026. v3.0, v3.1 y v4.0 tienen sus documentos de
aceptación; la galería reúne23 estudios. La prioridad vigente de Pablo es el
saneamiento incremental posterior a la auditoría del sistema.

## Incremento de saneamiento

- Enlaces compartidos: manifest generado por Vite, base única del sitio, ID en
  atributo HTML y CSP sin scripts inline/eval. Funcionan las rutas normales,
  con barra final y por query en raíz y subcarpetas.
- Paper core conserva la geometría sin el compilador PaperScript: el bundle
  correspondiente pasa de241115 a211728 bytes sin comprimir.
- Publicación y retiro coordinan límites, idempotencia y contadores con un
  lock de mutación breve. Compresión y miniaturas quedan fuera del lock.
- QA selecciona las regresiones específicas de compartir, animación, esfera
  e idioma/experiencia. PHP real y apertura del frontend compilado son pasos
  obligatorios del gate correspondiente; las huellas incluyen PHP/extensiones.
- Continuidad abreviada y documentación de formato/operación puesta al día.

## Verificación de este incremento

Dirigidas correctas:37 comprobaciones PHP con varios workers,9 aperturas
compiladas en Chromium (tres formas de URL en tres ubicaciones),3 pruebas del
selector de QA. FAST PASS:35 infraestructura,859 unitarias y216 E2E (431s). FULL PASS:35 infraestructura,1185 unitarias,230 E2E,16 estáticas;34 pasos en179s.
PHP37/37 y apertura compilada12/12 (9 relativas+3 base fija), validadores21/21.
De230 E2E,216 reutilizan evidencia íntegra de la FAST y14 se ejecutaron al cerrar.
Reporte: .runtime/qa/2026-12-03T19-04-19-147Z-a62920cb/report.json.
La validación vigente corresponde al gate de este cierre.

La primera prueba compilada detectó el compilador PaperScript incompatible con
CSP; se sustituyó por Paper core. Una FAST se canceló para aplicar esa corrección:
no se consideró PASS ni se reutilizó su E2E incompleta. Las pruebas comparan la
fuente íntegra del estudio de corte; los fixtures históricos se conservan intactos.

## Siguiente trabajo

1. Separar metadatos del catálogo y construir sólo el estudio elegido; cargar
   diálogos opcionales bajo demanda y medir carga inicial/primera apertura.
2. Extraer responsabilidades de App/Canvas/estado; perfilar historial/autosave
   antes de sustituir sus estrategias.
3. Mantener explícitos el recálculo de Fill linkeado en ciertos ejemplos, la
   galería restante y la telemetría de cupo no disponible del monitor.

No se declara completo el saneamiento ni se implementan PRD locales nuevos.

## Operación y aceptación

Aplicación: `http://<IP_LOCAL>:4173`. Monitor: `http://<IP_LOCAL>:4174`.
Ambos servicios LAN se conservan. Push a main autorizado; los fallos de Actions/FTP
llegan a Pablo por email y no se inspeccionan después del push.

[Continuidad](CONTINUITY.md) · [Progreso](PROGRESS.md) · [QA](QA.md) ·
[Compartición](SHARE.md) · [Formato](PROJECT_FORMAT.md) ·
[Aceptación v3.0](ACCEPTANCE_V30.md) · [v3.1](ACCEPTANCE_V31.md) ·
[v4.0](ACCEPTANCE_V40.md) · [Galería](ACCEPTANCE_GALLERY.md).
