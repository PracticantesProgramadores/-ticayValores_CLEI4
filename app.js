const screens = ["cover", "map", "station-1", "station-2", "station-3", "station-4", "station-5", "station-6", "station-7", "final"];

const stationData = [
  {
    id: 1,
    title: "Cuerpo, espíritu y dignidad",
    badge: "Guardianes de la Dignidad",
    progress: 14,
    icon: "◎",
    content: `
      <p><strong>1. El ser humano: cuerpo, espíritu y dignidad</strong></p>
      <p>Realiza una representación gráfica de la figura humana e identifica en ella las dimensiones corporal, intelectual, social y espiritual. Frente a cada parte del cuerpo escribe acciones concretas que contribuyan al desarrollo integral de la persona.</p>
      <p>Finalmente responde:</p>
      <p>a) ¿Por qué el ser humano no puede reducirse únicamente a su aspecto físico?</p>
      <p>b) ¿Cómo se relacionan la espiritualidad y la dignidad humana?</p>
    `,
    instruction: "Haz clic en la figura humana para explorar sus dimensiones. Después desarrolla las respuestas en tu cuaderno o documento digital."
  },
  {
    id: 2,
    title: "Espiritualidad cotidiana",
    badge: "Explorador Interior",
    progress: 28,
    icon: "☯",
    content: `
      <p><strong>2. La espiritualidad en la vida cotidiana</strong></p>
      <p>Responde con tus propias palabras:</p>
      <p>a) ¿Qué es la espiritualidad?</p>
      <p>b) ¿Te consideras una persona espiritual? Justifica tu respuesta.</p>
      <p>c) ¿Qué acciones realizas para fortalecer tu crecimiento interior y tu proyecto de vida?</p>
    `,
    instruction: "Haz clic en el símbolo de espiritualidad para explorar el reto y registra tus respuestas."
  },
  {
    id: 3,
    title: "Estereotipos sociales",
    badge: "Observador Crítico",
    progress: 42,
    icon: "◉",
    content: `
      <p><strong>3. Estereotipos sociales y dignidad humana</strong></p>
      <p>Busca cinco imágenes o situaciones de la sociedad actual donde se evidencie que algunas personas dan mayor importancia a la apariencia física que al crecimiento personal o espiritual.</p>
      <p>Para cada imagen o situación:</p>
      <p>a) Describe lo que observas.</p>
      <p>b) Explica qué estereotipo social representa.</p>
      <p>c) Analiza cómo puede afectar la dignidad humana y la autoestima de las personas.</p>
      <p>d) Propón una acción que favorezca el respeto por la diversidad y el valor integral del ser humano.</p>
    `,
    instruction: "Haz clic sobre cada imagen para reconocer algunos ejemplos de estereotipos sociales."
  },
  {
    id: 4,
    title: "Dilema moral",
    badge: "Constructor Ético",
    progress: 56,
    icon: "⚖",
    content: `
      <p><strong>4. Dilema moral: entre la lealtad y la responsabilidad</strong></p>
      <p>Responde:</p>
      <p>a) ¿Cuál es el dilema moral que se presenta?</p>
      <p>b) ¿Qué valores entran en conflicto?</p>
      <p>c) ¿Qué decisión tomarías y por qué?</p>
      <p>d) ¿Qué consecuencias positivas y negativas tendría tu decisión?</p>
      <p>e) ¿Cómo intervienen la libertad y la responsabilidad en esta situación?</p>
    `,
    instruction: "Haz clic en el personaje para leer el caso completo y luego desarrolla tu análisis."
  },
  {
    id: 5,
    title: "Libertad y responsabilidad",
    badge: "Arquitecto de Decisiones",
    progress: 70,
    icon: "🧭",
    content: `
      <p><strong>5. Libertad, ley moral y responsabilidad</strong></p>
      <p>Elabora un mapa conceptual, infografía o cuadro comparativo donde expliques la relación entre los siguientes conceptos:</p>
      <p>a) Libertad.</p>
      <p>b) Ley moral.</p>
      <p>c) Responsabilidad.</p>
      <p>d) Derechos.</p>
      <p>e) Deberes.</p>
    `,
    instruction: "Haz clic sobre cada concepto para comprender los elementos que debes relacionar en tu producción gráfica."
  },
  {
    id: 6,
    title: "Reflexión argumentativa",
    badge: "Voz de la Ciudadanía",
    progress: 84,
    icon: "✎",
    content: `
      <p><strong>6. Finaliza con un texto argumentativo respondiendo la siguiente pregunta:</strong></p>
      <p>¿Por qué una sociedad necesita que las personas ejerzan su libertad de manera responsable?</p>
    `,
    instruction: "Haz clic en el pergamino para leer el reto final de reflexión argumentativa."
  },
  {
    id: 7,
    title: "Entrega final",
    badge: "Misión Cumplida",
    progress: 100,
    icon: "★",
    content: `
      <p><strong>7. Entrega del trabajo</strong></p>
      <p>Una vez finalizadas todas las actividades, organiza tu trabajo de manera clara y ordenada.</p>
      <p>Puedes entregarlo en formato PDF, Word, PowerPoint o una presentación digital.</p>
      <p>Verifica que el archivo incluya:</p>
      <p>• Portada con nombre completo, grado y fecha.</p>
      <p>• Desarrollo completo de cada punto.</p>
      <p>• Imágenes solicitadas.</p>
      <p>• Argumentaciones claras y bien sustentadas.</p>
      <p>• Buena ortografía y redacción.</p>
      <p>Antes de enviar tu trabajo, revisa que todas las respuestas reflejen tu análisis personal y la comprensión de los temas estudiados.</p>
    `,
    instruction: "Haz clic en cada elemento de la lista para verificar que cumples con todos los requisitos antes de entregar tu trabajo."
  }
];

const conceptNodes = [
  ["Libertad.", "🕊", "Piensa cómo cada decisión abre caminos y exige elegir con conciencia."],
  ["Ley moral.", "⚓", "Reconoce los principios que orientan tus acciones hacia el bien y el respeto."],
  ["Responsabilidad.", "🧭", "Relaciona tus elecciones con las consecuencias que pueden tener para ti y para los demás."],
  ["Derechos.", "🔑", "Identifica las condiciones que protegen la dignidad y permiten vivir con justicia."],
  ["Deberes.", "📜", "Conecta tus compromisos personales con el cuidado de la convivencia y el bien común."]
];

const state = {
  current: "cover",
  completed: new Set(JSON.parse(localStorage.getItem("rutaDesarrolloHumanoCompleted") || "[]")),
  checkedItems: new Set()
};

const host = document.getElementById("screenHost");
const progressFill = document.getElementById("progressFill");
const progressLabel = document.getElementById("progressLabel");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const mapBtn = document.getElementById("mapBtn");
const homeBtn = document.getElementById("homeBtn");
const resetBtn = document.getElementById("resetBtn");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalContent = document.getElementById("modalContent");

function saveProgress() {
  localStorage.setItem("rutaDesarrolloHumanoCompleted", JSON.stringify([...state.completed]));
}

function resetProgress() {
  state.completed.clear();
  state.checkedItems.clear();
  saveProgress();
  navigate("cover");
  openModal("Ruta reiniciada", "<p>El progreso volvió a 0% y las estaciones quedaron listas para iniciar nuevamente.</p>");
}

function getCurrentStation() {
  const match = state.current.match(/station-(\d)/);
  if (!match) return null;
  return stationData.find((station) => station.id === Number(match[1]));
}

function getProgress() {
  if (state.current === "cover" || state.current === "map") {
    return Math.round((state.completed.size / stationData.length) * 100);
  }

  const station = getCurrentStation();
  if (station) {
    return Math.max(station.progress, Math.round((state.completed.size / stationData.length) * 100));
  }

  return 100;
}

function isUnlocked(id) {
  return id === 1 || state.completed.has(id - 1) || state.completed.has(id);
}

function navigate(screen) {
  if (screen.startsWith("station-")) {
    const id = Number(screen.replace("station-", ""));
    if (!isUnlocked(id)) {
      openModal("Estación bloqueada", "<p>Completa la estación anterior para avanzar en la ruta.</p>");
      return;
    }
  }

  state.current = screen;
  render();
}

function render() {
  if (state.current === "cover") renderCover();
  if (state.current === "map") renderMap();
  if (state.current.startsWith("station-")) renderStation(getCurrentStation());
  if (state.current === "final") renderFinal();
  updateChrome();
  window.scrollTo({ top: 0, behavior: "smooth" });
  host.focus({ preventScroll: true });
}

function updateChrome() {
  const progress = getProgress();
  progressFill.style.width = `${progress}%`;
  progressLabel.textContent = `${progress}%`;

  const index = screens.indexOf(state.current);
  prevBtn.disabled = index <= 0;
  nextBtn.disabled = index >= screens.length - 1;
  mapBtn.disabled = state.current === "cover" || state.current === "map";
}

function renderCover() {
  host.innerHTML = `
    <section class="screen hero-screen treasure-hero" aria-labelledby="coverTitle">
      <div class="hero-copy">
        <span class="eyebrow ribbon-label">Actividad de Dinamización</span>
        <h1 id="coverTitle">Mapa de búsqueda del desarrollo humano</h1>
        <h2 class="cover-subtitle">El ser humano: cuerpo, espíritu, libertad y responsabilidad</h2>
        <p class="objective">Objetivo: Reflexionar sobre la dignidad humana, la espiritualidad, la libertad y la responsabilidad como dimensiones fundamentales del ser humano, analizando situaciones de la vida cotidiana que posibiliten la toma de decisiones éticas y el respeto por sí mismo y por los demás.</p>
        <p class="instruction">⟫Haz clic en INICIAR MISIÓN para comenzar tu recorrido por las dimensiones fundamentales del ser humano y realizar las actividades propuestas.⟪</p>
        <button class="mission-button" type="button" data-action="start">Iniciar misión</button>
      </div>
      <div class="cover-map-visual" aria-label="Mapa visual de inicio y final del recorrido">
        <div class="map-paper">
          <span class="journey-scroll">El viaje ético</span>
          <span class="map-compass">✦</span>
          <span class="island-label island-a">Isla de la autoconciencia</span>
          <span class="island-label island-b">Puerto de la integridad</span>
          <span class="island-label island-c">Bahía de la empatía</span>
          <span class="map-start-person"><img src="figura_humana.png" alt="Figura humana iluminada"></span>
          <span class="cover-trail one">◎</span>
          <span class="cover-trail two">☯</span>
          <span class="cover-trail three">◉</span>
          <span class="cover-trail four">⚖</span>
          <span class="cover-trail five">🧭</span>
          <span class="cover-trail six">✎</span>
          <span class="final-star">★</span>
          <span class="footprint fp1"></span>
          <span class="footprint fp2"></span>
          <span class="footprint fp3"></span>
          <span class="footprint fp4"></span>
          <span class="footprint fp5"></span>
          <span class="map-note">Cada paso ético deja huella en tu historia.</span>
        </div>
      </div>
    </section>
  `;
}

function renderMap() {
  const stations = stationData.map((station) => {
    const complete = state.completed.has(station.id);
    const locked = !isUnlocked(station.id);
    const status = complete ? "Misión completada" : locked ? "Insignia bloqueada" : "Disponible";

    return `
      <button class="map-station point-${station.id} ${complete ? "complete" : ""} ${locked ? "locked" : ""}" type="button" data-station="${station.id}" aria-label="Estación ${station.id}: ${station.title}. ${status}">
        <span class="light-point"><span>${station.icon}</span></span>
        <strong>${station.id}. ${station.title}</strong>
        <small>${status}</small>
      </button>
    `;
  }).join("");

  host.innerHTML = `
    <section class="screen map-screen" aria-labelledby="mapTitle">
      <div class="map-header">
        <div>
          <span class="eyebrow">Mapa principal</span>
          <h2 id="mapTitle">Actividad de Dinamización</h2>
        </div>
        <p class="instruction">Haz clic sobre cada estación para descubrir el reto correspondiente. Completa las actividades en orden para avanzar en la ruta.</p>
      </div>
      <div class="route-map treasure-map">
        <span class="journey-scroll map-scroll-title">El viaje ético</span>
        <aside class="map-legend" aria-label="Leyenda del mapa">
          <strong>Leyenda</strong>
          <span>◎ Dignidad</span>
          <span>☯ Espíritu</span>
          <span>◉ Mirada crítica</span>
          <span>⚖ Decisión ética</span>
          <span>🧭 Responsabilidad</span>
          <span>✎ Voz ciudadana</span>
          <span>★ Entrega final</span>
        </aside>
        <span class="territory territory-1">Isla de la dignidad</span>
        <span class="territory territory-2">Sendero interior</span>
        <span class="territory territory-3">Costa de los estereotipos</span>
        <span class="territory territory-4">Puente del dilema</span>
        <span class="territory territory-5">Bosque de la responsabilidad</span>
        <span class="territory territory-6">Cueva de la reflexión</span>
        <span class="territory territory-7">Tesoro final</span>
        <span class="map-ship">◁</span>
        <span class="map-lighthouse"></span>
        <span class="map-bottom-scroll">La ética no es el destino, es el camino</span>
        <span class="start-label">Inicio</span>
        <span class="start-person"><img src="figura_humana.png" alt="Inicio de la ruta"></span>
        <svg class="route-path-svg" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
          <path class="route-path-shadow" d="M92 455 C185 380, 260 390, 330 325 S455 185, 545 255 S625 455, 720 382 S825 300, 918 442" />
          <path class="route-path" d="M92 455 C185 380, 260 390, 330 325 S455 185, 545 255 S625 455, 720 382 S825 300, 918 442" />
        </svg>
        <span class="trail-step s1"></span>
        <span class="trail-step s2"></span>
        <span class="trail-step s3"></span>
        <span class="trail-step s4"></span>
        <span class="trail-step s5"></span>
        <span class="trail-step s6"></span>
        <span class="trail-step s7"></span>
        <span class="trail-step s8"></span>
        <span class="finish-star">★</span>
        ${stations}
      </div>
    </section>
  `;
}

function renderStation(station) {
  host.innerHTML = `
    <section class="screen station-layout" aria-labelledby="stationTitle">
      <div class="visual-panel">
        ${renderVisual(station)}
      </div>
      <div class="content-panel">
        <span class="eyebrow">Insignia: ${station.badge}</span>
        <span class="clei-pill">PASO # ${station.id}</span>
        <h2 id="stationTitle">Estación ${station.id}: ${station.title}</h2>
        <p class="instruction">${station.instruction}</p>
        <div class="activity-text">${station.content}</div>
        <div class="station-actions">
          <button class="complete-button" type="button" data-complete="${station.id}">${state.completed.has(station.id) ? "Estación completada" : "Completar estación"}</button>
          ${state.completed.has(station.id) ? `<span class="complete-note"><span class="badge-symbol">${station.icon}</span> Insignia desbloqueada: ${station.badge}</span>` : ""}
        </div>
      </div>
    </section>
  `;
}

function renderVisual(station) {
  if (station.id === 1) {
    return `
      <div class="human-image-stage" aria-label="Figura humana interactiva">
        <img class="human-image" src="figura_humana.png" alt="Figura humana">
        <button class="hotspot image-head" type="button" data-popup="Dimensión intelectual|Punto de exploración para ubicar la dimensión intelectual en la representación gráfica.">I</button>
        <button class="hotspot image-heart" type="button" data-popup="Dimensión espiritual|Punto de exploración para ubicar la dimensión espiritual y su vínculo con la dignidad humana.">E</button>
        <button class="hotspot image-hands" type="button" data-popup="Dimensión corporal|Punto de exploración para ubicar acciones concretas relacionadas con el cuidado del cuerpo.">C</button>
        <button class="hotspot image-social" type="button" data-popup="Dimensión social|Punto de exploración para ubicar la relación con los demás y el respeto por la dignidad.">S</button>
      </div>
    `;
  }

  if (station.id === 2) {
    return `
      <div class="route-fragment" aria-label="Fragmento del mapa de espiritualidad">
        <button class="image-zoom-button" type="button" data-zoom="ruta.png|Espiritualidad cotidiana">
          <img src="ruta.png" alt="Fragmento del mapa con caminos de espiritualidad">
          <span class="spirit-symbol">☯</span>
          <span class="dual-path left"></span>
          <span class="dual-path right"></span>
        </button>
      </div>
    `;
  }

  if (station.id === 3) {
    return `
      <div class="gallery-grid image-gallery" aria-label="Galería interactiva de estereotipos">
        ${[1, 2, 3, 4, 5].map((number) => `
          <button class="gallery-frame image-card" type="button" data-zoom="est_img${number}.png|Imagen o situación ${number}">
            <img src="est_img${number}.png" alt="Imagen o situación ${number}">
            <span>Ampliar imagen ${number}</span>
          </button>
        `).join("")}
      </div>
    `;
  }

  if (station.id === 4) {
    return `
      <div class="story-stage" aria-label="Escenario narrativo de dilema moral">
        <button class="case-image-button" type="button" data-popup="Misión narrativa|&quot;Un amigo cercano te confiesa que ha realizado una acción que puede perjudicar a otras personas y te pide que guardes el secreto. Tú sabes que mantener silencio podría causar daño, pero revelar la información podría afectar tu amistad.&quot;">
          <img src="dilema_moral.png" alt="Imagen del dilema moral">
          <span>Activar caso</span>
        </button>
      </div>
    `;
  }

  if (station.id === 5) {
    return `
      <div class="radial treasure-radial" aria-label="Infografía radial interactiva">
        <div class="radial-core">Mapa de decisiones</div>
        ${conceptNodes.map(([concept, icon, message]) => `
          <button class="concept-node" type="button" data-popup="${concept}|${message}">
            <span class="concept-icon">${icon}</span>
          </button>
        `).join("")}
      </div>
    `;
  }

  if (station.id === 6) {
    return `
      <button class="reflection-image-button" type="button" data-zoom="reflexi.png|Reflexión argumentativa">
        <img src="reflexi.png" alt="Imagen de reflexión argumentativa">
        <span>Ampliar reflexión</span>
      </button>
    `;
  }

  return `
    <div class="checklist-panel">
      <h3>Verifica tu trabajo</h3>
      <div class="checklist" aria-label="Checklist interactivo">
        ${[
          ["📄", "Portada con nombre completo, grado y fecha."],
          ["🧩", "Desarrollo completo de cada punto."],
          ["🖼", "Imágenes solicitadas."],
          ["✍", "Argumentaciones claras y bien sustentadas."],
          ["✓", "Buena ortografía y redacción."]
        ].map(([icon, item], index) => `
          <button class="check-item ${state.checkedItems.has(index) ? "done" : ""}" type="button" data-check="${index}">
            <span class="check-box">${state.checkedItems.has(index) ? "✓" : ""}</span>
            <span class="check-icon">${icon}</span>
            <span>${item}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `;
}

function renderFinal() {
  host.innerHTML = `
    <section class="screen final-screen" aria-labelledby="finalTitle">
      <span class="eyebrow">Indicador de misión completada</span>
      <h2 id="finalTitle">Ruta completada</h2>
      <div class="badge-wall" aria-label="Insignias obtenidas">
        ${stationData.map((station) => `<span class="mini-badge ${state.completed.has(station.id) ? "earned" : ""}"><span>${station.icon}</span>${station.badge}</span>`).join("")}
      </div>
      <p class="objective">Has recorrido las dimensiones fundamentales del ser humano reflexionando sobre la dignidad, la espiritualidad, la libertad y la responsabilidad. Ahora organiza tu trabajo y realiza tu entrega final.</p>
      <button class="mission-button" type="button" data-action="map">Volver al mapa</button>
    </section>
  `;
}

function completeStation(id) {
  state.completed.add(id);
  saveProgress();
  if (id === 7) {
    navigate("final");
    return;
  }
  render();
  const station = stationData[id - 1];
  openModal("Insignia desbloqueada", `<p class="unlocked-badge"><span>${station.icon}</span>${station.badge}</p><p>La siguiente estación ya está disponible en el mapa.</p>`);
}

function openModal(title, content) {
  modalTitle.textContent = title;
  modalContent.innerHTML = content.replaceAll("\n", "<br>");
  modalBackdrop.hidden = false;
  modalClose.focus();
}

function closeModal() {
  modalBackdrop.hidden = true;
}

host.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (actionButton) {
    const action = actionButton.dataset.action;
    if (action === "start" || action === "map") navigate("map");
    return;
  }

  const stationButton = event.target.closest("[data-station]");
  if (stationButton) {
    navigate(`station-${stationButton.dataset.station}`);
    return;
  }

  const completeButton = event.target.closest("[data-complete]");
  if (completeButton) {
    completeStation(Number(completeButton.dataset.complete));
    return;
  }

  const popupButton = event.target.closest("[data-popup]");
  if (popupButton) {
    const [title, content] = popupButton.dataset.popup.split("|");
    openModal(title, `<p>${content}</p>`);
    return;
  }

  const zoomButton = event.target.closest("[data-zoom]");
  if (zoomButton) {
    const [src, title] = zoomButton.dataset.zoom.split("|");
    openModal(title, `<img class="zoomed-image" src="${src}" alt="${title}">`);
    return;
  }

  const checkButton = event.target.closest("[data-check]");
  if (checkButton) {
    const id = Number(checkButton.dataset.check);
    if (state.checkedItems.has(id)) {
      state.checkedItems.delete(id);
    } else {
      state.checkedItems.add(id);
    }
    renderStation(stationData[6]);
    if (state.checkedItems.size === 5) {
      openModal("Validación completa", "<p>Todos los requisitos de entrega fueron verificados. Puedes completar la estación final.</p>");
    }
  }
});

prevBtn.addEventListener("click", () => {
  const index = screens.indexOf(state.current);
  if (index > 0) navigate(screens[index - 1]);
});

nextBtn.addEventListener("click", () => {
  const index = screens.indexOf(state.current);
  if (index < screens.length - 1) navigate(screens[index + 1]);
});

mapBtn.addEventListener("click", () => navigate("map"));
homeBtn.addEventListener("click", () => navigate("cover"));
resetBtn.addEventListener("click", resetProgress);
modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modalBackdrop.hidden) closeModal();
});

render();
