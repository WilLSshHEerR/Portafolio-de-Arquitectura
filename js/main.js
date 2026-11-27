(function () {
  'use strict';

  // Sustituir por la dirección real antes de publicar.
  const CONTACT_EMAIL = '';

  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    function setMenu(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      toggle.classList.toggle('is-open', open);
      nav.classList.toggle('is-open', open);
    }
    toggle.setAttribute('aria-controls', nav.id);
    setMenu(false);
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  // Testimonios ficticios de muestra; sustituir por testimonios autorizados.
  const testimonials = [
    { quote: 'Ejemplo ficticio: la planificación por etapas permitió coordinar los trabajos de la carretera y los accesos temporales.', author: 'Mariana R. · Testimonio ficticio', role: 'Coordinación vial · ejemplo' },
    { quote: 'Ejemplo ficticio: el seguimiento de la preparación, el colado y las juntas ayudó a organizar la ejecución del piso.', author: 'Daniel C. · Testimonio ficticio', role: 'Responsable de pavimentos · ejemplo' },
    { quote: 'Ejemplo ficticio: las visitas y la bitácora facilitaron el seguimiento de avances y observaciones de obra.', author: 'Andrea P. · Testimonio ficticio', role: 'Supervisión de obra · ejemplo' }
  ];
  const quote = document.getElementById('testimonial-quote');
  const author = document.getElementById('testimonial-author');
  const role = document.getElementById('testimonial-role');
  const prev = document.getElementById('testimonial-prev');
  const next = document.getElementById('testimonial-next');
  let testimonialIndex = 0;
  function showTestimonial() {
    const item = testimonials[testimonialIndex];
    if (quote) quote.textContent = item.quote;
    if (author) author.textContent = item.author;
    if (role) role.textContent = item.role;
  }
  function moveTestimonial(direction) {
    testimonialIndex = (testimonialIndex + direction + testimonials.length) % testimonials.length;
    showTestimonial();
  }
  if (quote) quote.setAttribute('aria-live', 'polite');
  if (prev) prev.addEventListener('click', function () { moveTestimonial(-1); });
  if (next) next.addEventListener('click', function () { moveTestimonial(1); });
  showTestimonial();

  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form) {
    const submitButton = form.querySelector('button[type="submit"]');
      if (submitButton && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONTACT_EMAIL)) submitButton.disabled = false;
    if (status) {
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
    }
    form.noValidate = true;
    window.addEventListener('submit', function (event) {
      if (event.target !== form) return;
      event.preventDefault();
      const name = form.elements.namedItem('name');
      const email = form.elements.namedItem('email');
      const message = form.elements.namedItem('message');
      function report(text, field) {
        if (status) status.textContent = text;
        if (field && typeof field.focus === 'function') field.focus();
      }
      if (!name || !email || !message) {
        report('El formulario no está completo.');
        return;
      }
      if (!name.value.trim()) return report('Escribe tu nombre.', name);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) return report('Escribe un correo electrónico válido.', email);
      if (!message.value.trim()) return report('Escribe tu mensaje.', message);
      if (!CONTACT_EMAIL || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONTACT_EMAIL)) {
        report('La dirección de contacto aún no está configurada.');
        return;
      }
      const subject = 'Contacto desde el portafolio';
      const body = 'Nombre: ' + name.value.trim() + '\nCorreo: ' + email.value.trim() + '\n\n' + message.value.trim();
      const url = 'mailto:' + encodeURIComponent(CONTACT_EMAIL) + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      report('Se intentará abrir tu aplicación de correo. Revisa y envía el mensaje desde allí.');
      window.location.href = url;
    }, true);
  }

  const year = document.getElementById('current-year');
  if (year) year.textContent = String(new Date().getFullYear());
}());