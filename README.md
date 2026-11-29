# Portafolio de construcción · AC Constructora

Sitio corporativo en español de AC Constructora (Acciones y Servicios para la Construcción S.A. de C.V.), enfocado en construcción, carreteras, pisos y pavimentos. Las líneas de trabajo describen capacidades y servicios, no obras ejecutadas. Las fotografías de Unsplash son referenciales y pueden sustituirse por material propio autorizado. Los datos de contacto y la documentación de proyectos aún deben incorporarse.

El proceso ilustra cuatro etapas: levantamiento y planificación, preparación del terreno, ejecución de carreteras y pavimentos, y supervisión y entrega. Es una guía general, no sustituye los estudios, permisos, especificaciones ni la intervención de los profesionales que requiera cada obra.

## Abrir el sitio

Abre [index.html](index.html) directamente en un navegador moderno; funciona con `file://` y no requiere instalación ni compilación. Para probar enlaces y funciones con mayor fidelidad al despliegue, también puedes servir la carpeta con un servidor local estático. Los diálogos necesitan un navegador con soporte para `<dialog>` y JavaScript activado.

Las imágenes remotas, Google Fonts y los vídeos incrustados requieren conexión. Sin conexión se usan las fuentes de respaldo y los recursos remotos pueden no mostrarse. Las líneas de trabajo y sus filtros requieren JavaScript; sin él se muestran el contenido principal y los enlaces de navegación.

## Estado de los scripts

[js/projects.js](js/projects.js) contiene los datos y [js/modal.js](js/modal.js) genera tarjetas, filtros, diálogos y galería. [js/tema.js](js/tema.js), [js/personaje.js](js/personaje.js), [js/animaciones.js](js/animaciones.js) y [js/main.js](js/main.js) controlan el tema, la ilustración, el movimiento y las demás interacciones. Si alguno de estos archivos no carga, el HTML proporciona alternativas para menú, tema, año y barra de progreso; el personaje no se muestra y los contadores permanecen estáticos si faltan sus controladores. El contacto se realiza mediante enlaces directos a llamada y WhatsApp.

Las clases `reveal` son visibles por defecto. El HTML añade la clase `js` al elemento `<html>` solo cuando se carga el controlador de animaciones, que añade `is-visible` a cada elemento observado y respeta `prefers-reduced-motion`. Así se evita ocultar contenido si no se carga el controlador.

## Personalización

1. **Identidad y textos:** actualiza el nombre, ubicación, biografía, servicios, proceso y llamadas a la acción en [index.html](index.html). Sustituye también la descripción, etiquetas Open Graph y la imagen `og:image`. Al publicar, añade `og:url` y, si lo deseas, un enlace canónico con la URL pública real. El año se actualiza automáticamente cuando funciona el controlador principal o su alternativa.
2. **Líneas de trabajo:** edita el arreglo `window.PROJECTS` en [js/projects.js](js/projects.js). Cada objeto necesita `id` único, `titulo`, `categoria`, `ubicacion`, `rol`, `descripcion`, `portada`, `imagenes` y `videos`; `anio` y `superficie` son opcionales. Las categorías compatibles con los filtros actuales son `carreteras`, `estructuras-metalicas`, `acabados`, `mantenimiento` y `supervision`. Cambia o añade botones `data-filter` en el HTML si necesitas otras categorías.
3. **Imágenes:** reemplaza `portada` y cada elemento de `imagenes` con rutas relativas como `imagenes/obra/avance.jpg` o URL HTTPS accesibles. Cada imagen de galería tiene `src`, `alt` descriptivo y `tipo` como `foto`, `render` o `plano`. Cambia también las imágenes del hero, sobre mí y Open Graph en el HTML; actualiza sus textos alternativos y dimensiones. Las rutas locales son relativas a la ubicación del HTML, no a la del archivo de datos. Optimiza los archivos y comprueba su licencia.
4. **Vídeos:** añade objetos en el arreglo `videos` de cada proyecto. Se admiten YouTube y Vimeo en formato embed HTTPS y MP4 con ruta relativa; no se reproducen automáticamente. Por ejemplo:

   ```js
   videos: [
    { tipo: 'youtube', src: 'https://www.youtube.com/embed/VIDEO_ID', titulo: 'Recorrido de la obra' },
     { tipo: 'vimeo', src: 'https://player.vimeo.com/video/123456789', titulo: 'Presentación del proyecto' },
     { tipo: 'mp4', src: 'videos/recorrido.mp4', titulo: 'Recorrido del proyecto' }
   ]
   ```

   Sustituye los identificadores y el archivo por vídeos reales. El controlador descarta URL no permitidas y elimina parámetros y fragmentos de los embeds.
5. **Personaje:** `#character-mount` es el contenedor decorativo. Sustituye el SVG de [js/personaje.js](js/personaje.js) por uno propio conservando, si deseas las mismas animaciones, `#architect-character`, `.character-arm`, `.character-body` y `.character-eyes`. El contenedor está oculto a tecnologías de asistencia porque es decorativo. Respeta las preferencias de movimiento reducido.
6. **Colores y tipografía:** personaliza los tokens de [css/variables.css](css/variables.css), incluidos los de `[data-theme='dark']`. El HTML sobrescribe `--font-display` y `--font-body` para usar Cormorant Garamond y DM Sans con fuentes locales de respaldo; cambia esa regla y el enlace de Google Fonts si deseas otras fuentes. Comprueba el contraste en ambos temas.
7. **Contacto:** la sección muestra el número de contacto con enlaces directos a llamada y WhatsApp. Actualiza ambos enlaces en [index.html](index.html) si cambia el número.
8. **Tema:** el botón alterna el atributo `data-theme` entre `light` y `dark`. La alternativa recuerda la elección en `localStorage` cuando está disponible y, si no hay elección, usa la preferencia del sistema. Con `file://`, la persistencia puede variar según el navegador; si se añade `js/tema.js`, debe gestionar su propia persistencia.
9. **Contacto:** incorpora únicamente datos autorizados y verifica que los enlaces `tel:` y `wa.me` coincidan con el número visible.

Antes de publicar, revisa la exactitud y autorización de todos los datos, imágenes, vídeos y enlaces, y comprueba el sitio en dispositivos móviles, con teclado, sin conexión y con movimiento reducido.