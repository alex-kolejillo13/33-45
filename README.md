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
