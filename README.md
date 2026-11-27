# Portafolio de construcción · Alejandro Moreno

Plantilla editorial en español para un arquitecto de ejemplo, enfocada en construcción, carreteras, pisos y pavimentos. **Alejandro Moreno es una identidad ficticia; los proyectos, las cifras, los testimonios y los datos de contacto son ejemplos y no acreditan experiencia ni credenciales reales**. Las fotografías de Unsplash son marcadores: sustitúyelas por contenido propio con los permisos correspondientes antes de publicar.

El proceso ilustra cuatro etapas: levantamiento y planificación, preparación del terreno, ejecución de carreteras y pavimentos, y supervisión y entrega. Es una guía general, no sustituye los estudios, permisos, especificaciones ni la intervención de los profesionales que requiera cada obra.

## Abrir el sitio

Abre [index.html](index.html) directamente en un navegador moderno; funciona con `file://` y no requiere instalación ni compilación. Para probar enlaces y funciones con mayor fidelidad al despliegue, también puedes servir la carpeta con un servidor local estático. Los diálogos necesitan un navegador con soporte para `<dialog>` y JavaScript activado.

Las imágenes remotas, Google Fonts, el mapa y los vídeos incrustados requieren conexión. Sin conexión se usan las fuentes de respaldo y los recursos remotos pueden no mostrarse. Los proyectos y sus filtros requieren JavaScript; sin él se muestran el contenido principal y los enlaces de navegación.

## Estado de los scripts

[js/projects.js](js/projects.js) contiene los datos y [js/modal.js](js/modal.js) genera tarjetas, filtros, diálogos y galería. [js/tema.js](js/tema.js), [js/personaje.js](js/personaje.js), [js/animaciones.js](js/animaciones.js) y [js/main.js](js/main.js) controlan el tema, la ilustración, el movimiento y las demás interacciones. Si alguno de estos archivos no carga, el HTML proporciona alternativas para menú, tema, testimonios, año y barra de progreso; el personaje no se muestra y los contadores permanecen estáticos si faltan sus controladores. El formulario depende exclusivamente de [js/main.js](js/main.js) y el contacto aún no está configurado.

Las clases `reveal` son visibles por defecto. El HTML añade la clase `js` al elemento `<html>` solo cuando se carga el controlador de animaciones, que añade `is-visible` a cada elemento observado y respeta `prefers-reduced-motion`. Así se evita ocultar contenido si no se carga el controlador.

## Personalización

1. **Identidad y textos:** cambia el nombre, ubicación, biografía, servicios, proceso, llamadas a la acción y cifras en [index.html](index.html). Los testimonios aparecen tanto en [js/main.js](js/main.js) como en la alternativa del HTML; actualiza ambos con contenido autorizado. Sustituye también el título, descripción, etiquetas Open Graph y la imagen `og:image`. Al publicar, añade `og:url` y, si lo deseas, un enlace canónico con la URL pública real. El año se actualiza automáticamente cuando funciona el controlador principal o su alternativa.
2. **Proyectos:** edita el arreglo `window.PROJECTS` en [js/projects.js](js/projects.js). Cada objeto necesita `id` único, `titulo`, `categoria`, `anio`, `ubicacion`, `superficie`, `rol`, `descripcion`, `portada`, `imagenes` y `videos`. Las categorías compatibles con los filtros actuales son `carreteras`, `pavimentos`, `obra-civil` y `supervision`. Cambia o añade botones `data-filter` en el HTML si necesitas otras categorías.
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
7. **Formulario:** [js/main.js](js/main.js) es el único controlador: valida los campos y, mientras `CONTACT_EMAIL` esté vacío, informa que la dirección no está configurada y no envía nada. Para habilitarlo, establece una dirección real en `CONTACT_EMAIL`, actualiza la explicación visible y el enlace de contacto en [index.html](index.html). No hay servidor ni envío automático: se prepara un `mailto:` y se necesita una aplicación de correo para revisarlo y enviarlo. Sin JavaScript el formulario no funciona.
8. **Tema:** el botón alterna el atributo `data-theme` entre `light` y `dark`. La alternativa recuerda la elección en `localStorage` cuando está disponible y, si no hay elección, usa la preferencia del sistema. Con `file://`, la persistencia puede variar según el navegador; si se añade `js/tema.js`, debe gestionar su propia persistencia.
9. **Mapa y redes:** cambia el `src` y el `title` del iframe por un mapa apropiado; el actual muestra Ciudad de México, no una dirección profesional. Actualiza los enlaces de Instagram y Behance y el número de `wa.me` con el código de país y el número real, sin espacios ni signos. El correo, número y perfiles actuales son marcadores, no contactos verificados.

Antes de publicar, revisa la exactitud y autorización de todos los datos, imágenes, vídeos, testimonios y enlaces; sustituye las leyendas de ejemplo y comprueba el sitio en dispositivos móviles, con teclado, sin conexión y con movimiento reducido.