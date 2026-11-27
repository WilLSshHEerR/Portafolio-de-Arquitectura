(function () {
  'use strict';

  const mount = document.getElementById('character-mount');
  if (!mount) return;

  // Se puede sustituir toda esta ilustración conservando el id y las clases de los grupos.
  const illustration = `
    <svg id="architect-character" class="character-svg" viewBox="0 0 280 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="architect-character-title">
      <title id="architect-character-title">Ilustración de un arquitecto de obra con casco, chaleco de seguridad, planos y regla</title>
      <ellipse cx="140" cy="320" rx="103" ry="13" fill="#d5c9b9" opacity=".55"/>
      <g class="character-body">
        <path d="M94 248 L88 305 Q87 316 98 316 H118 L132 255 M151 255 L161 316 H183 Q194 316 190 305 L181 248" fill="#364b4b" stroke="#253837" stroke-width="4" stroke-linejoin="round"/>
        <path d="M86 305 H119 L117 318 H81 Q79 312 86 305 M160 306 H191 Q200 312 199 318 H162 Z" fill="#263735"/>
        <path d="M93 164 Q108 151 126 151 H157 Q178 154 188 175 L180 254 Q140 265 96 254 Z" fill="#465b66" stroke="#2b3d46" stroke-width="4" stroke-linejoin="round"/>
        <path d="M105 157 L125 153 L140 181 L156 153 L176 158 L181 254 Q140 265 98 254 Z" fill="#f28b29" stroke="#a84e19" stroke-width="3" stroke-linejoin="round"/>
        <path d="M112 158 L125 177 L125 253 M168 158 L155 177 L155 253 M100 222 Q140 232 180 222" fill="none" stroke="#f9eb98" stroke-width="8"/>
        <path d="M140 181 V257 M107 192 H121 V204 H107 Z M159 192 H173 V204 H159 Z" fill="none" stroke="#a84e19" stroke-width="2"/>
        <path d="M117 132 V158 Q140 176 163 158 V132" fill="#eab18f" stroke="#764d3b" stroke-width="3"/>
        <path d="M99 81 Q102 43 139 42 Q180 43 181 82 L176 119 Q171 147 140 151 Q108 148 103 119 Z" fill="#f2c5a5" stroke="#764d3b" stroke-width="3"/>
        <path d="M100 88 Q95 61 113 48 Q140 27 166 48 Q184 61 181 88 L171 82 Q166 70 160 66 Q144 80 114 76 L108 91 Z" fill="#493b35"/>
        <g class="character-eyes" fill="#493b35"><ellipse cx="124" cy="101" rx="3.5" ry="5"/><ellipse cx="156" cy="101" rx="3.5" ry="5"/></g>
        <path d="M105 119 Q110 142 140 146 Q170 142 175 119 Q167 134 158 136 Q140 143 122 136 Q113 134 105 119 Z" fill="#493b35" opacity=".8"/>
        <path d="M130 121 Q140 130 151 121" fill="none" stroke="#9b5b4b" stroke-width="3" stroke-linecap="round"/>
        <circle cx="115" cy="113" r="6" fill="#df8f82" opacity=".45"/><circle cx="165" cy="113" r="6" fill="#df8f82" opacity=".45"/>
        <path d="M98 69 Q98 27 139 25 Q181 27 182 69 Z" fill="#edc463" stroke="#a77b32" stroke-width="4"/>
        <path d="M127 28 V57 M151 28 V57" stroke="#c4943e" stroke-width="4" stroke-linecap="round"/>
        <path d="M91 67 Q139 75 188 67 Q193 68 191 76 Q139 85 89 76 Q87 70 91 67 Z" fill="#e4b450" stroke="#a77b32" stroke-width="3"/>
        <path d="M184 180 Q198 188 201 213 L207 235" fill="none" stroke="#465b66" stroke-width="17" stroke-linecap="round"/>
        <circle cx="207" cy="235" r="10" fill="#f2c5a5" stroke="#764d3b" stroke-width="2"/>
        <g transform="rotate(12 206 205)"><rect x="197" y="160" width="17" height="104" rx="2" fill="#e9c88d" stroke="#9c7445" stroke-width="2"/><path d="M198 171 h8 m-8 9 h5 m-5 9 h8 m-8 9 h5 m-5 9 h8 m-8 9 h5 m-5 9 h8 m-8 9 h5 m-5 9 h8" stroke="#9c7445" stroke-width="2"/></g>
        <g class="character-arm">
          <path d="M96 177 Q78 185 70 212 L58 224" fill="none" stroke="#465b66" stroke-width="19" stroke-linecap="round"/>
          <circle cx="57" cy="224" r="11" fill="#f2c5a5" stroke="#764d3b" stroke-width="2"/>
        </g>
        <g transform="rotate(-10 73 238)">
          <rect x="28" y="214" width="88" height="55" rx="5" fill="#fffaf0" stroke="#b8aa96" stroke-width="3"/>
          <path d="M38 229 H104 M38 238 H75 V258 H38 Z M81 238 H104 V258 H81 Z M54 238 V258 M81 248 H104" fill="none" stroke="#89a6a4" stroke-width="2"/>
        </g>
      </g>
    </svg>`;
  const styles = document.createElement('style');
  styles.textContent = `
    #character-mount { pointer-events: none; }
    #architect-character { display: block; width: 100%; max-width: 280px; height: auto; overflow: visible; pointer-events: none; }
    #architect-character .character-body, #architect-character .character-eyes, #architect-character .character-arm { transform-box: fill-box; transform-origin: center; }
    #architect-character .character-arm { transform-origin: 80% 15%; }
    @media (prefers-reduced-motion: no-preference) {
      #architect-character .character-body { animation: architect-breathe 4s ease-in-out infinite; }
      #architect-character .character-eyes { animation: architect-blink 5s infinite; }
      #architect-character .character-arm { animation: architect-idle 3s ease-in-out infinite; }
      #architect-character.is-waving .character-arm { animation: architect-wave .45s ease-in-out infinite alternate; }
      #architect-character.is-pointing .character-arm { animation: none; transform: rotate(20deg); }
      #architect-character.is-excited .character-body { animation: architect-excited .5s ease-in-out infinite alternate; }
      @keyframes architect-breathe { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
      @keyframes architect-blink { 0%, 44%, 48%, 100% { transform: scaleY(1); } 46% { transform: scaleY(.1); } }
      @keyframes architect-idle { 0%, 100% { transform: rotate(-2deg); } 50% { transform: rotate(3deg); } }
      @keyframes architect-wave { from { transform: rotate(-20deg); } to { transform: rotate(25deg); } }
      @keyframes architect-excited { from { transform: translateY(0); } to { transform: translateY(-5px); } }
      @media (max-width: 600px) { #architect-character .character-arm { animation: none; } #architect-character.is-waving .character-arm { animation: architect-wave .6s ease-in-out 2 alternate; } #architect-character.is-excited .character-body { animation: architect-breathe 4s ease-in-out infinite; } }
    }
  `;
  document.head.appendChild(styles);
  mount.innerHTML = illustration;
  const character = document.getElementById('architect-character');
  const reduced = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let waveTimer;
  let pointTimer;
  let projectActive = false;
  function canMove() { return !reduced || !reduced.matches; }
  function temporary(className, duration) {
    if (!canMove()) return;
    character.classList.remove(className);
    // Reiniciar el saludo o gesto si se vuelve a activar.
    void character.getBoundingClientRect();
    character.classList.add(className);
    if (className === 'is-waving') {
      clearTimeout(waveTimer);
      waveTimer = setTimeout(function () { character.classList.remove(className); }, duration);
    } else {
      clearTimeout(pointTimer);
      pointTimer = setTimeout(function () { character.classList.remove(className); }, duration);
    }
  }
  window.addEventListener('projecthover', function (event) {
    projectActive = !!(event.detail && event.detail.active);
    character.classList.toggle('is-excited', projectActive && canMove());
  });
  if (reduced) {
    const onMotionChange = function () {
      if (!canMove()) {
        clearTimeout(waveTimer);
        clearTimeout(pointTimer);
        character.classList.remove('is-waving', 'is-pointing', 'is-excited');
      } else {
        character.classList.toggle('is-excited', projectActive);
      }
    };
    if (reduced.addEventListener) reduced.addEventListener('change', onMotionChange);
    else if (reduced.addListener) reduced.addListener(onMotionChange);
  }
  const hero = mount.closest('.hero, #hero') || (document.getElementById('hero-image') && document.getElementById('hero-image').closest('section'));
  if ('IntersectionObserver' in window) {
    try {
      const sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          if (entry.target === hero) temporary('is-waving', 1800);
          else temporary('is-pointing', 1400);
        });
      }, { threshold: 0.35 });
      document.querySelectorAll('main section, section').forEach(function (section) { sectionObserver.observe(section); });
      if (hero && hero.tagName !== 'SECTION') sectionObserver.observe(hero);
      if (!hero) temporary('is-waving', 1800);
    } catch (error) { temporary('is-waving', 1800); }
  } else {
    temporary('is-waving', 1800);
  }
}());