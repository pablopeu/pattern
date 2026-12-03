# Estado actual de Patterns

Actualizado: 3 de diciembre de2026. v3.0, v3.1 y v4.0 tienen sus documentos de
aceptación; la galería reúne23 estudios. La prioridad vigente de Pablo es el
saneamiento incremental posterior a la auditoría del sistema.

## Incremento de saneamiento

El cierre anterior99b96f2 corrigió enlaces compartidos/CSP y límites concurrentes,
incorporó PHP real al gate y sustituyó Paper completo por Paper core. Su FULL pasó
1185 unitarias,230 E2E,37 comprobaciones PHP y12 aperturas reales de enlaces.

Ahora ocho diálogos se cargan bajo demanda, con espera cancelable y salida ante
fallos que permite guardar. La galería muestra23 descriptores generados y sus
miniaturas reales sin construir proyectos; se crea sólo el elegido. La API
síncrona y los constructores históricos siguen disponibles. Metadatos públicos,
geometrías, fixtures, atribuciones y logo se conservan.

## Verificación de este incremento

FULL PASS:36 pasos en170s,37 infraestructura,1190 unitarias,233 E2E y16 estáticas.
También21 validadores independientes,37 comprobaciones PHP,12 aperturas reales de
enlaces y16 primeras aperturas de funciones en ambos builds. E2E reúne32 archivos
completos con entradas/inventario idénticos:194 casos íntegros de la primera FULL y
39 de la FAST posterior a corregir esperas. La corrida cancelada no se reutiliza.

Las regresiones ahora esperan el ID realmente persistido y distinguen cancelar
apertura de cancelar cálculo; conservan todas sus comparaciones. La caché acepta
una corrida fresca sin pruebas heredadas y sigue rechazando cadenas heredadas
sin hashes o alteradas;2 pruebas nuevas lo verifican con archivos reales.

JS inicial1285719→1144710 bytes (11,0% menos); gzip local405498→359436 bytes.
Se contabilizan entrada y preloads del HTML. Muestra local final de primeras
aperturas90–138ms, sin emulación de red/CPU. No describe la compresión o latencia
del hosting; los módulos y workers diferidos se descargan al usarlos.

Evidencia: .runtime/qa/2026-12-03T19-51-32-315Z-15e6cda8/report.json;
mediciones en sus static-root-artifacts/loading.json y static-sub-artifacts/
loading.json, incluidas en los hashes del gate.

## Siguiente trabajo

Separar responsabilidades de App/Canvas/estado y perfilar historial/autosave.
Siguen explícitos el recálculo de Fill linkeado en ciertos ejemplos, la galería
restante y la telemetría de cupo no disponible. El saneamiento global continúa;
los PRD locales futuros permanecen intactos.

## Operación y aceptación

Aplicación: `http://<IP_LOCAL>:4173`. Monitor: `http://<IP_LOCAL>:4174`.
Ambos servicios LAN se conservan. Push a main autorizado; los fallos de Actions/FTP
llegan a Pablo por email y no se inspeccionan después del push.

[Continuidad](CONTINUITY.md) · [Progreso](PROGRESS.md) · [QA](QA.md) ·
[Compartición](SHARE.md) · [Formato](PROJECT_FORMAT.md) ·
[Aceptación v3.0](ACCEPTANCE_V30.md) · [v3.1](ACCEPTANCE_V31.md) ·
[v4.0](ACCEPTANCE_V40.md) · [Galería](ACCEPTANCE_GALLERY.md).
