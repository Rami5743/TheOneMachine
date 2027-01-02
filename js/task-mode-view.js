// task-mode-view.js — the task-building UI on the workbench (chapter 2.2 "build
// the gate inside the frame"), extracted from app.js: the task-card shell/frame
// with its pins and label, the intro instructions overlay, the truth-table hint
// panel, and the "check" button. Each returns an HTML string (or "" when hidden)
// and reads live state through the injected getState().
//
// Loaded BEFORE app.js. createTaskModeView(deps) -> { renderWorkspaceTaskShell,
//   renderWorkspaceTaskIntro, renderNotTaskHint, renderNotTaskCheckButton }
//   deps: getState, esc, taskDefById, taskInputYs, solutionHighlightConfig,
//         isNotTaskWorkspace, workspaceTaskIntroActive, notTestActive

function createTaskModeView({
  getState,
  esc,
  genderText,
  adaptGender,
  taskDefById,
  busTaskDefById,
  busCheckDisplayRow,
  taskInputYs,
  solutionHighlightConfig,
  isNotTaskWorkspace,
  workspaceTaskIntroActive,
  notTestActive,
  multibitTaskDefById,
  isMultibitTaskWorkspace,
  renderMultibitTaskShell,
  multibitCheckDisplayRow
}) {
  function busDefFor() {
    const state = getState();
    return typeof busTaskDefById === "function" ? busTaskDefById(state.workspace?.taskId) : null;
  }

  // A small grip pinned to the requirements panel's top-right corner. The panel
  // itself is click-through (so the board underneath stays wireable); this handle
  // is the one pointer-events:auto spot by which the whole panel can be dragged
  // (wired to the generic dialog-drag via data-drag-handle in app.js).
  const PANEL_DRAG_HANDLE = `<span class="panel-drag-handle" data-drag-handle role="presentation" title="גרירה">⠿</span>`;

  // The panel widens itself when its text would otherwise need scrolling
  // (widenScrollingPanels). This button, beside the hide/show one, takes it back
  // to its authored width — and, once shrunk, widens it again. It is only
  // VISIBLE on a panel that actually had to widen; the CSS keys that off the
  // data-size-toggle attribute the widening pass sets.
  function requirementsSizeToggle() {
    const compact = Boolean(getState().requirementsPanelCompact);
    return `<button class="requirements-size-toggle" data-action="requirements-size-toggle" type="button">${compact ? "הגדלה" : "הקטנה"}</button>`;
  }

  // One bus pin on the task frame: a thick black bar with a light dashed line
  // along it (the "bus" look) and the bit width above — same visual as the bus
  // wires and the splitter pins. The width label sits over `labelX` (kept
  // outside the frame, over the external stub).
  function busPinBar(x1, x2, y, labelX, width) {
    return `
      <line class="workspace-task-shell-bus" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" />
      <line class="workspace-task-shell-bus-stripe" x1="${x1 + 4}" y1="${y}" x2="${x2 - 4}" y2="${y}" />
      <text class="splitter-width-label" x="${labelX}" y="${y - 16}" text-anchor="middle">${width}</text>`;
  }

  function renderBusTaskShell(def) {
    // The frame follows the card component's position. Card pin offsets are
    // ±340 (external) / ±260 (internal); the frame edges sit at ±300, so the
    // external stub pokes out on each side. The width labels sit over those
    // external stubs (at ±320) so they clear the frame edge. A 2-input card
    // (AND4 …) draws two input buses on the left (at y ±90, matching the pins).
    const state = getState();
    const card = (state.workspace?.components || []).find((c) => c.id === "task-card-1");
    const cx = Number.isFinite(card?.x) ? card.x : 640;
    const nIn = def.inputs || 1;
    const inYs = nIn <= 1 ? [0] : [-90, 90];
    const inputBars = inYs.map((dy) => busPinBar(cx - 340, cx - 260, 288 + dy, cx - 320, def.width)).join("");
    // A MUX card adds a single-bit control pin poking out of the top, moved to
    // the left so it clears the data buses. Its frame is taller in y to give
    // more building room around the extra input.
    const control = def.control
      ? `<line class="workspace-task-shell-pin" x1="${cx - 130}" y1="40" x2="${cx - 130}" y2="108" />
         <text class="workspace-task-shell-pin-label" x="${cx - 130}" y="28" text-anchor="middle">בקרה</text>`
      : "";
    const frameTop = def.control ? 90 : 100;
    const frameH = def.control ? 510 : 376;
    // MUX cards get a wider frame so the AND4/OR4/NOT4 layout fits comfortably.
    const frameLeft = def.control ? cx - 330 : cx - 300;
    const frameW = def.control ? 660 : 600;
    // Neq0's output is a SINGLE bit, so its output stub is a plain cable (no bus
    // bar / width label); every other bus card outputs a width-N bus.
    const outputStub = def.op === "Neq0"
      ? `<line class="workspace-task-shell-pin" x1="${cx + 260}" y1="288" x2="${cx + 340}" y2="288" />`
      : busPinBar(cx + 260, cx + 340, 288, cx + 320, def.width);
    return `
      <g class="workspace-task-shell" aria-hidden="true">
        <rect class="workspace-task-shell-frame" x="${frameLeft}" y="${frameTop}" width="${frameW}" height="${frameH}" rx="18" />
        <text class="workspace-task-shell-title" x="${cx}" y="${frameTop - 10}" text-anchor="middle">${esc(def.label)}</text>
        ${inputBars}
        ${control}
        ${outputStub}
      </g>`;
  }

  // The single-row truth table shown for the case currently under test: the
  // input bus value(s) and the expected output bus value, one bit per cell.
  // row.inputs is an array of buses (one per card input). LTR DOM == left to
  // right; read right-to-left as כניסה 1, כניסה 2 …, then יציאה — so the output
  // group is first in the DOM, the inputs run from last to first, and within
  // each group the bits run component-N..component-0 (component 0 rightmost).
  function renderBusCheckRow(def, row) {
    const cell = (bit, isOut) => `<td class="${isOut ? "truth-output-cell" : ""}">${bit ? 1 : 0}</td>`;
    const n = row.inputs.length;
    const outHead = `<th class="truth-output-cell" colspan="${row.outputs.length}">יציאה</th>`;
    const outCells = row.outputs.slice().reverse().map((b) => cell(b, true)).join("");
    let inHeads = "", inCells = "";
    // English reads left to right: inputs first, then the output. Each group's bits
    // stay most-significant first either way (numbers read left to right).
    const english = Boolean(window.I18N && window.I18N.isEn());
    for (let k = 0; k < n; k += 1) {
      const j = english ? k : n - 1 - k;
      inHeads += `<th colspan="${row.inputs[j].length}">${n > 1 ? `כניסה ${j + 1}` : "כניסה"}</th>`;
      inCells += row.inputs[j].slice().reverse().map((b) => cell(b, false)).join("");
    }
    const heads = english ? inHeads + outHead : outHead + inHeads;
    const cells = english ? inCells + outCells : outCells + inCells;
    return `
      <div class="workspace-task-hint-scroll" data-check-scroll>
        <table class="workspace-task-hint-table bus-check-table bits-table">
          <thead><tr>${heads}</tr></thead>
          <tbody><tr class="truth-row-active">${cells}</tr></tbody>
        </table>
      </div>`;
  }

  // The single-row DECIMAL check table for a numeric multibit card (adders / Inc /
  // ALU): the case's numeric inputs and the expected numeric result, each as a
  // plain number. row = { inputs:[{header,value}], result:{header,value} }. LTR
  // DOM == visual left-to-right; read right-to-left as כניסה 1, כניסה 2 …, בקרה,
  // then the result — so the result is first in the DOM and the inputs run last
  // to first (matching renderBusCheckRow's ordering).
  function renderMultibitCheckRow(row) {
    const cell = (v, isOut) => `<td class="${isOut ? "truth-output-cell" : ""}">${esc(String(v))}</td>`;
    const outHead = `<th class="truth-output-cell">${esc(row.result.header)}</th>`;
    const outCell = cell(row.result.value, true);
    let inHeads = "", inCells = "";
    for (let j = row.inputs.length - 1; j >= 0; j -= 1) {
      inHeads += `<th>${esc(row.inputs[j].header)}</th>`;
      inCells += cell(row.inputs[j].value, false);
    }
    return `
      <div class="workspace-task-hint-scroll" data-check-scroll>
        <table class="workspace-task-hint-table bus-check-table">
          <thead><tr>${outHead}${inHeads}</tr></thead>
          <tbody><tr class="truth-row-active">${outCell}${inCells}</tr></tbody>
        </table>
      </div>`;
  }
  function renderMuxTaskShell(task) {
    // Custom layout: two numbered data inputs on the left, the control input on
    // top, one output on the right. Matches the taskCard-Mux pin offsets in app.js.
    return `
      <g class="workspace-task-shell workspace-task-shell-mux" aria-hidden="true">
        <rect class="workspace-task-shell-frame" x="150" y="60" width="700" height="456" rx="18" />
        <text class="workspace-task-shell-title" x="500" y="48" text-anchor="middle">${esc(task.label)}</text>
        <line class="workspace-task-shell-pin" x1="125" y1="188" x2="175" y2="188" />
        <line class="workspace-task-shell-pin" x1="125" y1="388" x2="175" y2="388" />
        <text class="workspace-task-shell-pin-label" x="108" y="194" text-anchor="end">1</text>
        <text class="workspace-task-shell-pin-label" x="108" y="394" text-anchor="end">2</text>
        <line class="workspace-task-shell-pin" x1="300" y1="40" x2="300" y2="80" />
        <text class="workspace-task-shell-pin-label" x="300" y="28" text-anchor="middle">בקרה</text>
        <line class="workspace-task-shell-pin" x1="800" y1="288" x2="875" y2="288" />
      </g>`;
  }

  function renderDmuxTaskShell(task) {
    // The mirror of the MUX: one data input on the left, the control on top, and
    // two outputs (1 top, 2 bottom) on the right. Matches the taskCard-DMux pins.
    return `
      <g class="workspace-task-shell workspace-task-shell-mux" aria-hidden="true">
        <rect class="workspace-task-shell-frame" x="150" y="60" width="700" height="456" rx="18" />
        <text class="workspace-task-shell-title" x="500" y="48" text-anchor="middle">${esc(task.label)}</text>
        <line class="workspace-task-shell-pin" x1="125" y1="288" x2="175" y2="288" />
        <line class="workspace-task-shell-pin" x1="300" y1="40" x2="300" y2="80" />
        <text class="workspace-task-shell-pin-label" x="300" y="28" text-anchor="middle">בקרה</text>
        <line class="workspace-task-shell-pin" x1="800" y1="188" x2="875" y2="188" />
        <line class="workspace-task-shell-pin" x1="800" y1="388" x2="875" y2="388" />
        <text class="workspace-task-shell-pin-label" x="892" y="194" text-anchor="start">1</text>
        <text class="workspace-task-shell-pin-label" x="892" y="394" text-anchor="start">2</text>
      </g>`;
  }

  // The arith cards (halfAdder / fullAdder): N numbered inputs on the left and two
  // outputs on the right — carry on top, sum on the bottom. Pin labels sit OUTSIDE
  // the frame (numbers to the left of the inputs, sum/carry to the right of the
  // outputs), the usual convention. Matches the taskCard-<id> pins.
  function renderArithTaskShell(task) {
    const cy = 288;
    const inputs = taskInputYs(task.inputs).map((y, i) => `
        <line class="workspace-task-shell-pin" x1="160" y1="${cy + y}" x2="240" y2="${cy + y}" />
        <text class="workspace-task-shell-pin-label" x="148" y="${cy + y + 6}" text-anchor="end">${i + 1}</text>`).join("");
    return `
      <g class="workspace-task-shell workspace-task-shell-mux" aria-hidden="true">
        <rect class="workspace-task-shell-frame" x="200" y="100" width="600" height="376" rx="18" />
        <text class="workspace-task-shell-title" x="500" y="90" text-anchor="middle">${esc(task.label)}</text>
        ${inputs}
        <line class="workspace-task-shell-pin" x1="760" y1="${cy - 100}" x2="840" y2="${cy - 100}" />
        <line class="workspace-task-shell-pin" x1="760" y1="${cy + 100}" x2="840" y2="${cy + 100}" />
        <text class="workspace-task-shell-pin-label" x="852" y="${cy - 100 + 6}" text-anchor="start">carry</text>
        <text class="workspace-task-shell-pin-label" x="852" y="${cy + 100 + 6}" text-anchor="start">sum</text>
      </g>`;
  }

  function renderWorkspaceTaskShell() {
    const state = getState();
    if (!isNotTaskWorkspace()) return "";
    if (typeof isMultibitTaskWorkspace === "function" && isMultibitTaskWorkspace()) {
      return typeof renderMultibitTaskShell === "function" ? renderMultibitTaskShell() : "";
    }
    const busDef = busDefFor();
    if (busDef) return renderBusTaskShell(busDef);
    const task = taskDefById(state.workspace?.taskId);
    if (!task) return "";
    if (task.id === "Mux") return renderMuxTaskShell(task);
    if (task.id === "DMux") return renderDmuxTaskShell(task);
    if (task.outputs === 2 && Array.isArray(task.rows)) return renderArithTaskShell(task);
    // Each pin stub is tagged with "כניסה"/"יציאה" (with an index when the card
    // has more than one input) so the learner knows which side is which.
    const inputLines = taskInputYs(task.inputs).map((y, index) => {
      const yy = 288 + y;
      const label = task.inputs === 1 ? "כניסה" : `כניסה ${index + 1}`;
      // The label sits OUTSIDE the frame — centred over the external pin tip
      // (x≈160), fully left of the frame's left edge (x=200) so it never lands on
      // the frame outline.
      return `
        <line class="workspace-task-shell-pin" x1="160" y1="${yy}" x2="240" y2="${yy}" />
        <text class="workspace-task-shell-pin-label" x="160" y="${yy - 14}" text-anchor="middle">${label}</text>`;
    }).join("");
    return `
      <g class="workspace-task-shell" aria-hidden="true">
        <rect class="workspace-task-shell-frame" x="200" y="100" width="600" height="376" rx="18" />
        <text class="workspace-task-shell-title" x="500" y="90" text-anchor="middle">${esc(task.label)}</text>
        ${inputLines}
        <line class="workspace-task-shell-pin" x1="760" y1="288" x2="840" y2="288" />
        <text class="workspace-task-shell-pin-label" x="840" y="274" text-anchor="middle">יציאה</text>
      </g>`;
  }

  function renderWorkspaceTaskIntro() {
    const state = getState();
    if (!workspaceTaskIntroActive()) return "";
    const task = taskDefById(state.workspace?.taskId);
    const label = task?.label || "הכרטיס";
    const step = Number(state.workspace?.taskIntroStep) || 0;
    // Step 1 — WHERE to build: the original "build the card inside the frame"
    // note. "הבנתי" advances to step 2 (it does NOT dock yet).
    if (step === 0) {
      return `
        <div class="workspace-task-intro-overlay" role="presentation">
          <section class="workspace-task-intro-card" role="dialog" aria-modal="false" aria-label="הוראות לבניית ${esc(label)}">
            <p>${genderText("אתה צריך לבנות את הכרטיס בתוך המסגרת. אל תשכח לחבר את הכניסות והיציאה של", "את צריכה לבנות את הכרטיס בתוך המסגרת. אל תשכחי לחבר את הכניסות והיציאה של")} ${esc(label)} ${genderText("לרכיבים שאתה שם בפנים.", "לרכיבים שאת שמה בפנים.")}</p>
            <div class="workspace-task-intro-actions">
              <button class="btn btn-primary" data-action="workspace-task-intro-next">הבנתי</button>
            </div>
          </section>
        </div>`;
    }
    // Step 2 — WHAT the card must do: the REQUIREMENTS (description + truth
    // table). "הבנתי" flies the card to the bottom-right corner where it becomes
    // the normal requirements panel (docking in dismissWorkspaceTaskIntro). The
    // corner panel stays hidden while centred (see renderNotTaskHint).
    const desc = task ? escRich(adaptGender(task.description)) : "";
    let table = "";
    if (task && Array.isArray(task.rows) && task.rows.length) {
      const inputHeaders = Array.from({ length: task.inputs }, (_, index) =>
        `<th>${task.inputs === 1 ? "כניסה" : `כניסה ${index + 1}`}</th>`).join("");
      const rows = task.rows.map((row) =>
        `<tr><td class="truth-output-cell">${row.output ? 1 : 0}</td>${row.inputs.map((v) => `<td>${v ? 1 : 0}</td>`).join("")}</tr>`).join("");
      table = `
        <table class="workspace-task-hint-table">
          <thead><tr><th class="truth-output-cell">יציאה</th>${inputHeaders}</tr></thead>
          <tbody>${rows}</tbody>
        </table>`;
    }
    return `
      <div class="workspace-task-intro-overlay" role="presentation">
        <section class="workspace-task-intro-card workspace-task-intro-card--requirements" role="dialog" aria-modal="false" aria-label="דרישות ${esc(label)}">
          ${desc ? `<p>${desc}</p>` : ""}
          ${table}
          <div class="workspace-task-intro-actions">
            <button class="btn btn-primary" data-action="workspace-task-intro-ok">הבנתי</button>
          </div>
        </section>
      </div>`;
  }

  function muxScratchCell(row, column, value, highlighted) {
    const shown = Number.isInteger(value) ? String(value) : "";
    const cls = value === null || value === undefined ? "mux-cell-empty" : "";
    const isDivider = column === "out" || column === "out1" || column === "sum" || column === "d";
    const tdCls = `${isDivider ? "truth-output-cell" : ""}${highlighted ? " truth-col-solution-highlight" : ""}`.trim();
    return `<td class="${tdCls}"><button type="button" class="mux-truth-cell ${cls}" data-action="mux-truth-cell" data-row="${row}" data-col="${column}" aria-label="שורה ${row + 1} עמודה">${shown}</button></td>`;
  }

  function renderMuxScratchTable() {
    const state = getState();
    const table = Array.isArray(state.muxTable) && state.muxTable.length === 8
      ? state.muxTable
      : Array.from({ length: 8 }, () => ({ control: null, in1: null, in2: null, out: null }));
    const activeRow = Number.isInteger(state.notTest?.rowIndex) ? state.notTest.rowIndex : null;
    const solutionRows = solutionHighlightConfig().truthRows;
    // The table is rendered LTR (direction:ltr, set in CSS for determinism), so
    // DOM order == visual left-to-right. The learner should read it right-to-left
    // as בקרה, כניסה 1, כניסה 2, ┃ (thick divider) יציאה — so left-to-right the
    // DOM is יציאה, כניסה 2, כניסה 1, בקרה, with the divider between יציאה and the
    // inputs (a thick right-border on the output column, added in CSS).
    const rows = table.map((row, index) => `
      <tr class="${activeRow === index ? "truth-row-active" : ""} ${solutionRows.has(index) ? "truth-row-solution-highlight" : ""}">
        ${muxScratchCell(index, "out", row.out)}
        ${muxScratchCell(index, "in2", row.in2)}
        ${muxScratchCell(index, "in1", row.in1)}
        ${muxScratchCell(index, "control", row.control)}
      </tr>`).join("");
    return `
      <table class="workspace-task-hint-table mux-scratch-table">
        <thead>
          <tr>
            <th class="truth-output-cell">יציאה</th>
            <th>כניסה 2</th>
            <th>כניסה 1</th>
            <th>בקרה</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>`;
  }

  function renderDmuxScratchTable() {
    const state = getState();
    const table = Array.isArray(state.muxTable) && state.muxTable.length === 4
      ? state.muxTable
      : Array.from({ length: 4 }, () => ({ control: null, data: null, out1: null, out2: null }));
    const activeRow = Number.isInteger(state.notTest?.rowIndex) ? state.notTest.rowIndex : null;
    // LTR DOM == visual left-to-right; read right-to-left as בקרה, כניסה, ┃
    // (divider) יציאה 1, יציאה 2.
    const rows = table.map((row, index) => `
      <tr class="${activeRow === index ? "truth-row-active" : ""}">
        ${muxScratchCell(index, "out2", row.out2)}
        ${muxScratchCell(index, "out1", row.out1)}
        ${muxScratchCell(index, "data", row.data)}
        ${muxScratchCell(index, "control", row.control)}
      </tr>`).join("");
    return `
      <table class="workspace-task-hint-table mux-scratch-table">
        <thead>
          <tr>
            <th>יציאה 2</th>
            <th class="truth-output-cell">יציאה 1</th>
            <th>כניסה</th>
            <th>בקרה</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>`;
  }

  // The editable scratch table for an arith card (halfAdder/fullAdder): one column
  // per input, then sum + carry. 2^inputs rows. LTR DOM == visual left-to-right,
  // read right-to-left as כניסה 1, כניסה 2 …, ┃ (divider) sum, carry.
  function renderArithScratchTable(task) {
    const state = getState();
    const inputs = task.inputs;
    const count = 1 << inputs;
    const cols = [];
    for (let i = 1; i <= inputs; i += 1) cols.push(`in${i}`);
    const table = Array.isArray(state.muxTable) && state.muxTable.length === count
      ? state.muxTable
      : Array.from({ length: count }, () => {
        const row = {};
        cols.forEach((c) => { row[c] = null; });
        row.sum = null; row.carry = null;
        return row;
      });
    const activeRow = Number.isInteger(state.notTest?.rowIndex) ? state.notTest.rowIndex : null;
    const hl = solutionHighlightConfig();
    const solutionRows = hl.truthRows;
    const solutionCols = hl.truthCols || new Set();
    // DOM order (left→right): carry, sum, in{N}…in1 — so read right-to-left the
    // inputs come first (in1 on the right), then the divider, then sum, carry.
    const inputCells = (row, index) => cols
      .map((c) => ({ c }))
      .reverse()
      .map(({ c }) => muxScratchCell(index, c, row[c], solutionCols.has(c)))
      .join("");
    const rows = table.map((row, index) => `
      <tr class="${activeRow === index ? "truth-row-active" : ""} ${solutionRows.has(index) ? "truth-row-solution-highlight" : ""}">
        ${muxScratchCell(index, "carry", row.carry, solutionCols.has("carry"))}
        ${muxScratchCell(index, "sum", row.sum, solutionCols.has("sum"))}
        ${inputCells(row, index)}
      </tr>`).join("");
    const inputHeaders = cols
      .map((_, i) => `<th>כניסה ${i + 1}</th>`)
      .reverse()
      .join("");
    return `
      <table class="workspace-task-hint-table mux-scratch-table">
        <thead>
          <tr>
            <th>carry</th>
            <th class="truth-output-cell">sum</th>
            ${inputHeaders}
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>`;
  }

  // The editable scratch table for Cont0 (4.2): four rows, one per value of its
  // 2-bit input. The input cell counts 0-3 (it is a number, not a wire); the
  // three destination cells are wires. Empty — the learner fills it in, and the
  // check walks it row by row like it does for the simple cards.
  function renderContScratchTable() {
    const state = getState();
    const table = Array.isArray(state.muxTable) && state.muxTable.length === 4
      ? state.muxTable
      : Array.from({ length: 4 }, () => ({ in: null, d: null, a: null, star: null }));
    const activeRow = Number.isInteger(state.notTest?.rowIndex) ? state.notTest.rowIndex : null;
    // LTR DOM == visual left-to-right; read right-to-left as כניסה, ┃ (divider)
    // D, A, *A — the same order the requirements list them in.
    const rows = table.map((row, index) => `
      <tr class="${activeRow === index ? "truth-row-active" : ""}">
        ${muxScratchCell(index, "star", row.star)}
        ${muxScratchCell(index, "a", row.a)}
        ${muxScratchCell(index, "d", row.d)}
        ${muxScratchCell(index, "in", row.in)}
      </tr>`).join("");
    return `
      <table class="workspace-task-hint-table mux-scratch-table">
        <thead>
          <tr>
            <th>\u200e*A\u200e</th>
            <th>A</th>
            <th class="truth-output-cell">D</th>
            <th>כניסה</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>`;
  }

  // The editable scratch table for JmpCnt (4.4): sixteen rows, one per
  // combination of the two condition bits and the ALU's two answers. The
  // condition bus is NOT a number here — each of its two bits gets its own
  // column, so every cell is a wire. Empty; the learner fills it in, and the
  // check walks it row by row.
  function renderJmpScratchTable() {
    const state = getState();
    const table = Array.isArray(state.muxTable) && state.muxTable.length === 16
      ? state.muxTable
      : Array.from({ length: 16 }, () => ({ j1: null, j2: null, zr: null, ng: null, out: null }));
    const activeRow = Number.isInteger(state.notTest?.rowIndex) ? state.notTest.rowIndex : null;
    // LTR DOM == visual left-to-right; read right-to-left: the condition bus,
    // zr, ng, ┃ (divider) then the answer. The bus is ONE column, not two — it
    // is a single width-2 bus, and it is not numeric, so its cell holds a PAIR
    // of bits ("01"), never the number 1.
    const rows = table.map((row, index) => `
      <tr class="${activeRow === index ? "truth-row-active" : ""}">
        ${muxScratchCell(index, "out", row.out)}
        ${muxScratchCell(index, "ng", row.ng)}
        ${muxScratchCell(index, "zr", row.zr)}
        ${jmpBusCell(index, row.j1, row.j2)}
      </tr>`).join("");
    return `
      <table class="workspace-task-hint-table mux-scratch-table mux-scratch-table-tight">
        <thead>
          <tr>
            <th class="truth-output-cell">קפיצה</th>
            <th>ng</th>
            <th>zr</th>
            <th>בס כניסה</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>`;
  }

  // One cell for the whole width-2 bus. Empty until touched, then it cycles
  // through the four bit pairs — 00, 01, 10, 11 — and back to empty. The left
  // digit is the FIRST bit of the bus (the one paired with zr).
  function jmpBusCell(row, j1, j2) {
    const filled = Number.isInteger(j1) && Number.isInteger(j2);
    const shown = filled ? `${j1}${j2}` : "";
    return `<td><button type="button" class="mux-truth-cell mux-truth-cell-bus ${filled ? "" : "mux-cell-empty"}" data-action="jmp-bus-cell" data-row="${row}" aria-label="שורה ${row + 1} בס כניסה">${shown}</button></td>`;
  }

  // The MUX/DMUX build requirements panel (description + editable table) with a
  // hide/show toggle in its top-left corner. When hidden it collapses to just a
  // title bar ("דרישות כרטיס ה-…").
  function renderRequirementsPanel(task, scratchTableHtml) {
    const state = getState();
    const hidden = Boolean(state.requirementsPanelHidden);
    const toggle = `<button class="requirements-toggle" data-action="toggle-requirements" type="button">${hidden ? "הצגה" : "הסתרה"}</button>${hidden ? "" : requirementsSizeToggle()}${PANEL_DRAG_HANDLE}`;
    if (hidden) {
      return `
        <section class="workspace-task-hint workspace-task-hint-mux workspace-task-hint-collapsed" aria-label="דרישות ${esc(task.label)}">
          ${toggle}
          <span class="requirements-title">דרישות כרטיס ה-${esc(task.label)}</span>
        </section>`;
    }
    return `
      <section class="workspace-task-hint workspace-task-hint-mux" aria-label="דרישות ${esc(task.label)}">
        ${toggle}
        <div class="mux-hint-text"><p>${escRich(adaptGender(task.description))}</p></div>
        <div class="mux-hint-table workspace-task-hint-scroll" data-check-scroll>${scratchTableHtml}</div>
      </section>`;
  }

  function renderNotTaskHint() {
    const state = getState();
    if (!isNotTaskWorkspace()) return "";
    if (typeof isMultibitTaskWorkspace === "function" && isMultibitTaskWorkspace()) {
      // The requirements panel stays available even during the solution
      // walkthrough (it's collapsible and click-through, so it doesn't block the
      // solution dialog or the circuit).
      const mbDef = typeof multibitTaskDefById === "function" ? multibitTaskDefById(state.workspace?.taskId) : null;
      if (!mbDef) return "";
      // Collapsible, click-through requirements panel (same UX as the MUX/DMUX
      // build): the card's output pins sit in the lower-right, under the panel,
      // so it must let clicks fall through and be hideable to reach them.
      const hidden = Boolean(state.requirementsPanelHidden);
      const toggle = `<button class="requirements-toggle" data-action="toggle-requirements" type="button">${hidden ? "הצגה" : "הסתרה"}</button>${hidden ? "" : requirementsSizeToggle()}${PANEL_DRAG_HANDLE}`;
      if (hidden) {
        return `
          <section class="workspace-task-hint workspace-task-hint-mux workspace-task-hint-collapsed" aria-label="דרישות ${esc(mbDef.label)}">
            ${toggle}
            <span class="requirements-title">דרישות כרטיס ה-${esc(mbDef.label)}</span>
          </section>`;
      }
      const paragraphs = String(adaptGender(mbDef.requirements || ""))
        .split(/\n\s*\n/)
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part) => {
          // Translate the complete paragraph first: splitting off a bold
          // heading defeats the full-sentence dictionary and narration keys.
          const text = /^הערה:/.test(part) && window.I18N?.isEn() ? window.I18N.tr(part) : part;
          return `<p>${escRich(text).replace(/^(הערה|Note)(?=:)/, "<strong>$1</strong>")}</p>`;
        })
        .join("");
      // Numeric cards (adders/Inc/ALU) show a single-row table for the case under
      // test, with the inputs as decimal numbers, while a check runs or is frozen.
      const numericRow = typeof multibitCheckDisplayRow === "function" ? multibitCheckDisplayRow() : null;
      const numericTable = numericRow ? renderMultibitCheckRow(numericRow) : "";
      // Cont0 is the one multibit card small enough to reason about in a table,
      // so it gets an empty editable one under its requirements.
      // A card with a scratch table can put it away: 16 rows push the panel past
      // the top of the workbench and take the הסתרה/הקטנה buttons in its corner
      // out of reach, so the way back has to be at the BOTTOM, under the table.
      const tableHidden = Boolean(state.scratchTableHidden);
      const tableFor = (html) => (tableHidden
        ? ""
        : `<div class="mux-hint-table workspace-task-hint-scroll" data-check-scroll>${html}</div>`);
      const scratchTable = mbDef.id === "Cont0"
        ? tableFor(renderContScratchTable())
        : mbDef.id === "JmpCnt"
          ? tableFor(renderJmpScratchTable())
          : "";
      // The table and its button are ONE column of the panel's flex row — the
      // button belongs under the table, not beside it.
      const scratchColumn = (mbDef.id === "Cont0" || mbDef.id === "JmpCnt")
        ? `<div class="mux-hint-table-col">
             ${scratchTable}
             <div class="mux-hint-table-actions">
               <button class="btn requirements-table-toggle" data-action="toggle-scratch-table" type="button">${tableHidden ? "הצג טבלה" : "הסתר טבלה"}</button>
             </div>
           </div>`
        : "";
      // While the check row is up, let the panel grow to fit it (capped at the
      // workbench width by CSS).
      const wideClass = numericTable ? " workspace-task-hint-check-wide" : "";
      return `
        <section class="workspace-task-hint workspace-task-hint-mux workspace-task-hint-multibit${wideClass}" aria-label="דרישות ${esc(mbDef.label)}">
          ${toggle}
          <div class="mux-hint-text">${paragraphs}</div>
          ${scratchColumn}
          ${numericTable}
        </section>`;
    }
    const busDef = busDefFor();
    if (busDef) {
      // Bus tasks: the requirements text, plus — while a check is running — a
      // single-row truth table for the case currently under test. Draggable +
      // collapsible like every other requirements panel.
      const hidden = Boolean(state.requirementsPanelHidden);
      const toggle = `<button class="requirements-toggle" data-action="toggle-requirements" type="button">${hidden ? "הצגה" : "הסתרה"}</button>${hidden ? "" : requirementsSizeToggle()}${PANEL_DRAG_HANDLE}`;
      if (hidden) {
        return `
          <section class="workspace-task-hint workspace-task-hint-dock workspace-task-hint-collapsed" aria-label="הסבר על ${esc(busDef.label)}">
            ${toggle}
            <span class="requirements-title">דרישות כרטיס ה-${esc(busDef.label)}</span>
          </section>`;
      }
      const row = typeof busCheckDisplayRow === "function" ? busCheckDisplayRow() : null;
      const table = row ? renderBusCheckRow(busDef, row) : "";
      const wideClass = table ? " workspace-task-hint-check-wide" : "";
      return `
        <section class="workspace-task-hint workspace-task-hint-dock${wideClass}" aria-label="הסבר על ${esc(busDef.label)}">
          ${toggle}
          <p>${escRich(adaptGender(busDef.description || ""))}</p>
          ${table}
        </section>`;
    }
    const task = taskDefById(state.workspace?.taskId);
    if (!task) return "";
    // While the Not intro presents the requirements centred, hide the corner
    // panel so they are not shown twice; it appears (docked) once dismissed.
    if (task.id === "Not" && !state.workspace?.taskIntroSeen) return "";
    // The requirements panel (description + truth table) shows during the build
    // AND during the solution walkthrough, so the learner can always see what the
    // card must do. During the solution the truth table hides via the solution
    // dialog's "הסתר טבלה" toggle (solutionTableHidden); the panel's own toggle
    // collapses the whole thing.
    const solutionTableHidden = Boolean(state.solutionDialog) && Boolean(state.solutionTableHidden);
    if (task.id === "Mux") {
      return renderRequirementsPanel(task, solutionTableHidden ? "" : renderMuxScratchTable());
    }
    if (task.id === "DMux") {
      // An empty, editable truth table (like the MUX): the learner fills it in as
      // a thinking aid. Two output columns, four rows.
      return renderRequirementsPanel(task, solutionTableHidden ? "" : renderDmuxScratchTable());
    }
    // Arith cards (halfAdder / fullAdder): a two-output editable scratch table,
    // like the DMux. Any other two-output truth-table task lands here too.
    if (task.outputs === 2 && Array.isArray(task.rows)) {
      return renderRequirementsPanel(task, solutionTableHidden ? "" : renderArithScratchTable(task));
    }
    const activeRow = Number.isInteger(state.notTest?.rowIndex) ? state.notTest.rowIndex : null;
    const solutionTruthRows = solutionHighlightConfig().truthRows;
    const inputHeaders = Array.from({ length: task.inputs }, (_, index) =>
      `<th>${task.inputs === 1 ? "כניסה" : `כניסה ${index + 1}`}</th>`
    ).join("");
    const rows = task.rows.map((row, index) => `
      <tr class="${activeRow === index ? "truth-row-active" : ""} ${solutionTruthRows.has(index) ? "truth-row-solution-highlight" : ""}">
        <td class="truth-output-cell">${row.output ? 1 : 0}</td>
        ${row.inputs.map((value) => `<td>${value ? 1 : 0}</td>`).join("")}
      </tr>`).join("");

    // The docked (bottom-right) gate requirements panel is draggable by its grip
    // and collapsible by its toggle — same UX as the MUX/multibit panels. The
    // "-dock" class registers it with the drag system under its own key (so its
    // remembered spot never collides with the MUX panel's).
    const hidden = Boolean(state.requirementsPanelHidden);
    const toggle = `<button class="requirements-toggle" data-action="toggle-requirements" type="button">${hidden ? "הצגה" : "הסתרה"}</button>${hidden ? "" : requirementsSizeToggle()}${PANEL_DRAG_HANDLE}`;
    if (hidden) {
      return `
        <section class="workspace-task-hint workspace-task-hint-dock workspace-task-hint-collapsed" aria-label="הסבר על ${esc(task.label)}">
          ${toggle}
          <span class="requirements-title">דרישות כרטיס ה-${esc(task.label)}</span>
        </section>`;
    }
    // "-truth" marks a panel whose truth table is ALWAYS shown (gate cards), so it
    // sizes to fit the table permanently. Bus cards (which show only text until a
    // check runs) deliberately omit it — they keep a normal width and widen only
    // during the check.
    return `
      <section class="workspace-task-hint workspace-task-hint-dock workspace-task-hint-truth" aria-label="הסבר על ${esc(task.label)}">
        ${toggle}
        <p>${escRich(adaptGender(task.description))}</p>
        <div class="workspace-task-hint-scroll" data-check-scroll>
          <table class="workspace-task-hint-table">
            <thead>
              <tr>
                <th class="truth-output-cell">יציאה</th>
                ${inputHeaders}
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </section>`;
  }

  // The only markup a requirements text may carry: **bold**. Escaped first, so
  // nothing else in the text can become HTML.
  function escRich(text) {
    return esc(String(text == null ? "" : text)).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  function renderNotTaskCheckButton() {
    if (!isNotTaskWorkspace()) return "";
    const disabled = notTestActive() || workspaceTaskIntroActive() ? "disabled" : "";
    return `<button class="btn btn-primary" data-action="check-not-task" ${disabled}>בדיקה</button>`;
  }

  return { renderWorkspaceTaskShell, renderWorkspaceTaskIntro, renderNotTaskHint, renderNotTaskCheckButton };
}
