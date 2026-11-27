(function () {
  'use strict';

  function iniciarPortafolio() {
    var projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
    var grid = document.getElementById('project-grid');
    var filters = document.getElementById('project-filters');
    var count = document.getElementById('project-count');
    var projectDialog = document.getElementById('project-dialog');
    var projectContent = document.getElementById('project-dialog-content');
    var lightbox = document.getElementById('lightbox-dialog');
    var lightboxImage = document.getElementById('lightbox-image');
    var lightboxCaption = document.getElementById('lightbox-caption');
    var prevButton = lightbox && lightbox.querySelector('[data-lightbox-prev]');
    var nextButton = lightbox && lightbox.querySelector('[data-lightbox-next]');
    var projectOpener = null;
    var lightboxOpener = null;
    var gallery = [];
    var galleryIndex = 0;
    var activeFilter = 'todos';
    var cardHovered = false;
    var cardFocused = false;
    var hoverActive = false;

    function element(tag, className, text) {
      var node = document.createElement(tag);
      if (className) node.className = className;
      if (text !== undefined && text !== null) node.textContent = String(text);
      return node;
    }

    function label(value) {
      var text = String(value || '');
      if (text === 'estructuras-metalicas') return 'Estructuras metálicas';
      if (text === 'supervision') return 'Supervisión';
      return text.charAt(0).toUpperCase() + text.slice(1);
    }

    function updateHover() {
      var active = cardHovered || cardFocused;
      if (active === hoverActive) return;
      hoverActive = active;
      window.dispatchEvent(new CustomEvent('projecthover', { detail: { active: active } }));
    }

    function resetHover() {
      cardHovered = false;
      cardFocused = false;
      updateHover();
    }

    function restoreFocus(node) {
      if (node && node.isConnected && typeof node.focus === 'function') node.focus();
    }

    function image(src, alt, lazy) {
      var img = document.createElement('img');
      img.src = src;
      img.alt = alt || '';
      img.loading = lazy ? 'lazy' : 'eager';
      img.decoding = 'async';
      return img;
    }

    function createCard(project) {
      var card = element('button', 'project-card');
      card.type = 'button';
      card.setAttribute('aria-label', 'Ver línea de trabajo: ' + (project.titulo || 'Sin título'));
      var visual = element('div', 'project-image');
      if (project.portada) {
        visual.appendChild(image(project.portada, '', true));
      } else {
        var previewVideo = (Array.isArray(project.videos) ? project.videos : []).find(function (video) {
          return validVideoSource(video);
        });
        if (previewVideo) {
          var preview = element('video', 'project-video-preview');
          preview.src = validVideoSource(previewVideo);
          preview.muted = true;
          preview.playsInline = true;
          preview.preload = 'metadata';
          preview.setAttribute('aria-hidden', 'true');
          preview.tabIndex = -1;
          visual.appendChild(preview);
        }
      }
      var info = element('div', 'project-info');
      info.appendChild(element('span', 'project-category', label(project.categoria)));
      info.appendChild(element('h3', 'project-title', project.titulo || 'Sin título'));
      info.appendChild(element('p', 'project-meta', [project.ubicacion, project.anio].filter(Boolean).join(' · ')));
      var arrow = element('span', 'project-arrow', '↗');
      arrow.setAttribute('aria-hidden', 'true');
      info.appendChild(arrow);
      card.appendChild(visual);
      card.appendChild(info);
      card.addEventListener('mouseenter', function () { cardHovered = true; updateHover(); });
      card.addEventListener('mouseleave', function () { cardHovered = false; updateHover(); });
      card.addEventListener('focus', function () { cardFocused = true; updateHover(); });
      card.addEventListener('blur', function () { cardFocused = false; updateHover(); });
      card.addEventListener('click', function () { openProject(project, card); });
      return card;
    }

    function renderProjects() {
      var visible = projects.filter(function (project) {
        return activeFilter === 'todos' || activeFilter === 'all' || project.categoria === activeFilter;
      });
      resetHover();
      if (grid) {
        grid.replaceChildren();
        visible.forEach(function (project) { grid.appendChild(createCard(project)); });
        if (!visible.length) grid.appendChild(element('p', '', 'No hay líneas de trabajo en esta categoría.'));
      }
      if (count) {
        count.setAttribute('aria-live', 'polite');
        count.setAttribute('aria-atomic', 'true');
        count.textContent = visible.length + (visible.length === 1 ? ' línea de trabajo' : ' líneas de trabajo');
      }
      if (filters) {
        filters.querySelectorAll('button[data-filter]').forEach(function (button) {
          var filter = button.dataset.filter;
          var isAll = (filter === 'all' || filter === 'todos') && (activeFilter === 'all' || activeFilter === 'todos');
          button.setAttribute('aria-pressed', String(isAll || filter === activeFilter));
        });
      }
    }

    function addMeta(container, name, value) {
      if (!value) return;
      var item = element('div');
      item.appendChild(element('strong', '', name + ': '));
      item.appendChild(document.createTextNode(String(value)));
      container.appendChild(item);
    }

    function addLocation(container, project) {
      if (!project.ubicacion) return;
      var item = element('div');
      item.appendChild(element('strong', '', 'Ubicación: '));
      if (project.ubicacionUrl) {
        var link = element('a', '', project.ubicacion);
        link.href = project.ubicacionUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent += ' ↗';
        item.appendChild(link);
      } else {
        item.appendChild(document.createTextNode(String(project.ubicacion)));
      }
      container.appendChild(item);
    }

    // Solo se permiten embeds HTTPS de los proveedores indicados y MP4 relativos.
    // Se descartan consultas y fragmentos de los embeds para impedir autoplay.
    function validVideoSource(video) {
      if (!video || typeof video.src !== 'string') return null;
      var src = video.src.trim();
      if (video.tipo === 'mp4') {
        if (!src || /^[a-z][a-z0-9+.-]*:/i.test(src) || /^[\\/]/.test(src) || /[\\\u0000-\u001f]/.test(src)) return null;
        if (!/^[^?#]+\.mp4(?:\?[^#]*)?(?:#.*)?$/i.test(src)) return null;
        return src;
      }
      try {
        var url = new URL(src);
        if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
        var youtube = video.tipo === 'youtube' &&
          /^(www\.)?(youtube\.com|youtube-nocookie\.com)$/.test(url.hostname) &&
          /^\/embed\/[a-zA-Z0-9_-]+\/?$/.test(url.pathname);
        var vimeo = video.tipo === 'vimeo' && url.hostname === 'player.vimeo.com' &&
          /^\/video\/\d+\/?$/.test(url.pathname);
        return youtube || vimeo ? url.origin + url.pathname : null;
      } catch (error) {
        return null;
      }
    }

    function addVideos(container, videos) {
      var section = element('section', 'video-wrap');
      section.appendChild(element('h3', '', 'Vídeos'));
      var added = 0;
      (Array.isArray(videos) ? videos : []).forEach(function (video) {
        var src = validVideoSource(video);
        if (!src) return;
        var title = video.titulo || 'Vídeo del proyecto';
        if (video.tipo === 'mp4') {
          var player = element('video');
          player.controls = true;
          player.preload = 'none';
          player.src = src;
          player.setAttribute('aria-label', title);
          section.appendChild(player);
        } else {
          var frame = element('iframe');
          frame.src = src;
          frame.title = title;
          frame.loading = 'lazy';
          frame.allowFullscreen = true;
          frame.referrerPolicy = 'strict-origin-when-cross-origin';
          section.appendChild(frame);
        }
        added += 1;
      });
      if (!added) section.appendChild(element('p', '', 'No hay vídeos disponibles para este proyecto.'));
      container.appendChild(section);
    }

    function openProject(project, opener) {
      if (!projectDialog || !projectContent || typeof projectDialog.showModal !== 'function' || projectDialog.open) return;
      projectOpener = opener;
      resetHover();
      gallery = (Array.isArray(project.imagenes) ? project.imagenes : []).filter(function (item) {
        return item && typeof item.src === 'string' && item.src.trim();
      });
      projectContent.replaceChildren();

      if (project.portada) {
        var hero = element('div', 'modal-hero');
        hero.appendChild(image(project.portada, 'Imagen referencial de ' + (project.titulo || 'la línea de trabajo'), false));
        projectContent.appendChild(hero);
      }

      var content = element('div', 'modal-content');
      content.appendChild(element('p', 'project-category', label(project.categoria)));
      var title = element('h2', '', project.titulo || 'Sin título');
      title.id = 'project-modal-title';
      projectDialog.setAttribute('aria-labelledby', title.id);
      content.appendChild(title);
      content.appendChild(element('p', '', project.descripcion || ''));

      var meta = element('div', 'modal-meta');
      addMeta(meta, 'Año', project.anio);
      addLocation(meta, project);
      addMeta(meta, 'Superficie', project.superficie);
      addMeta(meta, 'Rol', project.rol);
      addMeta(meta, 'Cliente', project.cliente);
      addMeta(meta, 'Resistencia', project.resistencia);
      content.appendChild(meta);

      if (gallery.length) {
        var gallerySection = element('section');
        gallerySection.appendChild(element('h3', '', 'Imágenes de referencia'));
        var galleryGrid = element('div', 'modal-gallery');
        gallery.forEach(function (item, index) {
          var button = element('button', 'gallery-button');
          button.type = 'button';
          button.setAttribute('aria-label', 'Ampliar ' + (item.alt || 'imagen ' + (index + 1)));
          button.appendChild(image(item.src, item.alt || '', true));
          if (item.tipo) button.appendChild(element('span', '', label(item.tipo)));
          button.addEventListener('click', function () { openLightbox(index, button); });
          galleryGrid.appendChild(button);
        });
        gallerySection.appendChild(galleryGrid);
        content.appendChild(gallerySection);
      }
      addVideos(content, project.videos);
      projectContent.appendChild(content);
      projectDialog.showModal();
    }

    function updateLightbox() {
      var item = gallery[galleryIndex];
      if (!item || !lightboxImage) return;
      lightboxImage.src = item.src;
      lightboxImage.alt = item.alt || 'Imagen del proyecto';
      if (lightboxCaption) {
        lightboxCaption.textContent = [item.tipo ? label(item.tipo) : '', item.alt || 'Imagen del proyecto', (galleryIndex + 1) + ' / ' + gallery.length].filter(Boolean).join(' · ');
        lightboxCaption.setAttribute('aria-live', 'polite');
      }
      if (prevButton) prevButton.disabled = gallery.length < 2;
      if (nextButton) nextButton.disabled = gallery.length < 2;
    }

    function openLightbox(index, opener) {
      if (!lightbox || !lightboxImage || typeof lightbox.showModal !== 'function' || lightbox.open || !gallery[index]) return;
      lightboxOpener = opener;
      galleryIndex = index;
      updateLightbox();
      lightbox.showModal();
    }

    function moveGallery(step) {
      if (!lightbox || !lightbox.open || gallery.length < 2) return;
      galleryIndex = (galleryIndex + step + gallery.length) % gallery.length;
      updateLightbox();
    }

    function closeOnBackdrop(dialog, event) {
      if (event.target !== dialog) return;
      var rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }

    if (filters) filters.addEventListener('click', function (event) {
      var button = event.target.closest('button[data-filter]');
      if (!button || !filters.contains(button)) return;
      activeFilter = button.dataset.filter;
      renderProjects();
    });

    if (projectDialog) {
      projectDialog.addEventListener('click', function (event) {
        if (event.target.closest('[data-close-project]')) projectDialog.close();
        else closeOnBackdrop(projectDialog, event);
      });
      projectDialog.addEventListener('close', function () {
        if (lightbox && lightbox.open) lightbox.close();
        // Eliminar reproductores detiene cualquier vídeo al cerrar el proyecto.
        if (projectContent) projectContent.replaceChildren();
        gallery = [];
        if (!projectDialog.open) restoreFocus(projectOpener);
      });
    }

    if (lightbox) {
      lightbox.addEventListener('click', function (event) {
        if (event.target.closest('[data-close-lightbox]')) lightbox.close();
        else if (event.target.closest('[data-lightbox-prev]')) moveGallery(-1);
        else if (event.target.closest('[data-lightbox-next]')) moveGallery(1);
        else closeOnBackdrop(lightbox, event);
      });
      lightbox.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          moveGallery(event.key === 'ArrowLeft' ? -1 : 1);
        }
      });
      lightbox.addEventListener('close', function () {
        if (!lightbox.open && projectDialog && projectDialog.open) restoreFocus(lightboxOpener);
      });
    }

    renderProjects();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciarPortafolio, { once: true });
  else iniciarPortafolio();
}());