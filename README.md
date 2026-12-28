# 33/45 — Digital tools. Analog soul.
Asistente personal para DJ de vinilo. Versión inicial 0.1.0, sin dependencias externas, sin servidor ni registro.

## Publicar en GitHub Pages
1. Crea un repositorio público llamado `33-45` en GitHub.
2. Descomprime el ZIP y sube **el contenido** de la carpeta a la raíz del repositorio (index.html debe estar en la raíz).
3. En Settings > Pages, selecciona Deploy from a branch, rama main, carpeta / (root), y guarda.
4. Abre la URL que GitHub Pages muestra cuando se publica. No se requiere compilación.
5. En un navegador compatible, usa Instalar aplicación o Añadir a pantalla de inicio. Tras la primera carga online, el service worker está diseñado para permitir acceso offline.

## Uso local
`python -m http.server 8000` desde la carpeta y abre `http://localhost:8000`. Abrir index.html directamente no habilita todas las capacidades PWA.

## Primer uso
En Setup puedes cargar tres pistas ficticias. En Crate añade tus cortes reales, usando el mismo identificador para cortes de un mismo disco físico. En Select crea una sesión, ordena pistas, abre Live, inicia el cronómetro y registra cada pista. Finaliza y consulta Archive. Guarda una copia JSON en Setup.

## Datos
LocalStorage conserva datos de texto en el navegador; no se sincronizan entre dispositivos. No almacena audio: Studio descarga la grabación. Exporta copias antes de limpiar datos del navegador. La importación sustituye los datos y solicita confirmación. No publiques tus copias ni grabaciones en el repositorio.

## Pruebas
`node --check app.js && node --check sw.js && node tests/core.cjs`
Pruebas de lógica y generación de vistas superadas. Prueba de navegación Chromium bloqueada por políticas del entorno (ERR_BLOCKED_BY_ADMINISTRATOR); también se restringe captura de audio. No se ha certificado funcionamiento real en navegador, grabación, PWA ni iOS. Se incluyen en el documento maestro pruebas pendientes.

Consulta PROYECTO.md para arquitectura, alcance y roadmap. Licencia MIT.

## Actualización a v0.2

1. En la app v0.1, abre Setup y exporta una copia JSON. Guárdala fuera de GitHub.
2. Descomprime el ZIP v0.2. En el repositorio existente, usa Code → Add file → Upload files. Sube el contenido de `3345` a la raíz, sustituyendo los archivos anteriores. Commit a `main`. No crees otro repositorio ni cambies la URL.
3. Comprueba Actions y abre la misma URL de Pages cuando se haya publicado. Recarga y verifica que el pie indica v0.2. Si todavía aparece v0.1, cierra y vuelve a abrir la app con conexión. No borres datos del sitio para forzar una actualización.
4. Comprueba que Crate, Archive y Setup conservan tus datos. Si faltan, importa la copia JSON desde Setup (reemplaza los datos actuales).
5. Exporta una nueva copia JSON. El almacenamiento local original no recibe las modificaciones guardadas en IndexedDB; no vuelvas a v0.1 sin exportar antes.

### Discogs y portadas
Exporta el CSV de tu colección desde Discogs e impórtalo en Crate. El CSV normalmente contiene ediciones, no cortes individuales; cada edición se registra como Pendiente. Abre el grupo de discos y usa Añadir corte, o edita el registro pendiente cuando conozcas la pista. Los BPM, tonalidades, portadas y duraciones no se inventan; los completa el usuario. Las portadas por URL HTTPS requieren conexión y dependen del servidor remoto. El CSV propio permite mover metadatos de pistas, pero la copia completa recomendada es JSON.

### Pruebas de esta versión
Desde la carpeta del proyecto, con Node.js: `node tests/core.cjs` y `node tests/upgrade.cjs`. La validación interactiva de navegador sigue pendiente por bloqueo de navegación del entorno. Comprueba la migración, importación CSV, reordenación, persistencia tras cerrar y abrir, y modo offline en tu dispositivo.
