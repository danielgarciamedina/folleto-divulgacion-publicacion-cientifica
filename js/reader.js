/**
 * Renderizador editorial accesible en HTML/SVG sincronizado con el folleto 3D.
 * Incluye vista de panel individual (drawer lateral), vista completa de lectura,
 * anexo normativo APA 7.ª edición con sangría francesa, filtro interactivo de bases IBERO
 * y lista de autoverificación ética para publicación científica.
 */
import { METADATA, PANELS, REFERENCES } from "./content.js";

function esc(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderAPASegmentsHTML(segments) {
  return segments
    .map((seg) => {
      const safe = esc(seg.text);
      if (seg.url) {
        return `<a href="${esc(seg.url)}" target="_blank" rel="noopener noreferrer" class="apa-link">${safe}</a>`;
      }
      if (seg.italic) {
        return `<em>${safe}</em>`;
      }
      return safe;
    })
    .join("");
}

export function renderAPAPlainText(segments) {
  return segments.map((s) => s.text).join("");
}

function renderSpectrumSVG(spectrum) {
  const colors = ["#123c38", "#25537a", "#b85d2b", "#6e2c44"];
  const boxes = spectrum
    .map((s, i) => {
      const x = 10 + i * 195;
      const arrow =
        i < 3
          ? `<line x1="${x + 172}" y1="58" x2="${x + 190}" y2="58" stroke="#6f7c82" stroke-width="2.5"/><polygon points="${x + 193},58 ${x + 185},53 ${x + 185},63" fill="#6f7c82"/>`
          : "";
      return `
        <rect x="${x}" y="12" width="170" height="92" rx="12" fill="#ffffff" stroke="${colors[i]}" stroke-width="2"/>
        <circle cx="${x + 26}" cy="36" r="13" fill="${colors[i]}"/>
        <text x="${x + 26}" y="41" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="ui-monospace, monospace">${esc(s.step)}</text>
        <text x="${x + 48}" y="41" fill="${colors[i]}" font-size="14" font-weight="700" font-family="system-ui, sans-serif">${esc(s.name)}</text>
        <foreignObject x="${x + 12}" y="54" width="146" height="44">
          <div xmlns="http://www.w3.org/1999/xhtml" style="font: 12px/1.3 system-ui, sans-serif; color:#2b363c;">${esc(s.desc)}</div>
        </foreignObject>
        ${arrow}
      `;
    })
    .join("");
  return `<svg class="inline-diagram" viewBox="0 0 780 116" role="img" aria-label="Espectro de la comunicación científica: Investigación, Difusión, Divulgación y Apropiación social">${boxes}</svg>`;
}

function renderEthicsTriangleSVG() {
  return `
    <svg class="inline-diagram" viewBox="0 0 720 220" role="img" aria-label="Triángulo ético de la comunicación científica: Veracidad y rigor, Transparencia y Responsabilidad social">
      <polygon points="360,34 150,184 570,184" fill="#f4e6eb" fill-opacity="0.5" stroke="#6e2c44" stroke-width="2.5" stroke-dasharray="7 5"/>
      <rect x="268" y="106" width="184" height="36" rx="18" fill="#6e2c44"/>
      <text x="360" y="129" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="system-ui, sans-serif">CONFIANZA PÚBLICA</text>
      <rect x="245" y="10" width="230" height="42" rx="10" fill="#ffffff" stroke="#6e2c44" stroke-width="1.8"/>
      <text x="360" y="36" text-anchor="middle" fill="#6e2c44" font-size="14" font-weight="700" font-family="Georgia, serif">Veracidad y rigor</text>
      <rect x="30" y="164" width="230" height="42" rx="10" fill="#ffffff" stroke="#6e2c44" stroke-width="1.8"/>
      <text x="145" y="190" text-anchor="middle" fill="#6e2c44" font-size="14" font-weight="700" font-family="Georgia, serif">Transparencia y apertura</text>
      <rect x="460" y="164" width="230" height="42" rx="10" fill="#ffffff" stroke="#6e2c44" stroke-width="1.8"/>
      <text x="575" y="190" text-anchor="middle" fill="#6e2c44" font-size="14" font-weight="700" font-family="Georgia, serif">Responsabilidad social</text>
    </svg>
  `;
}

function renderDonutSVG(stats) {
  const r = 64;
  const cx = 86;
  const cy = 86;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const arcs = stats.breakdown
    .map((seg) => {
      const frac = seg.count / stats.total;
      const dash = frac * circ;
      const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="24" stroke-dasharray="${dash.toFixed(2)} ${(circ - dash).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>`;
      offset += dash;
      return el;
    })
    .join("");

  const legend = stats.breakdown
    .map(
      (seg) => `
      <li>
        <span class="swatch" style="background:${seg.color}"></span>
        <strong>${String(seg.count).padStart(2, "0")}</strong>
        <span>${esc(seg.label)}</span>
      </li>`
    )
    .join("");

  return `
    <div class="ibero-stats-box">
      <svg width="172" height="172" viewBox="0 0 172 172" role="img" aria-label="Distribución de los 94 recursos electrónicos de la Biblioteca IBERO">
        ${arcs}
        <text x="${cx}" y="${cy - 2}" text-anchor="middle" fill="#1b262c" font-size="28" font-weight="700" font-family="Georgia, serif">${stats.total}</text>
        <text x="${cx}" y="${cy + 18}" text-anchor="middle" fill="#526067" font-size="11" font-weight="700" font-family="ui-monospace, monospace">RECURSOS</text>
      </svg>
      <ul class="stats-legend">${legend}</ul>
    </div>
  `;
}

export function renderPanelBodyHTML(panel, options = {}) {
  const { interactive = false } = options;
  const num = panel.number;

  if (num === 1) {
    return `
      <div class="cover-reader-banner">
        <p class="eyebrow-light">${esc(METADATA.institution)}</p>
        <h3>${esc(METADATA.title)}</h3>
        <p class="subtitle-light">${esc(METADATA.subtitle)}</p>
        <dl class="meta-grid">
          <div><dt>Autor</dt><dd>${esc(METADATA.author)} (${esc(METADATA.modality)})</dd></div>
          <div><dt>Programa</dt><dd>${esc(METADATA.program)}</dd></div>
          <div><dt>Asignatura</dt><dd>${esc(METADATA.course)}</dd></div>
          <div><dt>Docente</dt><dd>${esc(METADATA.teacher)}</dd></div>
          <div><dt>Unidad y actividad</dt><dd>${esc(METADATA.unit)} · ${esc(METADATA.activity)}</dd></div>
          <div><dt>Fecha</dt><dd>${esc(METADATA.date)}</dd></div>
        </dl>
        <p class="live-link-line">Versión interactiva 3D en línea: <a href="${esc(METADATA.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(METADATA.liveUrl)}</a></p>
      </div>
      <div class="route-list-grid">
        ${panel.routeMap
          .map(
            (r) =>
              `<button type="button" class="route-chip" data-jump-face="${Number(r.n)}"><span>${esc(r.n)}</span>${esc(r.label)}</button>`
          )
          .join("")}
      </div>
    `;
  }

  if (num === 2) {
    return `
      <p class="panel-lead">${esc(panel.lead)}</p>
      ${renderSpectrumSVG(panel.spectrum)}
      ${panel.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      <div class="compare-grid">
        <div class="compare-card left">
          <h4>${esc(panel.comparison.left.label)}</h4>
          <ul>${panel.comparison.left.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
        </div>
        <div class="compare-card right">
          <h4>${esc(panel.comparison.right.label)}</h4>
          <ul>${panel.comparison.right.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
        </div>
      </div>
    `;
  }

  if (num === 3) {
    return `
      <p class="panel-lead">${esc(panel.lead)}</p>
      ${panel.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      <div class="pillars-grid">
        ${panel.pillars
          .map(
            (pil) => `
          <div class="pillar-card">
            <span class="pillar-code">Pilar ${esc(pil.code)}</span>
            <h4>${esc(pil.title)}</h4>
            <p>${esc(pil.desc)}</p>
          </div>`
          )
          .join("")}
      </div>
      <aside class="applied-callout">
        <span class="callout-tag">${esc(panel.appliedCase.label)}</span>
        <p>${esc(panel.appliedCase.text)}</p>
      </aside>
    `;
  }

  if (num === 4) {
    return `
      <p class="panel-lead">${esc(panel.lead)}</p>
      ${panel.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      ${renderEthicsTriangleSVG()}
      <div class="ethics-vertices">
        ${panel.ethicsTriangle
          .map(
            (v) => `
          <div class="vertex-card">
            <h4>${esc(v.vertex)}</h4>
            <p>${esc(v.desc)}</p>
          </div>`
          )
          .join("")}
      </div>
      <aside class="alert-box dark-plum">
        <h4>Riesgos éticos que deben evitarse</h4>
        <ul>${panel.redFlags.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      </aside>
    `;
  }

  if (num === 5) {
    const checklistHTML = interactive
      ? `
      <div class="interactive-checklist" data-checklist>
        <h4>Autoverificación ética antes de postular un artículo</h4>
        <p class="small-note">Basada en Espinoza (2019), APA (2020) y Wilkinson et al. (2016).</p>
        <label><input type="checkbox"> Verifiqué indexación real de la revista y descarté indicios de editorial depredadora.</label>
        <label><input type="checkbox"> Todos los autores cumplen contribución intelectual sustancial (sin autoría honoraria ni fantasma).</label>
        <label><input type="checkbox"> Comprobé originalidad, citación APA 7 y ausencia de plagio o autoplagio.</label>
        <label><input type="checkbox"> Declaré fuentes de financiación, posibles conflictos de intereses y aval de Comité de Ética.</label>
        <label><input type="checkbox"> Documenté código y datos bajo principios FAIR para garantizar reproducibilidad.</label>
        <p class="checklist-status" aria-live="polite">0 de 5 criterios verificados.</p>
      </div>`
      : "";

    return `
      <p class="panel-lead">${esc(panel.lead)}</p>
      ${panel.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      <div class="workflow-grid">
        ${panel.workflow
          .map(
            (w) => `
          <div class="workflow-step">
            <span class="step-badge">${esc(w.step)}</span>
            <div>
              <h4>${esc(w.title)}</h4>
              <p>${esc(w.desc)}</p>
            </div>
          </div>`
          )
          .join("")}
      </div>
      <aside class="alert-box warn-terracotta">
        <h4>${esc(panel.predatoryAlert.title)}</h4>
        <p>${esc(panel.predatoryAlert.text)}</p>
      </aside>
      ${checklistHTML}
    `;
  }

  if (num === 6) {
    return `
      <p class="panel-lead">${esc(panel.lead)}</p>
      ${panel.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      <div class="portals-grid">
        ${panel.portals
          .map(
            (grp) => `
          <div class="portal-group">
            <h4>${esc(grp.group)}</h4>
            <ul>
              ${grp.items
                .map(
                  (it) => `
                <li>
                  <a href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${esc(it.name)} ↗</a>
                  <span>${esc(it.desc)}</span>
                </li>`
                )
                .join("")}
            </ul>
          </div>`
          )
          .join("")}
      </div>
      <h4 class="sub-heading">Revistas reconocidas para publicar en Ingeniería en Ciencias de Datos</h4>
      <div class="table-scroll">
        <table class="academic-table">
          <thead>
            <tr>
              <th>Revista científica</th>
              <th>Alcance e indexación</th>
              <th>Línea temática principal</th>
            </tr>
          </thead>
          <tbody>
            ${panel.journals
              .map(
                (j) => `
              <tr>
                <td><a href="${esc(j.url)}" target="_blank" rel="noopener noreferrer"><strong>${esc(j.name)}</strong> ↗</a></td>
                <td><span class="scope-pill ${j.scope.startsWith("Colombia") ? "col" : "intl"}">${esc(j.scope)}</span></td>
                <td>${esc(j.focus)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  if (num === 7) {
    const filterBar = interactive
      ? `
      <div class="db-filter-bar" role="group" aria-label="Filtrar bases de datos de Biblioteca IBERO">
        <button type="button" class="db-filter active" data-db-filter="all" aria-pressed="true">Todas (12 destacadas)</button>
        <button type="button" class="db-filter" data-db-filter="Ingeniería" aria-pressed="false">Ingeniería (6)</button>
        <button type="button" class="db-filter" data-db-filter="Bibliométrica" aria-pressed="false">Bibliométricas (2)</button>
        <button type="button" class="db-filter" data-db-filter="Multidisciplinaria" aria-pressed="false">Multidisciplinarias (3)</button>
        <button type="button" class="db-filter" data-db-filter="Acceso abierto" aria-pressed="false">Acceso abierto</button>
      </div>`
      : "";

    return `
      <p class="panel-lead">${esc(panel.lead)}</p>
      ${renderDonutSVG(panel.stats)}
      ${panel.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      ${filterBar}
      <div class="db-grid" data-db-grid>
        ${panel.databases
          .map(
            (db) => `
          <article class="db-card" data-db-cat="${esc(db.category)}">
            <div class="db-card-head">
              <h4>${esc(db.name)}</h4>
              <span class="db-tag">${esc(db.category)}</span>
            </div>
            <p class="db-access">${esc(db.access)}</p>
            <p>${esc(db.desc)}</p>
          </article>`
          )
          .join("")}
      </div>
      <p class="source-footnote">Directorio verificado en línea: <a href="https://basedatos.ibero.edu.co/subjects/databases.php" target="_blank" rel="noopener noreferrer">https://basedatos.ibero.edu.co/subjects/databases.php</a> (69 recursos suscritos y 25 de acceso libre).</p>
    `;
  }

  if (num === 8) {
    return `
      <p class="panel-lead">${esc(panel.lead)}</p>
      <div class="apa-toolbar">
        <span class="apa-badge">Normas APA · 7.ª edición vigente · Sangría francesa</span>
        <button type="button" class="copy-apa-btn" data-copy-apa>Copiar referencias</button>
      </div>
      <ol class="apa-reference-list">
        ${REFERENCES.map(
          (ref) => `
          <li id="${esc(ref.id)}" class="apa-entry">
            ${renderAPASegmentsHTML(ref.segments)}
            <span class="ref-origin-tag">${esc(ref.type)}</span>
          </li>`
        ).join("")}
      </ol>
      <p class="source-footnote">${esc(panel.note)}</p>
    `;
  }

  return "";
}

export function renderFullReadingView(container) {
  container.innerHTML = PANELS.map(
    (panel) => `
    <section class="reading-card" id="lectura-${esc(panel.id)}" style="--panel-accent:${panel.accent}">
      <header class="reading-card-head">
        <div>
          <p class="card-eyebrow">${esc(panel.eyebrow)}</p>
          <h2>${esc(panel.title)}</h2>
        </div>
        <div class="card-head-actions">
          <span class="face-pill">Cara 0${panel.number} / 08</span>
          <button type="button" class="btn-view-3d" data-open-3d-face="${panel.number}">Ver en 3D ↗</button>
        </div>
      </header>
      <div class="reading-card-body">
        ${renderPanelBodyHTML(panel, { interactive: true })}
      </div>
    </section>`
  ).join("");
}

export function renderAPAAnnexView(container) {
  const panel8 = PANELS[7];
  container.innerHTML = `
    <section class="reading-card apa-annex-standalone" style="--panel-accent:${panel8.accent}">
      <header class="reading-card-head">
        <div>
          <p class="card-eyebrow">ANEXO DOCUMENTAL · NORMAS APA 7.ª EDICIÓN</p>
          <h2>Referencias bibliográficas consultadas</h2>
        </div>
        <span class="face-pill">10 fuentes verificadas</span>
      </header>
      <div class="reading-card-body">
        ${renderPanelBodyHTML(panel8, { interactive: true })}
        <div class="apa-audit-box">
          <h3>Verificación de correspondencia y rigor bibliográfico</h3>
          <ul>
            <li><strong>Lecturas obligatorias del módulo (3):</strong> Espinoza (2019), Martínez Morales (2008) y Olmedo Estrada (2011).</li>
            <li><strong>Material complementario verificado (5):</strong> Alcíbar (2015), American Psychological Association (2020), Minciencias (2021), UNESCO (2021) y Wilkinson et al. (2016).</li>
            <li><strong>Consulta institucional Biblioteca IBERO (2):</strong> Corporación Universitaria Iberoamericana (s. f.-a) y Corporación Universitaria Iberoamericana (s. f.-b).</li>
            <li><strong>Control de formato APA 7:</strong> orden alfabético estricto, sangría francesa, títulos de revistas y volúmenes en cursiva, rangos con semirraya (–), desambiguación <em>s. f.-a / s. f.-b</em>, regla de 21+ autores en Wilkinson et al. (2016) y DOI verificados mediante Crossref.</li>
          </ul>
        </div>
      </div>
    </section>
  `;
}

export function bindInteractiveWidgets(root, onJumpFace) {
  // Botones de salto a cara
  root.querySelectorAll("[data-jump-face], [data-open-3d-face]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = Number(btn.dataset.jumpFace || btn.dataset.open3dFace);
      if (f && onJumpFace) onJumpFace(f);
    });
  });

  // Filtros de bases de datos IBERO
  root.querySelectorAll(".db-filter-bar").forEach((bar) => {
    const grid = bar.nextElementSibling;
    if (!grid || !grid.matches("[data-db-grid]")) return;
    bar.querySelectorAll(".db-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.dbFilter;
        bar.querySelectorAll(".db-filter").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        grid.querySelectorAll(".db-card").forEach((card) => {
          const match = filter === "all" || card.dataset.dbCat === filter;
          card.hidden = !match;
        });
      });
    });
  });

  // Checklist interactiva ética
  root.querySelectorAll("[data-checklist]").forEach((box) => {
    const inputs = [...box.querySelectorAll('input[type="checkbox"]')];
    const status = box.querySelector(".checklist-status");
    const update = () => {
      const checked = inputs.filter((i) => i.checked).length;
      status.textContent =
        checked === inputs.length
          ? `¡Excelente! ${checked} de ${inputs.length} criterios éticos verificados antes de postular.`
          : `${checked} de ${inputs.length} criterios verificados.`;
    };
    inputs.forEach((inp) => inp.addEventListener("change", update));
  });

  // Copiar referencias APA 7
  root.querySelectorAll("[data-copy-apa]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = REFERENCES.map((r) => renderAPAPlainText(r.segments)).join("\n\n");
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Referencias copiadas ✓";
        setTimeout(() => {
          btn.textContent = "Copiar referencias";
        }, 2200);
      } catch {
        btn.textContent = "Selecciona y copia manualmente";
      }
    });
  });
}
