/**
 * Motor 3D interactivo en Three.js para el folleto cuatríptico plegable (8 caras).
 * Cinemática de pliegue físico en acordeón sin colisión de capas, iluminación de estudio,
 * sombras suaves sobre escritorio arquitectónico, constelación de nodos de ciencia de datos
 * y selección directa por Raycaster.
 */
import * as THREE from "../vendor/three.module.min.js";
import { buildAllPanelTextures, createPaperRoughnessTexture } from "./textures.js";

const PANEL_W = 1.66;
const PANEL_H = 2.347;
const PANEL_T = 0.015;
const MAX_FOLD_ANGLE = Math.PI * 0.975;

// Mapeo de cara (1..8) -> panel físico, lado y posición horizontal en despliegue plano
const FACE_META = {
  1: { meshKey: "p0", side: "exterior", flatOffsetIndex: -0.5, foldedCover: true },
  2: { meshKey: "p0", side: "interior", flatOffsetIndex: -0.5 },
  3: { meshKey: "p1", side: "interior", flatOffsetIndex: 0.5 },
  4: { meshKey: "p2", side: "interior", flatOffsetIndex: 1.5 },
  5: { meshKey: "p3", side: "interior", flatOffsetIndex: 2.5 },
  6: { meshKey: "p3", side: "exterior", flatOffsetIndex: 2.5 },
  7: { meshKey: "p2", side: "exterior", flatOffsetIndex: 1.5 },
  8: { meshKey: "p1", side: "exterior", flatOffsetIndex: 0.5 }
};

export class Brochure3DScene {
  constructor(container, callbacks = {}) {
    this.container = container;
    this.onFaceSelect = callbacks.onFaceSelect || (() => {});
    this.onHoverFace = callbacks.onHoverFace || (() => {});
    this.onFoldChange = callbacks.onFoldChange || (() => {});

    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.disposed = false;
    this.activeFace = 1;
    this.currentPreset = "cover";

    // Estado animado (current -> target)
    this.fold = 0.94;
    this.targetFold = 0.94;
    this.brochureRotY = 0;
    this.targetBrochureRotY = 0;

    // Cámara esférica suave alrededor de targetLookAt
    this.lookAt = new THREE.Vector3(0, 0.05, 0);
    this.targetLookAt = new THREE.Vector3(0, 0.05, 0);
    this.camDist = 4.1;
    this.targetCamDist = 4.1;
    this.camAzimuth = -0.28;
    this.targetCamAzimuth = -0.28;
    this.camPolar = 1.46;
    this.targetCamPolar = 1.46;

    // Control de puntero
    this.isDragging = false;
    this.dragMoved = 0;
    this.lastPointer = { x: 0, y: 0 };
    this.pointerNDC = new THREE.Vector2(-10, -10);
    this.raycaster = new THREE.Raycaster();

    this.initRenderer();
    this.initScene();
    this.initLights();
    this.initDeskAndAtmosphere();
    this.initBrochure();
    this.bindEvents();

    this.clock = new THREE.Clock();
    this.animate = this.animate.bind(this);
    this.rafId = requestAnimationFrame(this.animate);
  }

  initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(this.container.clientWidth || 1280, this.container.clientHeight || 720);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.container.appendChild(this.renderer.domElement);
  }

  initScene() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x122229, 0.032);

    const aspect = (this.container.clientWidth || 1280) / (this.container.clientHeight || 720);
    this.camera = new THREE.PerspectiveCamera(36, aspect, 0.1, 60);
  }

  initLights() {
    const hemi = new THREE.HemisphereLight(0xf6f2e8, 0x1a3038, 1.15);
    this.scene.add(hemi);

    // Luz principal cálida de estudio editorial
    const keyLight = new THREE.DirectionalLight(0xfff5e6, 1.45);
    keyLight.position.set(3.8, 5.4, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    const d = 5.2;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    this.scene.add(keyLight);

    // Luz de relleno fría para modelar los pliegues
    const fillLight = new THREE.DirectionalLight(0x9bd2de, 0.58);
    fillLight.position.set(-5.0, 2.6, 3.2);
    this.scene.add(fillLight);

    // Luz trasera suave para el reverso exterior
    const backLight = new THREE.DirectionalLight(0xfbe8cf, 0.52);
    backLight.position.set(0.5, 3.2, -5.5);
    this.scene.add(backLight);
  }

  initDeskAndAtmosphere() {
    // Superficie arquitectónica debajo del folleto para recibir sombra suave
    const deskGeo = new THREE.CircleGeometry(14, 64);
    const deskMat = new THREE.MeshStandardMaterial({
      color: 0x162931,
      roughness: 0.92,
      metalness: 0.04
    });
    const desk = new THREE.Mesh(deskGeo, deskMat);
    desk.rotation.x = -Math.PI / 2;
    desk.position.y = -PANEL_H * 0.5 - 0.16;
    desk.receiveShadow = true;
    this.scene.add(desk);

    // Anillo sutil arquitectónico sobre el escritorio
    const ringGeo = new THREE.RingGeometry(2.6, 2.625, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xc98838,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = desk.position.y + 0.003;
    this.scene.add(ring);

    // Constelación sutil de nodos de Ciencia de Datos en el fondo
    const nodeCount = 46;
    const positions = new Float32Array(nodeCount * 3);
    const coords = [];
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2 + (i % 5) * 0.31;
      const radius = 5.4 + (i % 7) * 0.82;
      const x = Math.cos(angle) * radius;
      const y = -1.2 + ((i * 1.37) % 4.6);
      const z = Math.sin(angle) * radius - 1.4;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      coords.push(new THREE.Vector3(x, y, z));
    }

    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const ptMat = new THREE.PointsMaterial({
      color: 0xe8b872,
      size: 0.075,
      transparent: true,
      opacity: 0.55
    });
    this.constellationGroup = new THREE.Group();
    this.constellationGroup.add(new THREE.Points(ptGeo, ptMat));

    // Aristas entre nodos cercanos
    const linePos = [];
    for (let i = 0; i < coords.length; i++) {
      for (let j = i + 1; j < coords.length; j++) {
        if (coords[i].distanceTo(coords[j]) < 2.6) {
          linePos.push(coords[i].x, coords[i].y, coords[i].z, coords[j].x, coords[j].y, coords[j].z);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePos, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x7fb5bf,
      transparent: true,
      opacity: 0.16
    });
    this.constellationGroup.add(new THREE.LineSegments(lineGeo, lineMat));
    this.scene.add(this.constellationGroup);
  }

  initBrochure() {
    const maxAniso = Math.min(this.renderer.capabilities.getMaxAnisotropy(), 16);
    this.textures = buildAllPanelTextures(maxAniso);
    const roughMap = createPaperRoughnessTexture();

    const edgeMat = new THREE.MeshStandardMaterial({
      color: 0xe8e0d0,
      roughness: 0.9,
      metalness: 0.02
    });

    const makeFaceMat = (tex) =>
      new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.82,
        roughnessMap: roughMap,
        metalness: 0.02
      });

    const makePanelMesh = (key, frontFaceNum, backFaceNum) => {
      const geo = new THREE.BoxGeometry(PANEL_W, PANEL_H, PANEL_T);
      const mats = [
        edgeMat,
        edgeMat,
        edgeMat,
        edgeMat,
        makeFaceMat(this.textures[frontFaceNum - 1]), // +Z (Interior)
        makeFaceMat(this.textures[backFaceNum - 1])   // -Z (Exterior)
      ];
      const mesh = new THREE.Mesh(geo, mats);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = {
        meshKey: key,
        frontFace: frontFaceNum,
        backFace: backFaceNum
      };
      return mesh;
    };

    // Contenedor raíz rotatorio (para girar entre interior y exterior)
    this.brochureSpinGroup = new THREE.Group();
    this.scene.add(this.brochureSpinGroup);

    // Contenedor de autocentrado dinámico
    this.brochureCenterGroup = new THREE.Group();
    this.brochureSpinGroup.add(this.brochureCenterGroup);

    // Panel 1 (base centro-izquierda): Interior = Cara 3, Exterior = Cara 8
    this.p1 = makePanelMesh("p1", 3, 8);
    this.p1.position.set(PANEL_W * 0.5, 0, 0);
    this.brochureCenterGroup.add(this.p1);

    // Bisagra izquierda -> Panel 0: Interior = Cara 2, Exterior = Cara 1 (Portada)
    this.hingeLeft = new THREE.Group();
    this.hingeLeft.position.set(0, 0, PANEL_T * 0.52);
    this.brochureCenterGroup.add(this.hingeLeft);

    this.p0 = makePanelMesh("p0", 2, 1);
    this.p0.position.set(-PANEL_W * 0.5, 0, -PANEL_T * 0.52);
    this.hingeLeft.add(this.p0);

    // Bisagra central -> Panel 2: Interior = Cara 4, Exterior = Cara 7
    this.hingeMid = new THREE.Group();
    this.hingeMid.position.set(PANEL_W, 0, -PANEL_T * 0.52);
    this.brochureCenterGroup.add(this.hingeMid);

    this.p2 = makePanelMesh("p2", 4, 7);
    this.p2.position.set(PANEL_W * 0.5, 0, PANEL_T * 0.52);
    this.hingeMid.add(this.p2);

    // Bisagra derecha -> Panel 3: Interior = Cara 5, Exterior = Cara 6
    this.hingeRight = new THREE.Group();
    this.hingeRight.position.set(PANEL_W, 0, PANEL_T * 1.04);
    this.hingeMid.add(this.hingeRight);

    this.p3 = makePanelMesh("p3", 5, 6);
    this.p3.position.set(PANEL_W * 0.5, 0, -PANEL_T * 0.52);
    this.hingeRight.add(this.p3);

    this.panelMeshes = [this.p0, this.p1, this.p2, this.p3];
    this.applyFoldGeometry(this.fold);
  }

  applyFoldGeometry(f) {
    const angle = f * MAX_FOLD_ANGLE;
    this.hingeLeft.rotation.y = angle;
    this.hingeMid.rotation.y = angle;
    this.hingeRight.rotation.y = -angle;

    // Autocentrado horizontal exacto según el ancho proyectado del pliegue
    // Con f = 0 (plano): paneles van de -W a +3W -> centro en +W
    // Con f = 1 (plegado): todos apilados en [0, W] -> centro en +0.5W
    const cosA = Math.cos(angle);
    const xMin = Math.min(0, -PANEL_W * cosA);
    const xMax = Math.max(PANEL_W, PANEL_W + PANEL_W * cosA + PANEL_W);
    // Cálculo exacto de los 4 extremos en X
    const p0OuterX = -PANEL_W * cosA;
    const p2OuterX = PANEL_W + PANEL_W * cosA;
    const p3OuterX = p2OuterX + PANEL_W; // rotación neta de P3 es 0
    const minX = Math.min(0, p0OuterX, PANEL_W, p2OuterX, p3OuterX);
    const maxX = Math.max(0, p0OuterX, PANEL_W, p2OuterX, p3OuterX);
    this.brochureCenterGroup.position.x = -(minX + maxX) * 0.5;
  }

  /* ==================== PRESETS Y ENFOQUE ==================== */
  setPreset(preset) {
    this.currentPreset = preset;
    if (preset === "cover") {
      this.activeFace = 1;
      this.targetFold = 0.94;
      this.targetBrochureRotY = 0;
      this.targetLookAt.set(0, -0.18, 0);
      this.targetCamAzimuth = -0.24;
      this.targetCamPolar = 1.48;
      this.targetCamDist = this.fitDistance(1.34);
    } else if (preset === "interior") {
      this.targetFold = 0.08;
      this.targetBrochureRotY = 0;
      this.targetLookAt.set(0, -0.14, 0);
      this.targetCamAzimuth = 0;
      this.targetCamPolar = 1.52;
      this.targetCamDist = this.fitSpreadDistance();
    } else if (preset === "exterior") {
      this.targetFold = 0.08;
      this.targetBrochureRotY = Math.PI;
      this.targetLookAt.set(0, -0.14, 0);
      this.targetCamAzimuth = 0;
      this.targetCamPolar = 1.52;
      this.targetCamDist = this.fitSpreadDistance();
    }
    this.onFoldChange(this.targetFold);
  }

  focusFace(faceNum) {
    const n = Math.max(1, Math.min(8, Number(faceNum) || 1));
    this.activeFace = n;
    this.currentPreset = `face-${n}`;
    const meta = FACE_META[n];

    if (n === 1) {
      // Portada plegada de frente, clara y legible por encima del dock inferior
      this.targetFold = 0.95;
      this.targetBrochureRotY = 0;
      this.targetLookAt.set(0, -0.17, 0.03);
      this.targetCamAzimuth = -0.06;
      this.targetCamPolar = 1.55;
      this.targetCamDist = this.fitDistance(1.24);
    } else if (meta.side === "interior") {
      // Interior desplegado y cámara enfocada en la cara exacta
      this.targetFold = 0.02;
      this.targetBrochureRotY = 0;
      const focusX = (meta.flatOffsetIndex - 1.0) * PANEL_W;
      this.targetLookAt.set(focusX, -0.17, 0);
      this.targetCamAzimuth = 0;
      this.targetCamPolar = 1.56;
      this.targetCamDist = this.fitDistance(1.24);
    } else {
      // Exterior desplegado y rotado 180° en Y
      this.targetFold = 0.02;
      this.targetBrochureRotY = Math.PI;
      const focusX = -(meta.flatOffsetIndex - 1.0) * PANEL_W;
      this.targetLookAt.set(focusX, -0.17, 0);
      this.targetCamAzimuth = 0;
      this.targetCamPolar = 1.56;
      this.targetCamDist = this.fitDistance(1.24);
    }
    this.onFoldChange(this.targetFold);
  }

  setManualFold(val) {
    this.targetFold = Math.max(0, Math.min(1, val));
    this.onFoldChange(this.targetFold);
  }

  fitDistance(heightFactor = 1.08) {
    const vFov = THREE.MathUtils.degToRad(this.camera.fov);
    const aspect = this.camera.aspect || 1.6;
    const distByH = (PANEL_H * heightFactor) / (2 * Math.tan(vFov / 2));
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
    const distByW = (PANEL_W * 1.24) / (2 * Math.tan(hFov / 2));
    return Math.max(distByH, distByW, 3.1);
  }

  fitSpreadDistance() {
    const vFov = THREE.MathUtils.degToRad(this.camera.fov);
    const aspect = this.camera.aspect || 1.6;
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
    const totalW = PANEL_W * 4.25;
    const distByW = totalW / (2 * Math.tan(hFov / 2));
    const distByH = (PANEL_H * 1.48) / (2 * Math.tan(vFov / 2));
    return Math.max(distByW, distByH, 5.8);
  }

  /* ==================== EVENTOS DE PUNTERO Y TECLADO ==================== */
  bindEvents() {
    const el = this.renderer.domElement;

    this._onPointerDown = (e) => {
      this.isDragging = true;
      this.dragMoved = 0;
      this.lastPointer.x = e.clientX;
      this.lastPointer.y = e.clientY;
      el.style.cursor = "grabbing";
    };

    this._onPointerMove = (e) => {
      const rect = el.getBoundingClientRect();
      this.pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (this.isDragging) {
        const dx = e.clientX - this.lastPointer.x;
        const dy = e.clientY - this.lastPointer.y;
        this.dragMoved += Math.hypot(dx, dy);
        this.lastPointer.x = e.clientX;
        this.lastPointer.y = e.clientY;
        this.targetCamAzimuth -= dx * 0.0065;
        this.targetCamPolar = Math.max(0.75, Math.min(2.15, this.targetCamPolar - dy * 0.0055));
      } else {
        const hitFace = this.pickFace();
        el.style.cursor = hitFace ? "pointer" : "grab";
        this.onHoverFace(hitFace);
      }
    };

    this._onPointerUp = () => {
      if (this.isDragging && this.dragMoved < 6) {
        const hitFace = this.pickFace();
        if (hitFace) {
          this.focusFace(hitFace);
          this.onFaceSelect(hitFace);
        }
      }
      this.isDragging = false;
      el.style.cursor = "grab";
    };

    this._onWheel = (e) => {
      e.preventDefault();
      const delta = e.deltaY * 0.0032;
      this.targetCamDist = Math.max(2.35, Math.min(12.2, this.targetCamDist + delta));
    };

    this._onResize = () => this.resize();

    el.addEventListener("pointerdown", this._onPointerDown);
    window.addEventListener("pointermove", this._onPointerMove);
    window.addEventListener("pointerup", this._onPointerUp);
    el.addEventListener("wheel", this._onWheel, { passive: false });
    window.addEventListener("resize", this._onResize);
  }

  pickFace() {
    this.raycaster.setFromCamera(this.pointerNDC, this.camera);
    const hits = this.raycaster.intersectObjects(this.panelMeshes, false);
    if (!hits.length) return null;
    const hit = hits[0];
    const matIdx = hit.face ? hit.face.materialIndex : 4;
    if (matIdx === 4) return hit.object.userData.frontFace;
    if (matIdx === 5) return hit.object.userData.backFace;
    return null;
  }

  resize() {
    if (this.disposed) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  snapImmediate() {
    this.fold = this.targetFold;
    this.brochureRotY = this.targetBrochureRotY;
    this.lookAt.copy(this.targetLookAt);
    this.camDist = this.targetCamDist;
    this.camAzimuth = this.targetCamAzimuth;
    this.camPolar = this.targetCamPolar;
    this.applyFoldGeometry(this.fold);
    this.brochureSpinGroup.rotation.y = this.brochureRotY;
    this.updateCamera();
    this.renderer.render(this.scene, this.camera);
  }

  updateCamera() {
    const sinP = Math.sin(this.camPolar);
    const x = this.lookAt.x + this.camDist * sinP * Math.sin(this.camAzimuth);
    const y = this.lookAt.y + this.camDist * Math.cos(this.camPolar);
    const z = this.lookAt.z + this.camDist * sinP * Math.cos(this.camAzimuth);
    this.camera.position.set(x, y, z);
    this.camera.lookAt(this.lookAt);
  }

  animate() {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;
    const ease = this.reducedMotion ? 1 : 1 - Math.exp(-7.2 * dt);

    this.fold += (this.targetFold - this.fold) * ease;
    this.brochureRotY += (this.targetBrochureRotY - this.brochureRotY) * ease;
    this.lookAt.lerp(this.targetLookAt, ease);
    this.camDist += (this.targetCamDist - this.camDist) * ease;
    this.camAzimuth += (this.targetCamAzimuth - this.camAzimuth) * ease;
    this.camPolar += (this.targetCamPolar - this.camPolar) * ease;

    this.applyFoldGeometry(this.fold);
    this.brochureSpinGroup.rotation.y = this.brochureRotY;

    // Flotación muy sutil en vista de portada
    if (!this.reducedMotion && this.currentPreset === "cover") {
      this.brochureSpinGroup.position.y = Math.sin(elapsed * 1.4) * 0.028;
    } else {
      this.brochureSpinGroup.position.y += (0 - this.brochureSpinGroup.position.y) * ease;
    }

    if (!this.reducedMotion && this.constellationGroup) {
      this.constellationGroup.rotation.y = elapsed * 0.025;
    }

    this.updateCamera();
    this.renderer.render(this.scene, this.camera);
  }

  getState() {
    return {
      activeFace: this.activeFace,
      preset: this.currentPreset,
      fold: Number(this.fold.toFixed(3)),
      brochureRotY: Number(this.brochureRotY.toFixed(3)),
      camDist: Number(this.camDist.toFixed(3)),
      texturesCount: this.textures.length
    };
  }
}
