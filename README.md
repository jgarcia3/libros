# Atlas literario
Biblioteca estática en español, preparada para GitHub Pages y libros.javiergarias.es.
 
## Publicación
Descomprime el ZIP y sube **todo su contenido**, incluidos los directorios, a la raíz del repositorio. Activa Pages desde la rama principal y raíz del repositorio. Configura el dominio personalizado y el CNAME DNS del subdominio libros según las instrucciones de GitHub Pages. El archivo CNAME incluido propone el dominio, pero no configura DNS. Para previsualizar sin publicar, abre index.html o sirve la carpeta con un servidor local.
 
## Estructura
- index.html: biblioteca principal.
- assets/catalogo.js: catálogo único de sagas, libros, sinopsis, portadas y estado de cada guía.
- assets/covers/: portadas extraídas de los EPUB compartidos.
- cada saga tiene index.html y cada libro tiene su propio directorio/index.html.
- La guerra de la amapola (libro 1) contiene el Archivo de Nikan existente, con filtro de lectura por capítulos. El avance se guarda localmente en el navegador; no se sincroniza entre dispositivos.
- Los otros libros tienen fichas preparadas, no enciclopedias completadas. Las cubiertas no disponibles son provisionales.
 
## Actualizaciones
Añadir libros en assets/catalogo.js y crear el directorio correspondiente. Para publicar una guía, sustituir su index.html por el HTML de la enciclopedia, conservar enlaces de vuelta a la saga/biblioteca y establecer disponible: true en el catálogo. Añadir la portada a assets/covers/ y su nombre al campo cover. No se incluyen los archivos EPUB en esta web.
 
Antes de publicar en abierto, comprueba los derechos de uso de las portadas e ilustraciones.

## Versión 2
Los 12 EPUB publicados ya aportan sus portadas. Once libros tienen índices iniciales de referencias (personajes, lugares, facciones y conceptos) con menciones localizadas por capítulo. No son todavía enciclopedias narrativas detalladas; el Archivo de Nikan conserva su guía ampliada original. El volumen 7 de Carl sigue como ficha anunciada. El avance se guarda por libro y no se sincroniza entre dispositivos. No se publican los EPUB ni fragmentos de texto.

### Cómo actualizar sin rediseñar
1. Para ampliar un libro, sustituye solo sus archivos dentro de su carpeta (index.html y, si existe, referencias.js).
2. Si pasa de índice inicial a enciclopedia detallada, actualiza su estado en assets/catalogo.js (disponible: true). La biblioteca y las fichas de saga lo reflejan automáticamente.
3. Para incorporar un volumen adicional, añade su carpeta y, si procede, la portada en assets/covers. Edita el catálogo central.
4. Si prefieres no hacer actualizaciones parciales, descomprime el ZIP actualizado y sube su contenido completo conservando rutas.
