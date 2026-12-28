# Documento maestro — 33/45
## Visión
Un instrumento digital complementario al vinilo físico: preparar, seleccionar, mezclar, recordar. Marca única 33/45; módulos sin prefijo. Interfaz en español, nombres de navegación en inglés. Negro #151515, grafito #222222, blanco cálido #eeeae1, ámbar #e6a650; tipografía del sistema; diseño adaptable.
## Arquitectura inicial
HTML/CSS/JavaScript nativo, sin CDN ni dependencias. GitHub Pages sirve recursos estáticos. Manifest y service worker para PWA. LocalStorage JSON versionado para metadatos pequeños; MediaRecorder y Web Audio para captura y visualización. Exportación manual como archivo. Sin backend, autenticación ni APIs de pago. Evolucionar a IndexedDB cuando aumente la colección. GitHub no guarda información privada de usuarios.
## Módulos y alcance
| Módulo | v0.1 | Evolución |
|---|---|---|
| Home | métricas y sesión activa | accesos personalizables |
| Crate | alta, edición, borrado protegido, búsqueda, identificador físico, corte, BPM, tonalidad, energía, género, RPM, duración, ubicación, notas | catálogo por edición, portadas, CSV/Discogs, etiquetas, limpieza, duplicados, préstamos |
| Select | maleta ordenable, duración bruta, aviso de mismo disco consecutivo | curva de energía, alternativas, checklist, plantillas, solapamientos, generador |
| Live | cronómetro, restante, pista actual, sugerencia por orden y registro manual | decks A/B, alertas, bloqueo pantalla, atajos, improvisación avanzada, pitch efectivo |
| Tools | pitch, semitonos, Tap BPM, fraseo 4/4, Camelot textual, RPM | detector BPM, metrónomo, rueda gráfica, calibración |
| Studio | grabación y señal osciloscópica, descarga | selección entrada, clipping, marcas, waveform, análisis y revisión |
| Dig | aleatorio y puntuación básica por BPM, energía, género y tonalidad | pesos ajustables, compatibilidad armónica real, discos olvidados y puentes |
| Archive | sesiones, tracklist temporal, exportación TXT | diario, memoria de mezclas, valoración, recuperación |
| Insights | sesiones finalizadas, pistas usadas, ranking | curvas, géneros, frecuencia, sellos, calendario |
| Lab | diario de ejercicios y valoración | retos, entrenamiento auditivo, práctica guiada |
| Setup | notas de equipo, importación/exportación JSON | inventario, mantenimiento, calibración y preferencias |
## Modelo de datos
`version:1`; `tracks[]` (id, record, artist, title, cut, bpm, key, energy, genre, minutes, rpm, shelf, notes); `sessions[]` (id, name, target, plan IDs, log [{id,at}], started, ended, duration); `active` id o null; `practice[]`, `setup` texto, `mixes[]` reservado. Fechas epoch milisegundos; marcas y duración en segundos; objetivo y duración de cortes en minutos. BPM desconocido = 0. En futuras versiones separar edición física y pista mediante claves externas; capturar snapshot histórico al registrar cada pista.
## Algoritmos
Pitch = (BPM objetivo / BPM original − 1) ×100. Variación tonal = 12 log2(ratio). Frase de n compases 4/4 = n×4×60/BPM. RPM 33⅓→45 = factor 1,35. Tap BPM = media del intervalo de hasta 16 pulsaciones; pausa >2,5 s reinicia. Camelot: misma clave, número contiguo circular y relativo A/B. Dig usa heurística 100 menos penalizaciones por diferencia de pitch (5 puntos por %; 25 si desconocido), energía (5 por unidad), género (10), clave (10); excluye mismo disco. No equivale a probabilidad ni considera todavía tonalidad efectiva, fraseo ni preferencias aprendidas.
## Roadmap
1. v0.1: base funcional entregada. 2. v0.2: modelo edición/pista, CSV, IndexedDB y planificación visual. 3. v0.3: cabina y accesibilidad, pruebas móviles. 4. v0.4: motor de mezclas y memoria. 5. v0.5: grabación robusta y análisis local. 6. v1.0: estabilidad, documentación, integraciones opcionales, pruebas de regresión. Las integraciones quedan condicionadas a sus permisos y límites; nunca deben ser obligatorias.
## QA
Superado: sintaxis JS y SW, cálculo pitch, BPM inválido, formato de tiempo, escape HTML, validación básica de copias, generación de las 11 vistas con y sin datos y hash malformado. Corregidos por revisión: sesión finalizada mostraba botón de finalizar; hash malformado podía lanzar excepción; sugerencia Live omitía repeticiones; conteo usaba objeto con prototipo.
Pendiente en navegador real: CRUD, persistencia tras recarga, búsqueda, ordenación, sesión completa, exportaciones/importación, offline después de primera carga, instalación móvil, dimensiones y accesibilidad, micrófono real y grabaciones largas, denegación de permisos, almacenamiento lleno, importaciones corruptas, actualizaciones SW. La ejecución Chromium local quedó bloqueada por política administrativa. No se afirma que estas pruebas estén superadas.
## Riesgos
LocalStorage tiene cuota limitada; copias manuales imprescindibles. Grabación en memoria, no indicada todavía para sesiones largas; compatibilidad y formatos varían según navegador. No se identifica música automáticamente. No hay sincronización. No hay publicación de GitHub efectuada desde este entorno. No se verificó disponibilidad de marca. El alcance es prototipo inicial, no producto final.
