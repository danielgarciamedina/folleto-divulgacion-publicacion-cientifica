/**
 * Controlador principal del Folleto Digital Interactivo 3D (Three.js + Vista Editorial + Anexo APA 7).
 */
import { PANELS } from "./content.js";
import { Brochure3DScene } from "./scene3d.js";
import {
  renderPanelBodyHTML,
  renderFullReadingView,
  renderAPAAnnexView,
  bindInteractiveWidgets
} from "./reader.js";

const stageContainer = document.getElementById("three-stage");
const hoverBadge = document.getElementById("hover-badge");
const foldSlider = document.getElementById("fold-slider");
const foldValue = document.getElementById("fold-value");
const faceNav = document.getElementById("face-nav");
const drawer = document.getElementById("detail-drawer");
const drawerEyebrow = document.getElementById("drawer-eyebrow");
const drawerTitle = document.getElementById("drawer-title");
const drawerBody = document.getElementById("drawer-body");
const drawerToggle = document.getElementById("toggle-drawer");
const drawerClose = document.getElementById("close-drawer");
const prevFaceBtn = document.getElementById("prev-face");
const nextFaceBtn = document.getElementById("next-face");

const modeButtons = [...document.querySelectorAll("[data-mode]")];
const presetButtons = [...document.querySelectorAll("[data-preset]")];
const view3D = document.getElementById("view-3d");
const viewReading = document.getElementById("view-reading");
const viewAnnex = document.getElementById("view-annex");
const readingContainer = document.getElementById("reading-container");
const annexContainer = document.getElementById("annex-container");
const printBtn = document.getElementById("btn-print");
const webglFallback = document.getElementById("webgl-fallback");

let scene3d = null;
let currentMode = "3d";
let activeFace = 1;
let drawerOpen = false;
const runtimeErrors = [];

window.addEventListener("error", (e) => runtimeErrors.push(e.message || "Error de ejecución"));
window.addEventListener("unhandledrejection", (e) => runtimeErrors.push(String(e.reason || "Promesa rechazada")));

/* ==================== CONSTRUIR BARRA DE 8 CARAS ==================== */
function buildFaceNav() {
  faceNav.innerHTML = PANELS.map(
    (p) => `
    <button type="button" class="face-btn ${p.number === 1 ? "active" : ""}" data-face="${p.number}" aria-pressed="${p.number === 1}">
      <span class="face-num">0${p.number}</span>
      <span class="face-label">${p.shortTitle}</span>
    </button>`
  ).join("");

  faceNav.querySelectorAll(".face-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectFace(Number(btn.dataset.face), { open3D: true });
    });
  });
}

function updateFaceNavUI(faceNum) {
  faceNav.querySelectorAll(".face-btn").forEach((btn) => {
    const isAct = Number(btn.dataset.face) === faceNum;
    btn.classList.toggle("active", isAct);
    btn.setAttribute("aria-pressed", String(isAct));
  });
  presetButtons.forEach((b) => b.classList.remove("active"));
}

function updateDrawerContent(faceNum) {
  const panel = PANELS[faceNum - 1];
  if (!panel) return;
  drawer.style.setProperty("--panel-accent", panel.accent);
  drawerEyebrow.textContent = `Cara 0${panel.number} de 08 · ${panel.eyebrow}`;
  drawerTitle.textContent = panel.title;
  drawerBody.innerHTML = renderPanelBodyHTML(panel, { interactive: true });
  bindInteractiveWidgets(drawerBody, (jumpFace) => selectFace(jumpFace, { open3D: true }));
  drawerBody.scrollTop = 0;
}

function setDrawerOpen(open) {
  drawerOpen = Boolean(open);
  drawer.classList.toggle("open", drawerOpen);
  drawer.setAttribute("aria-hidden", String(!drawerOpen));
  drawerToggle.setAttribute("aria-expanded", String(drawerOpen));
  drawerToggle.textContent = drawerOpen ? "Ocultar texto ampliado" : "Leer texto ampliado";
}

function selectFace(faceNum, { open3D = false } = {}) {
  const n = Math.max(1, Math.min(8, Number(faceNum) || 1));
  activeFace = n;
  if (open3D && currentMode !== "3d") {
    switchMode("3d");
  }
  updateFaceNavUI(n);
  updateDrawerContent(n);
  if (scene3d) {
    scene3d.focusFace(n);
  }
}

function switchMode(mode) {
  currentMode = mode;
  modeButtons.forEach((btn) => {
    const active = btn.dataset.mode === mode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  view3D.hidden = mode !== "3d";
  viewReading.hidden = mode !== "reading";
  viewAnnex.hidden = mode !== "annex";
  document.body.dataset.mode = mode;

  if (mode === "3d" && scene3d) {
    requestAnimationFrame(() => scene3d.resize());
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

/* ==================== INICIALIZAR VISTAS DE LECTURA Y ANEXO ==================== */
renderFullReadingView(readingContainer);
renderAPAAnnexView(annexContainer);
bindInteractiveWidgets(readingContainer, (faceNum) => selectFace(faceNum, { open3D: true }));
bindInteractiveWidgets(annexContainer, (faceNum) => selectFace(faceNum, { open3D: true }));
buildFaceNav();
updateDrawerContent(1);

/* ==================== INICIALIZAR THREE.JS CON RESPUESTA SEGURA ==================== */
try {
  scene3d = new Brochure3DScene(stageContainer, {
    onFaceSelect(faceNum) {
      activeFace = faceNum;
      updateFaceNavUI(faceNum);
      updateDrawerContent(faceNum);
    },
    onHoverFace(faceNum) {
      if (!faceNum) {
        hoverBadge.hidden = true;
        return;
      }
      const p = PANELS[faceNum - 1];
      hoverBadge.textContent = `Clic para enfocar · Cara 0${p.number}: ${p.shortTitle}`;
      hoverBadge.hidden = false;
    },
    onFoldChange(fold) {
      const pct = Math.round(fold * 100);
      foldSlider.value = String(pct);
      foldValue.textContent = `${pct}%`;
    }
  });
  scene3d.setPreset("cover");
  presetButtons.forEach((b) => b.classList.toggle("active", b.dataset.preset === "cover"));
} catch (err) {
  runtimeErrors.push(`WebGL no disponible: ${err.message}`);
  webglFallback.hidden = false;
  switchMode("reading");
}

/* ==================== EVENTOS DE CONTROLES ==================== */
modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchMode(btn.dataset.mode));
});

presetButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = btn.dataset.preset;
    presetButtons.forEach((b) => b.classList.toggle("active", b === btn));
    if (scene3d) scene3d.setPreset(preset);
    if (preset === "cover") {
      activeFace = 1;
      updateDrawerContent(1);
    }
  });
});

foldSlider.addEventListener("input", () => {
  const val = Number(foldSlider.value) / 100;
  foldValue.textContent = `${foldSlider.value}%`;
  presetButtons.forEach((b) => b.classList.remove("active"));
  if (scene3d) scene3d.setManualFold(val);
});

drawerToggle.addEventListener("click", () => setDrawerOpen(!drawerOpen));
drawerClose.addEventListener("click", () => setDrawerOpen(false));

prevFaceBtn.addEventListener("click", () => {
  selectFace(activeFace > 1 ? activeFace - 1 : 8, { open3D: true });
});

nextFaceBtn.addEventListener("click", () => {
  selectFace(activeFace < 8 ? activeFace + 1 : 1, { open3D: true });
});

printBtn.addEventListener("click", () => {
  window.print();
});

window.addEventListener("keydown", (e) => {
  if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
  if (currentMode !== "3d") return;
  if (e.key === "ArrowRight") {
    selectFace(activeFace < 8 ? activeFace + 1 : 1);
  } else if (e.key === "ArrowLeft") {
    selectFace(activeFace > 1 ? activeFace - 1 : 8);
  } else if (e.key >= "1" && e.key <= "8") {
    selectFace(Number(e.key));
  } else if (e.key === "Escape" && drawerOpen) {
    setDrawerOpen(false);
  }
});

/* ==================== API DE VERIFICACIÓN AUTOMATIZADA ==================== */
window.__BROCHURE_QA__ = {
  getState: () => ({
    mode: currentMode,
    activeFace,
    drawerOpen,
    errors: runtimeErrors,
    scene: scene3d ? scene3d.getState() : null
  }),
  setPreset: (p) => {
    if (!scene3d) return;
    scene3d.setPreset(p);
    scene3d.snapImmediate();
  },
  focusFace: (n, openDrawer = false) => {
    selectFace(n, { open3D: true });
    setDrawerOpen(openDrawer);
    if (scene3d) scene3d.snapImmediate();
  },
  setMode: (m) => switchMode(m)
};
