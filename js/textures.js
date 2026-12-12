/**
 * Generador de texturas editoriales de alta resolución (1024×1448 px por cara)
 * para las 8 caras del folleto 3D en Three.js + mapa procedural de textura de papel.
 */
import * as THREE from "../vendor/three.module.min.js";
import { METADATA, PANELS, REFERENCES } from "./content.js";

const W = 1024;
const H = 1448;
const PAD = 64;
const CONTENT_W = W - PAD * 2;

const PAPER = "#faf7f0";
const INK = "#1b262c";
const MUTED = "#526067";
const LINE = "#d8d1c2";

const SERIF = 'Georgia, "Times New Roman", serif';
const SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

function createCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  ctx.textBaseline = "top";
  return { canvas, ctx };
}

function drawPaperBase(ctx, accent) {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);

  // Sutil textura de fibra de papel
  ctx.save();
  ctx.fillStyle = "rgba(120, 105, 80, 0.025)";
  for (let i = 0; i < 420; i++) {
    const x = (i * 97) % W;
    const y = (i * 193) % H;
    const w = 12 + (i % 28);
    ctx.fillRect(x, y, w, 1.5);
  }
  ctx.restore();

  // Banda superior fina de color temático
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, W, 16);

  // Marco editorial fino interior
  ctx.strokeStyle = "rgba(27, 38, 44, 0.08)";
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 34, W - 48, H - 60);
}

function drawRoundRect(ctx, x, y, w, h, r, fill, stroke = null, lineWidth = 2) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawParagraph(ctx, text, x, y, maxWidth, lineHeight, font, color = INK) {
  ctx.font = font;
  ctx.fillStyle = color;
  const lines = wrapText(ctx, text, maxWidth);
  for (const line of lines) {
    ctx.fillText(line, x, y);
    y += lineHeight;
  }
  return y;
}

function drawHeader(ctx, panel) {
  let y = 58;
  // Pill eyebrow + número de cara
  ctx.font = `700 18px ${SANS}`;
  ctx.fillStyle = panel.accent;
  ctx.fillText(panel.eyebrow, PAD, y);

  ctx.font = `700 18px ${MONO}`;
  ctx.fillStyle = MUTED;
  const badge = `CARA 0${panel.number} / 08`;
  const bw = ctx.measureText(badge).width;
  ctx.fillText(badge, W - PAD - bw, y);

  y += 32;
  y = drawParagraph(ctx, panel.title, PAD, y, CONTENT_W, 50, `700 40px ${SERIF}`, INK);

  y += 12;
  ctx.fillStyle = panel.accent;
  ctx.fillRect(PAD, y, 92, 5);
  ctx.fillStyle = LINE;
  ctx.fillRect(PAD + 92, y + 2, CONTENT_W - 92, 1.5);
  return y + 24;
}

function drawFooter(ctx, panelNumber, note) {
  const fy = H - 64;
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(PAD, fy - 14);
  ctx.lineTo(W - PAD, fy - 14);
  ctx.stroke();

  ctx.font = `600 16px ${SANS}`;
  ctx.fillStyle = MUTED;
  ctx.fillText(note || "Competencias investigativas · Unidad III · Actividad 7 · IBERO", PAD, fy);

  const pageStr = `0${panelNumber}`;
  ctx.font = `700 18px ${MONO}`;
  ctx.fillStyle = INK;
  const pw = ctx.measureText(pageStr).width;
  ctx.fillText(pageStr, W - PAD - pw, fy - 1);
}

/* ==================== CARA 1: PORTADA ==================== */
function renderCara1() {
  const { canvas, ctx } = createCanvas();
  const panel = PANELS[0];

  // Fondo editorial bicolor (mitad superior esmeralda profundo, mitad inferior papel marfil)
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);

  const grad = ctx.createLinearGradient(0, 0, W, 680);
  grad.addColorStop(0, "#0e2f2c");
  grad.addColorStop(0.65, "#15443f");
  grad.addColorStop(1, "#1e515c");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, 670);

  // Grilla sutil científica en la zona oscura
  ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
  ctx.lineWidth = 1;
  for (let gx = 48; gx < W; gx += 48) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, 670);
    ctx.stroke();
  }
  for (let gy = 48; gy < 670; gy += 48) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }

  // Ilustración geométrica editorial: puente entre ciencia de datos (nodos) y sociedad (ondas)
  ctx.save();
  const nodes = [
    [680, 120], [770, 95], [860, 145], [930, 110],
    [720, 210], [820, 230], [910, 215], [765, 300], [875, 290]
  ];
  ctx.strokeStyle = "rgba(232, 184, 114, 0.35)";
  ctx.lineWidth = 2;
  const edges = [[0,1],[1,2],[2,3],[0,4],[1,5],[2,5],[2,6],[4,5],[5,6],[4,7],[5,7],[5,8],[6,8],[7,8]];
  for (const [a, b] of edges) {
    ctx.beginPath();
    ctx.moveTo(nodes[a][0], nodes[a][1]);
    ctx.lineTo(nodes[b][0], nodes[b][1]);
    ctx.stroke();
  }
  for (const [nx, ny] of nodes) {
    ctx.beginPath();
    ctx.arc(nx, ny, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#e8b872";
    ctx.fill();
  }
  // Arcos de puente hacia la sociedad
  ctx.strokeStyle = "rgba(250, 247, 240, 0.22)";
  ctx.lineWidth = 2.5;
  for (let r = 80; r <= 240; r += 40) {
    ctx.beginPath();
    ctx.arc(820, 670, r, Math.PI, Math.PI * 1.95);
    ctx.stroke();
  }
  ctx.restore();

  // Etiqueta institucional superior
  drawRoundRect(ctx, PAD, 64, 470, 42, 21, "rgba(255,255,255,0.12)", "rgba(232,184,114,0.45)", 1.5);
  ctx.font = `700 17px ${SANS}`;
  ctx.fillStyle = "#f2cfa0";
  ctx.fillText("CORPORACIÓN UNIVERSITARIA IBEROAMERICANA", PAD + 22, 76);

  // Eyebrow
  ctx.font = `600 19px ${MONO}`;
  ctx.fillStyle = "#b7d8d3";
  ctx.fillText("COMPETENCIAS INVESTIGATIVAS · UNIDAD III · ACTIVIDAD 7", PAD, 142);

  // Título principal
  let y = 196;
  y = drawParagraph(ctx, "Divulgación y\npublicación científica", PAD, y, 660, 74, `700 62px ${SERIF}`, "#ffffff");
  // Subtítulo
  y += 18;
  ctx.fillStyle = "#e8b872";
  ctx.fillRect(PAD, y, 110, 6);
  y += 28;
  drawParagraph(ctx, METADATA.subtitle, PAD, y, 760, 38, `400 26px ${SANS}`, "#dbeae7");

  // Banda dorada separadora
  ctx.fillStyle = "#c98838";
  ctx.fillRect(0, 670, W, 10);

  // Mapa de recorrido del folleto
  let my = 716;
  ctx.font = `700 18px ${SANS}`;
  ctx.fillStyle = "#123c38";
  ctx.fillText("RECORRIDO DEL FOLLETO (8 CARAS)", PAD, my);
  my += 36;

  panel.routeMap.forEach((item, idx) => {
    const col = idx < 4 ? 0 : 1;
    const row = idx < 4 ? idx : idx - 4;
    const bx = PAD + col * 462;
    const by = my + row * 72;
    drawRoundRect(ctx, bx, by, 434, 58, 12, "#f2ede2", "#dfd8c8", 1.5);
    drawRoundRect(ctx, bx + 12, by + 11, 44, 36, 8, "#123c38");
    ctx.font = `700 18px ${MONO}`;
    ctx.fillStyle = "#ffffff";
    ctx.fillText(item.n, bx + 22, by + 20);
    ctx.font = `600 18px ${SANS}`;
    ctx.fillStyle = INK;
    ctx.fillText(item.label, bx + 70, by + 20);
  });

  // Tarjeta de créditos y autoría
  const cy = 1044;
  drawRoundRect(ctx, PAD, cy, CONTENT_W, 290, 18, "#ffffff", "#d8d1c2", 2);
  ctx.fillStyle = "#123c38";
  ctx.fillRect(PAD, cy + 28, 8, 234);

  ctx.font = `700 16px ${MONO}`;
  ctx.fillStyle = "#b85d2b";
  ctx.fillText("FICHA ACADÉMICA · ENTREGA INDIVIDUAL", PAD + 34, cy + 28);

  const metaRows = [
    ["Autor:", `${METADATA.author} (${METADATA.modality})`],
    ["Programa:", METADATA.program],
    ["Docente:", METADATA.teacher],
    ["Asignatura:", METADATA.course],
    ["Soporte:", "3 lecturas obligatorias + 7 fuentes complementarias (APA 7)"],
    ["Fecha:", METADATA.date]
  ];
  let ry = cy + 68;
  for (const [k, v] of metaRows) {
    ctx.font = `700 20px ${SANS}`;
    ctx.fillStyle = "#123c38";
    ctx.fillText(k, PAD + 34, ry);
    ctx.font = `400 20px ${SANS}`;
    ctx.fillStyle = INK;
    ctx.fillText(v, PAD + 178, ry);
    ry += 34;
  }

  drawFooter(ctx, 1, "Portada · Folleto digital interactivo en Three.js · IBERO");
  return canvas;
}

/* ==================== CARA 2: ¿EN QUÉ CONSISTE LA DIVULGACIÓN? ==================== */
function renderCara2() {
  const { canvas, ctx } = createCanvas();
  const panel = PANELS[1];
  drawPaperBase(ctx, panel.accent);
  let y = drawHeader(ctx, panel);

  // Lead destacado (altura dinámica para evitar desbordes)
  ctx.font = `600 22px ${SANS}`;
  const leadLines = wrapText(ctx, panel.lead, CONTENT_W - 48);
  const leadH = leadLines.length * 31 + 34;
  drawRoundRect(ctx, PAD, y, CONTENT_W, leadH, 14, panel.accentSoft, "#bed6d0", 1.5);
  drawParagraph(ctx, panel.lead, PAD + 24, y + 18, CONTENT_W - 48, 31, `600 22px ${SANS}`, "#0f312d");
  y += leadH + 20;

  // Diagrama: Espectro de la comunicación científica
  ctx.font = `700 17px ${MONO}`;
  ctx.fillStyle = panel.accent;
  ctx.fillText("ESPECTRO DE LA COMUNICACIÓN CIENTÍFICA", PAD, y);
  y += 28;

  const boxW = 204;
  const gap = 26;
  const colors = ["#123c38", "#25537a", "#b85d2b", "#6e2c44"];
  panel.spectrum.forEach((s, i) => {
    const sx = PAD + i * (boxW + gap);
    drawRoundRect(ctx, sx, y, boxW, 134, 14, "#ffffff", colors[i], 2.5);
    drawRoundRect(ctx, sx + 14, y + 14, 34, 34, 17, colors[i]);
    ctx.font = `700 18px ${MONO}`;
    ctx.fillStyle = "#ffffff";
    ctx.fillText(s.step, sx + 25, y + 22);
    ctx.font = `700 19px ${SANS}`;
    ctx.fillStyle = colors[i];
    ctx.fillText(s.name, sx + 56, y + 21);
    drawParagraph(ctx, s.desc, sx + 14, y + 58, boxW - 28, 22, `400 16px ${SANS}`, INK);

    if (i < 3) {
      ctx.strokeStyle = "#8a959a";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(sx + boxW + 4, y + 66);
      ctx.lineTo(sx + boxW + gap - 6, y + 66);
      ctx.stroke();
      ctx.fillStyle = "#8a959a";
      ctx.beginPath();
      ctx.moveTo(sx + boxW + gap - 2, y + 66);
      ctx.lineTo(sx + boxW + gap - 12, y + 59);
      ctx.lineTo(sx + boxW + gap - 12, y + 73);
      ctx.closePath();
      ctx.fill();
    }
  });
  y += 156;

  // Párrafos argumentativos con citas
  for (const p of panel.paragraphs) {
    y = drawParagraph(ctx, p, PAD, y, CONTENT_W, 28, `400 19.5px ${SANS}`, INK);
    y += 14;
  }

  // Cuadro comparativo: Difusión vs Divulgación
  y += 4;
  ctx.font = `700 18px ${MONO}`;
  ctx.fillStyle = panel.accent;
  ctx.fillText("DIFERENCIA CLAVE: DIFUSIÓN FRENTE A DIVULGACIÓN", PAD, y);
  y += 28;

  const colW = (CONTENT_W - 24) / 2;
  const cols = [
    { data: panel.comparison.left, bg: "#eef4f8", border: "#25537a", titleColor: "#1d4567" },
    { data: panel.comparison.right, bg: "#e8f2ef", border: "#123c38", titleColor: "#0f332f" }
  ];
  const cardH = Math.min(286, H - 90 - y);
  cols.forEach((c, idx) => {
    const cx = PAD + idx * (colW + 24);
    drawRoundRect(ctx, cx, y, colW, cardH, 16, c.bg, c.border, 2);
    ctx.font = `700 22px ${SERIF}`;
    ctx.fillStyle = c.titleColor;
    ctx.fillText(c.data.label, cx + 22, y + 20);
    let py = y + 58;
    for (const pt of c.data.points) {
      ctx.fillStyle = c.border;
      ctx.beginPath();
      ctx.arc(cx + 28, py + 11, 4.5, 0, Math.PI * 2);
      ctx.fill();
      py = drawParagraph(ctx, pt, cx + 44, py, colW - 62, 24, `400 17.5px ${SANS}`, INK);
      py += 10;
    }
  });

  drawFooter(ctx, 2, "Fuentes: Martínez Morales (2008); Olmedo Estrada (2011); Alcíbar (2015); Minciencias (2021)");
  return canvas;
}

/* ==================== CARA 3: CLAVES PARA DIVULGAR ==================== */
function renderCara3() {
  const { canvas, ctx } = createCanvas();
  const panel = PANELS[2];
  drawPaperBase(ctx, panel.accent);
  let y = drawHeader(ctx, panel);

  drawRoundRect(ctx, PAD, y, CONTENT_W, 108, 14, panel.accentSoft, "#e2c2ad", 1.5);
  drawParagraph(ctx, panel.lead, PAD + 24, y + 20, CONTENT_W - 48, 31, `600 21.5px ${SANS}`, "#6b3113");
  y += 128;

  for (const p of panel.paragraphs) {
    y = drawParagraph(ctx, p, PAD, y, CONTENT_W, 28, `400 19.5px ${SANS}`, INK);
    y += 14;
  }

  ctx.font = `700 17px ${MONO}`;
  ctx.fillStyle = panel.accent;
  ctx.fillText("SEIS PILARES PARA UNA DIVULGACIÓN RIGUROSA", PAD, y);
  y += 28;

  const colW = (CONTENT_W - 22) / 2;
  const cardH = 152;
  panel.pillars.forEach((pil, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const px = PAD + col * (colW + 22);
    const py = y + row * (cardH + 16);
    drawRoundRect(ctx, px, py, colW, cardH, 14, "#ffffff", "#ded6c7", 1.5);
    ctx.fillStyle = panel.accent;
    ctx.fillRect(px, py + 18, 6, cardH - 36);

    ctx.font = `700 16px ${MONO}`;
    ctx.fillStyle = panel.accent;
    ctx.fillText(`PILAR ${pil.code}`, px + 22, py + 16);

    ctx.font = `700 21px ${SERIF}`;
    ctx.fillStyle = INK;
    ctx.fillText(pil.title, px + 22, py + 40);

    drawParagraph(ctx, pil.desc, px + 22, py + 72, colW - 38, 24, `400 17px ${SANS}`, MUTED);
  });

  y += 3 * (cardH + 16) + 12;

  // Caso aplicado a Ingeniería en Ciencias de Datos
  const boxH = Math.min(168, H - 86 - y);
  drawRoundRect(ctx, PAD, y, CONTENT_W, boxH, 16, "#123c38");
  ctx.font = `700 16px ${MONO}`;
  ctx.fillStyle = "#f2cfa0";
  ctx.fillText(panel.appliedCase.label.toUpperCase(), PAD + 26, y + 20);
  drawParagraph(ctx, panel.appliedCase.text, PAD + 26, y + 50, CONTENT_W - 52, 28, `400 19px ${SANS}`, "#f6f4ee");

  drawFooter(ctx, 3, "Fuentes: Olmedo Estrada (2011); Martínez Morales (2008); Alcíbar (2015); UNESCO (2021)");
  return canvas;
}

/* ==================== CARA 4: ÉTICA Y DIVULGACIÓN ==================== */
function renderCara4() {
  const { canvas, ctx } = createCanvas();
  const panel = PANELS[3];
  drawPaperBase(ctx, panel.accent);
  let y = drawHeader(ctx, panel);

  drawRoundRect(ctx, PAD, y, CONTENT_W, 108, 14, panel.accentSoft, "#d9b4c1", 1.5);
  drawParagraph(ctx, panel.lead, PAD + 24, y + 20, CONTENT_W - 48, 31, `600 21.5px ${SANS}`, "#541e32");
  y += 126;

  for (const p of panel.paragraphs) {
    y = drawParagraph(ctx, p, PAD, y, CONTENT_W, 28, `400 19px ${SANS}`, INK);
    y += 12;
  }

  // Diagrama: Triángulo Ético de la Comunicación Científica
  ctx.font = `700 17px ${MONO}`;
  ctx.fillStyle = panel.accent;
  ctx.fillText("TRIÁNGULO ÉTICO DE LA COMUNICACIÓN CIENTÍFICA", PAD, y);
  y += 26;

  const diagH = 326;
  drawRoundRect(ctx, PAD, y, CONTENT_W, diagH, 16, "#ffffff", "#ded6c7", 1.5);

  const cx = W / 2;
  const topY = y + 56;
  const botY = y + 244;
  const leftX = PAD + 185;
  const rightX = W - PAD - 185;

  // Líneas del triángulo
  ctx.save();
  ctx.strokeStyle = panel.accent;
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.moveTo(cx, topY + 46);
  ctx.lineTo(leftX + 35, botY - 12);
  ctx.lineTo(rightX - 35, botY - 12);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  // Sello central
  drawRoundRect(ctx, cx - 102, y + 140, 204, 46, 23, panel.accent);
  ctx.font = `700 16.5px ${SANS}`;
  ctx.fillStyle = "#ffffff";
  const cenTxt = "CONFIANZA PÚBLICA";
  ctx.fillText(cenTxt, cx - ctx.measureText(cenTxt).width / 2, y + 155);

  // 3 vértices descriptivos (con espacio holgado para 3 líneas)
  const verts = [
    { x: cx - 220, y: y + 14, w: 440, h: 108, data: panel.ethicsTriangle[0] },
    { x: PAD + 20, y: y + 204, w: 416, h: 106, data: panel.ethicsTriangle[1] },
    { x: W - PAD - 436, y: y + 204, w: 416, h: 106, data: panel.ethicsTriangle[2] }
  ];
  verts.forEach((v) => {
    drawRoundRect(ctx, v.x, v.y, v.w, v.h, 12, panel.accentSoft, panel.accent, 1.5);
    ctx.font = `700 18px ${SERIF}`;
    ctx.fillStyle = panel.accent;
    ctx.fillText(v.data.vertex, v.x + 16, v.y + 12);
    drawParagraph(ctx, v.data.desc, v.x + 16, v.y + 38, v.w - 32, 20, `400 15px ${SANS}`, INK);
  });

  y += diagH + 18;

  // Bloque de alertas éticas
  const alertH = Math.min(248, H - 84 - y);
  drawRoundRect(ctx, PAD, y, CONTENT_W, alertH, 16, "#2c1720");
  ctx.font = `700 16.5px ${MONO}`;
  ctx.fillStyle = "#f2b8c6";
  ctx.fillText("RIESGOS ÉTICOS QUE DEBEN EVITARSE", PAD + 24, y + 16);

  let ry = y + 46;
  for (const flag of panel.redFlags) {
    ctx.fillStyle = "#e88b9f";
    ctx.fillRect(PAD + 24, ry + 6, 9, 9);
    ry = drawParagraph(ctx, flag, PAD + 44, ry, CONTENT_W - 68, 21, `400 16px ${SANS}`, "#f7f2f4");
    ry += 7;
  }

  drawFooter(ctx, 4, "Fuentes: Martínez Morales (2008); Espinoza (2019); Minciencias (2021); UNESCO (2021)");
  return canvas;
}

/* ==================== CARA 5: PUBLICACIÓN CIENTÍFICA ==================== */
function renderCara5() {
  const { canvas, ctx } = createCanvas();
  const panel = PANELS[4];
  drawPaperBase(ctx, panel.accent);
  let y = drawHeader(ctx, panel);

  for (const p of panel.paragraphs) {
    y = drawParagraph(ctx, p, PAD, y, CONTENT_W, 27, `400 18.5px ${SANS}`, INK);
    y += 12;
  }

  // Diagrama de flujo editorial de 6 etapas
  ctx.font = `700 17px ${MONO}`;
  ctx.fillStyle = panel.accent;
  ctx.fillText("CICLO EDITORIAL DE UNA PUBLICACIÓN CIENTÍFICA", PAD, y);
  y += 28;

  const colW = (CONTENT_W - 26) / 2;
  const boxH = 148;
  panel.workflow.forEach((step, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const sx = PAD + col * (colW + 26);
    const sy = y + row * (boxH + 16);
    drawRoundRect(ctx, sx, sy, colW, boxH, 14, "#ffffff", "#c8d6d2", 2);
    drawRoundRect(ctx, sx + 16, sy + 16, 46, 34, 8, panel.accent);
    ctx.font = `700 18px ${MONO}`;
    ctx.fillStyle = "#ffffff";
    ctx.fillText(step.step, sx + 27, sy + 24);

    ctx.font = `700 20px ${SERIF}`;
    ctx.fillStyle = "#0e312d";
    ctx.fillText(step.title, sx + 74, sy + 22);

    drawParagraph(ctx, step.desc, sx + 16, sy + 62, colW - 32, 23, `400 16.5px ${SANS}`, INK);
  });

  y += 3 * (boxH + 16) + 12;

  // Alerta contra editoriales depredadoras
  const ah = Math.min(156, H - 84 - y);
  drawRoundRect(ctx, PAD, y, CONTENT_W, ah, 16, "#fdf1ea", "#b85d2b", 2.5);
  ctx.font = `700 18px ${MONO}`;
  ctx.fillStyle = "#9c4719";
  ctx.fillText(`⚠  ${panel.predatoryAlert.title.toUpperCase()}`, PAD + 24, y + 20);
  drawParagraph(ctx, panel.predatoryAlert.text, PAD + 24, y + 52, CONTENT_W - 48, 26, `400 18.5px ${SANS}`, "#3d2214");

  drawFooter(ctx, 5, "Fuentes: Espinoza (2019); APA (2020); UNESCO (2021); Wilkinson et al. (2016)");
  return canvas;
}

/* ==================== CARA 6: PORTALES Y REVISTAS (CIENCIA DE DATOS) ==================== */
function renderCara6() {
  const { canvas, ctx } = createCanvas();
  const panel = PANELS[5];
  drawPaperBase(ctx, panel.accent);
  let y = drawHeader(ctx, panel);

  y = drawParagraph(ctx, panel.paragraphs[0], PAD, y, CONTENT_W, 25, `400 17.5px ${SANS}`, INK);
  y += 14;

  // Dos columnas de portales (encabezados con ajuste seguro dentro de cada caja)
  const colW = (CONTENT_W - 22) / 2;
  const portalH = 344;
  const shortGroupTitles = ["ECOSISTEMA INSTITUCIONAL IBERO", "PORTALES GLOBALES · CIENCIA DE DATOS"];
  panel.portals.forEach((grp, idx) => {
    const gx = PAD + idx * (colW + 22);
    drawRoundRect(ctx, gx, y, colW, portalH, 16, idx === 0 ? "#e8f0f7" : "#f4f1ea", "#c3d2e0", 1.5);
    ctx.font = `700 15px ${MONO}`;
    ctx.fillStyle = panel.accent;
    ctx.fillText(shortGroupTitles[idx], gx + 18, y + 16);

    let py = y + 44;
    for (const item of grp.items) {
      ctx.font = `700 16.5px ${SANS}`;
      ctx.fillStyle = "#12304a";
      ctx.fillText(`▸ ${item.name}`, gx + 18, py);
      py += 21;
      py = drawParagraph(ctx, item.desc, gx + 32, py, colW - 46, 19.5, `400 14.5px ${SANS}`, MUTED);
      py += 9;
    }
  });
  y += portalH + 18;

  // Tabla de las 6 revistas reconocidas (4 internacionales Q1 + 2 colombianas Publindex/Scopus)
  ctx.font = `700 16.5px ${MONO}`;
  ctx.fillStyle = panel.accent;
  ctx.fillText("REVISTAS RECONOCIDAS EN INGENIERÍA EN CIENCIAS DE DATOS", PAD, y);
  y += 26;

  const rowH = 82;
  panel.journals.forEach((j, idx) => {
    const ry = y + idx * (rowH + 7);
    if (ry + rowH > H - 74) return;
    const isCol = j.scope.startsWith("Colombia");
    drawRoundRect(ctx, PAD, ry, CONTENT_W, rowH, 11, "#ffffff", isCol ? "#c98838" : "#c4d4e3", 1.5);
    ctx.fillStyle = isCol ? "#b85d2b" : panel.accent;
    ctx.fillRect(PAD, ry + 12, 6, rowH - 24);

    ctx.font = `700 18px ${SERIF}`;
    ctx.fillStyle = INK;
    ctx.fillText(j.name, PAD + 20, ry + 10);

    // Badge de alcance
    ctx.font = `700 13.5px ${MONO}`;
    ctx.fillStyle = isCol ? "#9c4719" : panel.accent;
    ctx.fillText(j.scope, PAD + 20, ry + 34);

    ctx.font = `400 15px ${SANS}`;
    ctx.fillStyle = MUTED;
    ctx.fillText(j.focus, PAD + 20, ry + 56);
  });

  drawFooter(ctx, 6, "Consulta Biblioteca IBERO (s. f.-a; s. f.-b) · Campo: Ingeniería en Ciencias de Datos");
  return canvas;
}

/* ==================== CARA 7: BASES DE DATOS IBERO ==================== */
function renderCara7() {
  const { canvas, ctx } = createCanvas();
  const panel = PANELS[6];
  drawPaperBase(ctx, panel.accent);
  let y = drawHeader(ctx, panel);

  // Panel superior con gráfico de dona + resumen verificado
  const topH = 226;
  drawRoundRect(ctx, PAD, y, CONTENT_W, topH, 16, "#ffffff", "#c8d6e3", 1.5);

  // Donut chart
  const dcx = PAD + 124;
  const dcy = y + 114;
  const rOut = 84;
  const rIn = 50;
  let startA = -Math.PI / 2;
  for (const seg of panel.stats.breakdown) {
    const sweep = (seg.count / panel.stats.total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(dcx, dcy);
    ctx.arc(dcx, dcy, rOut, startA, startA + sweep);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();
    startA += sweep;
  }
  ctx.beginPath();
  ctx.arc(dcx, dcy, rIn, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  ctx.font = `700 34px ${SERIF}`;
  ctx.fillStyle = INK;
  const tStr = String(panel.stats.total);
  ctx.fillText(tStr, dcx - ctx.measureText(tStr).width / 2, dcy - 24);
  ctx.font = `700 13px ${MONO}`;
  ctx.fillStyle = MUTED;
  const subStr = "RECURSOS";
  ctx.fillText(subStr, dcx - ctx.measureText(subStr).width / 2, dcy + 14);

  // Leyenda del gráfico
  let ly = y + 26;
  ctx.font = `700 16px ${MONO}`;
  ctx.fillStyle = panel.accent;
  ctx.fillText("CATÁLOGO VERIFICADO (BASEDATOS.IBERO.EDU.CO)", PAD + 246, ly);
  ly += 30;
  for (const seg of panel.stats.breakdown) {
    drawRoundRect(ctx, PAD + 246, ly + 3, 18, 18, 4, seg.color);
    ctx.font = `700 17px ${MONO}`;
    ctx.fillStyle = INK;
    ctx.fillText(String(seg.count).padStart(2, "0"), PAD + 274, ly + 2);
    ctx.font = `400 17px ${SANS}`;
    ctx.fillStyle = INK;
    ctx.fillText(seg.label, PAD + 310, ly + 2);
    ly += 33;
  }
  ctx.font = `600 15px ${SANS}`;
  ctx.fillStyle = MUTED;
  ctx.fillText("Total oficial: 69 recursos suscritos + 25 de acceso libre (IBERO, s. f.-b).", PAD + 246, y + 188);

  y += topH + 22;

  // 6 Bases especializadas de la Facultad de Ingeniería
  ctx.font = `700 17px ${MONO}`;
  ctx.fillStyle = "#123c38";
  ctx.fillText("SEIS BASES SUSCRITAS DE LA FACULTAD DE INGENIERÍA", PAD, y);
  y += 28;

  const colW = (CONTENT_W - 20) / 2;
  const dbH = 122;
  const ingDbs = panel.databases.slice(0, 6);
  ingDbs.forEach((db, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const dx = PAD + col * (colW + 20);
    const dy = y + row * (dbH + 14);
    drawRoundRect(ctx, dx, dy, colW, dbH, 12, "#f0f6f4", "#b8d2cb", 1.5);
    ctx.font = `700 17.5px ${SANS}`;
    ctx.fillStyle = "#123c38";
    ctx.fillText(db.name, dx + 16, dy + 14);
    drawParagraph(ctx, db.desc, dx + 16, dy + 42, colW - 32, 22, `400 15.5px ${SANS}`, INK);
  });

  y += 3 * (dbH + 14) + 12;

  // Índices bibliométricos, multidisciplinarias y acceso abierto
  ctx.font = `700 17px ${MONO}`;
  ctx.fillStyle = panel.accent;
  ctx.fillText("ÍNDICES BIBLIOMÉTRICOS, MULTIDISCIPLINARIAS Y ACCESO ABIERTO", PAD, y);
  y += 28;

  const otherCards = [
    {
      title: "Índices de impacto (Suscripción)",
      accent: "#b85d2b",
      body: "Scopus y Web of Science (WoS): análisis bibliométrico, factor de impacto, cuartiles SJR y seguimiento de citas."
    },
    {
      title: "Multidisciplinarias y libros (Suscripción)",
      accent: "#25537a",
      body: "Academic Search Premier (EBSCO), Academic OneFile (Gale), Dialnet Plus, JSTOR, Emerald, e-Libro y e-Books 7/24."
    },
    {
      title: "Acceso libre y servicios IBERO",
      accent: "#6e2c44",
      body: "OpenAlex, BASE, DOAJ, SciELO, Redalyc, Latindex, La Referencia + EndNote, reportes bibliométricos y formación APA (IBERO, s. f.-a)."
    }
  ];
  const oH = 92;
  otherCards.forEach((oc, idx) => {
    const oy = y + idx * (oH + 12);
    if (oy + oH > H - 80) return;
    drawRoundRect(ctx, PAD, oy, CONTENT_W, oH, 12, "#ffffff", "#d8d1c2", 1.5);
    ctx.fillStyle = oc.accent;
    ctx.fillRect(PAD, oy + 12, 6, oH - 24);
    ctx.font = `700 18px ${SERIF}`;
    ctx.fillStyle = oc.accent;
    ctx.fillText(oc.title, PAD + 22, oy + 12);
    drawParagraph(ctx, oc.body, PAD + 22, oy + 38, CONTENT_W - 40, 22, `400 16px ${SANS}`, INK);
  });

  drawFooter(ctx, 7, "Catálogo verificado: https://basedatos.ibero.edu.co/subjects/databases.php");
  return canvas;
}

/* ==================== CARA 8: ANEXO REFERENCIAS APA 7 ==================== */
function drawRichAPAEntry(ctx, segments, x, y, maxWidth, indent, fontSize, lineHeight) {
  // Tokenize segments into styled words while preserving spaces
  const tokens = [];
  for (const seg of segments) {
    const parts = seg.text.split(/(\s+)/);
    for (const part of parts) {
      if (!part) continue;
      tokens.push({
        text: part,
        italic: Boolean(seg.italic),
        isUrl: Boolean(seg.url)
      });
    }
  }

  let lineIndex = 0;
  let curX = x;
  let curY = y;

  for (const tok of tokens) {
    const isSpace = /^\s+$/.test(tok.text);
    const font = `${tok.italic ? "italic" : "normal"} 400 ${fontSize}px ${SERIF}`;
    ctx.font = font;
    const w = ctx.measureText(tok.text).width;
    const lineStart = lineIndex === 0 ? x : x + indent;
    const maxRight = x + maxWidth;

    if (!isSpace && curX > lineStart && curX + w > maxRight) {
      lineIndex++;
      curX = x + indent;
      curY += lineHeight;
    }
    if (isSpace && curX === lineStart) continue;

    ctx.fillStyle = tok.isUrl ? "#1c4d73" : INK;
    ctx.fillText(tok.text, curX, curY);
    curX += w;
  }
  return curY + lineHeight;
}

function renderCara8() {
  const { canvas, ctx } = createCanvas();
  const panel = PANELS[7];
  drawPaperBase(ctx, panel.accent);
  let y = drawHeader(ctx, panel);

  ctx.font = `400 16.5px ${SANS}`;
  y = drawParagraph(ctx, panel.lead, PAD, y, CONTENT_W, 23, `400 16.5px ${SANS}`, MUTED);
  y += 14;

  // Render de las 10 referencias con sangría francesa auténtica
  for (const ref of REFERENCES) {
    y = drawRichAPAEntry(ctx, ref.segments, PAD, y, CONTENT_W, 38, 17, 23);
    y += 11;
  }

  // Colofón de contraportada
  const colY = Math.max(y + 10, H - 188);
  drawRoundRect(ctx, PAD, colY, CONTENT_W, 96, 14, "#123c38");
  ctx.font = `700 15px ${MONO}`;
  ctx.fillStyle = "#f2cfa0";
  ctx.fillText("CONTRAPORTADA · AUTORÍA Y VERIFICACIÓN", PAD + 22, colY + 16);
  drawParagraph(
    ctx,
    `${METADATA.author} · ${METADATA.program} · ${METADATA.institution}. Docente: ${METADATA.teacher}. Correspondencia 1:1 entre citas en texto y referencias APA 7.ª ed.`,
    PAD + 22,
    colY + 42,
    CONTENT_W - 44,
    22,
    `400 15.5px ${SANS}`,
    "#e6f0ee"
  );

  drawFooter(ctx, 8, "Anexo: Referencias consultadas bajo Normas APA 7.ª edición");
  return canvas;
}

export function createPaperRoughnessTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#c8c8c8";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3000; i++) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    const v = 185 + ((i * 29) % 45);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 4);
  return tex;
}

export function buildAllPanelTextures(maxAnisotropy = 8) {
  const builders = [
    renderCara1,
    renderCara2,
    renderCara3,
    renderCara4,
    renderCara5,
    renderCara6,
    renderCara7,
    renderCara8
  ];

  return builders.map((fn) => {
    const canvas = fn();
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAnisotropy;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  });
}
