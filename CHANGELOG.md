# 33/45 — Changelog

## 0.2 — Collection & Planning
- Crate: agrupación por identificador físico, alta de cortes con datos de edición precargados, campos de álbum, sello, año, etiquetas, Discogs y portada HTTPS; filtros por texto y género y ordenación.
- Importación CSV de colección Discogs y CSV propio, con deduplicación por disco/corte/título. Las ediciones sin cortes se guardan como pendientes y se excluyen del selector de pistas. No se consultan APIs externas.
- Select: concepto, solapamiento medio, duración estimada, curvas de BPM y energía, lista de preparación, compatibilidad Camelot básica, ajuste de pitch orientativo, duplicación y reordenación por arrastre o botones.
- Persistencia IndexedDB con migración desde la clave localStorage 3345-v1. Se conserva el formato de copia JSON v1 y la copia original localStorage; las modificaciones posteriores no se sincronizan con esa copia cuando IndexedDB está activo.
- Nueva versión de caché offline. Se mantienen los once módulos y la estética.
- Se impide editar el plan de una sesión finalizada o registrar una edición pendiente como pista.

## Validación
`node tests/core.cjs` y `node tests/upgrade.cjs`: superadas. Pruebas reales de navegador bloqueadas por política de navegación del entorno; instalación PWA, IndexedDB real, drag & drop físico, audio y actualización de service worker pendientes de comprobación en dispositivo.
