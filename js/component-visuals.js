// component-visuals.js — the SVG markup for each workbench component, extracted
// from app.js. Given a component type (and small options such as whether a lamp
// is lit), these functions return the SVG string drawn on the board or in the
// toolbar, plus the accident overlays (smoke and char marks). They are pure
// string builders and touch neither the DOM nor app state.
//
// Loaded BEFORE app.js. Dependencies are INJECTED via createComponentVisuals(...):
//   esc               - HTML/attribute escaper
//   gateComponentType - taskId -> "gate-<taskId>"
//   taskDefById       - taskId -> task definition (for gate art)
//
// createComponentVisuals(deps) -> { componentSvgFilenameForType, componentMarkup,
//                                   smokeMarkup, charredNandMarkup }

function createComponentVisuals({ esc, gateComponentType, taskDefById, busGateSpec, ramGateSpec, wideRoutingGateSpec, savedCardMarkup, componentDefs }) {
  const WORKSPACE_DEFS_FOR_VISUALS = componentDefs || null;
  function componentSvgImage(filename, x, y, width, height) {
    const path = `assets/components/${filename}`;
    // An English twin (e.g. source_en.svg) replaces art with Hebrew words in it.
    const href = window.I18N ? window.I18N.asset(path) : path;
    return `<image class="component-svg" href="${esc(href)}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet"></image>`;
  }

  function componentSvgFilenameForType(type, options = {}) {
    if (type === "source") return "source.svg";
    if (type === "nand") return "nand.svg";
    if (type === "lamp") return options.lampOn ? "lamp-on.svg" : "lamp-off.svg";
    if (type === "gate-Not") return "gate-not.svg";
    if (type === "gate-And") return "gate-and.svg";
    if (type === "gate-Or") return "gate-or.svg";
    if (type === "gate-Xor") return "gate-xor.svg";
    if (type === "gate-AND3way") return "gate-and3way.svg";
    if (type === "gate-OR4way") return "gate-or4way.svg";
    if (type === "gate-Mux") return "gate-mux.svg";
    if (type === "gate-DMux") return "gate-dmux.svg";
    if (type === "bus") return "bus.svg";
    if (type === "splitter") return "splitter.svg";
    if (type === "gate-ALU0") return "gate-alu0.svg";
    if (type === "gate-ALU1") return "gate-alu1.svg";
    if (type === "gate-ALU2") return "gate-alu2.svg";
    if (type === "gate-ALU3") return "gate-alu3.svg";
    if (type === "gate-ALU4") return "gate-alu4.svg";
    return "";
  }

  function sourceMarkup() {
    return componentSvgImage("source.svg", -36, -50, 92, 100);
  }

  function nandMarkup() {
    return componentSvgImage("nand.svg", -66, -52, 154, 104);
  }

  function lampMarkup(isOn = false) {
    return componentSvgImage(isOn ? "lamp-on.svg" : "lamp-off.svg", -55, -100, 110, 140);
  }

  function gateSvgFilename(task) {
    return task ? componentSvgFilenameForType(gateComponentType(task.id)) : "";
  }

  function gateMarkup(task) {
    const filename = gateSvgFilename(task);
    if (!filename) return "";
    return componentSvgImage(filename, -66, -52, 154, 104);
  }

  // The arith cards (halfAdder / fullAdder) have no schematic symbol, so their
  // placeable gate is drawn as a "+" box: a rounded body with a plus sign in the
  // middle (halfAdder's plus is missing its lower leg — "half" a plus), input
  // stubs on the left and two output stubs on the right — carry (c) on top, sum
  // (s) on the bottom. Pin geometry matches the gate-<id> def in app.js.
  const ARITH_GATE_IDS = ["halfAdder", "fullAdder"];
  function arithGateMarkup(task, options = {}) {
    if (!task) return "";
    const inYs = task.inputs === 3 ? [-27, 0, 27] : [-23, 23];
    const bodyW = 92;
    const bodyH = 84;
    const inX = -62;
    const outX = 66;
    const carryY = -23;
    const sumY = 23;
    const arm = 17;
    const half = task.id === "halfAdder";
    // Pins FIRST, body over them, then the labels: a pin stops at the body's
    // edge instead of running into it, and the body cannot swallow a label.
    let s = "";
    inYs.forEach((y) => { s += pinLine(-bodyW / 2, y, inX, y); });
    s += pinLine(bodyW / 2, carryY, outX, carryY);
    s += pinLine(bodyW / 2, sumY, outX, sumY);
    s += `<rect class="usercard-body" x="${-bodyW / 2}" y="${-bodyH / 2}" width="${bodyW}" height="${bodyH}" rx="12" />`;
    // The "+" mark (halfAdder omits the lower leg).
    s += `<line class="arith-gate-plus" x1="${-arm}" y1="0" x2="${arm}" y2="0" />`;
    s += `<line class="arith-gate-plus" x1="0" y1="${-arm}" x2="0" y2="${half ? 0 : arm}" />`;
    s += `<text class="arith-gate-pin-letter" x="${bodyW / 2 - 9}" y="${carryY + 5}" text-anchor="end">c</text>`;
    s += `<text class="arith-gate-pin-letter" x="${bodyW / 2 - 9}" y="${sumY + 5}" text-anchor="end">s</text>`;
    // No name caption under the placed adder gates: the "+" mark and the c/s pin
    // letters already identify them, and the label only crowded the workbench.
    return `<g class="usercard">${s}</g>`;
  }

  // The placeable Add4 gate (the building block of Add16): the SAME "+" box as
  // the fullAdder, but its number pins are width-4 BUSES — so they are drawn as
  // bus bars (thick + dashed stripe) with the width "4" labelled, while the
  // single-bit carry pins stay plain thin cables. This is the Add4-vs-fullAdder
  // distinction, exactly like AND4 vs AND. Matches the gate-Add4 pin offsets.
  // The bus-adder gate. Add4 (carry=true): two number buses + a single-bit
  // carry-in on the left; a single-bit carry-out (c) and a bus sum (s) on the
  // right — the pins that chain the blocks. Add16 (carry=false): no carry at all,
  // just two symmetric number buses on the left and one bus sum on the right, so
  // it is drawn shorter on the y-axis. Only the bus width label differs (4 vs 16).
  function addNGateMarkup(width, carry = true) {
    // Box edge at ±44 (like AND4's symbol edge) so the pins sit ENTIRELY outside
    // the box: the pin terminals are at x ±62/66, the box edge at ±44, so each
    // stub is a full-length AND4-style pin that never pokes into the box.
    const edge = 44;
    const bodyW = edge * 2;
    // Pins are spaced far enough apart that each bus pin's width label, which sits
    // ~22px above the bar, clears the pin above it. The carry variant stacks three
    // inputs (±52); the carry-less Add16 has two symmetric inputs (±26) and one
    // centred output, so its box is shorter.
    const inYs = carry ? [-52, 0, 52] : [-26, 26];
    const outYs = carry ? [-34, 34] : [0];
    // Tall enough to contain the top pin AND its width label above it.
    const bodyH = carry ? 176 : 116;
    // The stubs are long enough that each width label, centred over its own stub,
    // clears the card (they used to ride onto it). The defs' terminals match.
    const inX = -76;
    const outX = 80;
    const arm = 17;
    // A bus pin drawn EXACTLY like AND4's bus pins (busGateBar): same bar
    // thickness, stripe and width label — busGateBar pre-multiplies by 1/0.6 so
    // that after the gate's 0.6 render scale the pin comes out at full bus size.
    const busPin = (x1, x2, y) => busGateBar({ x1: Math.min(x1, x2), x2: Math.max(x1, x2), y }, width, true);
    const cable = (x1, x2, y) => pinLine(x1, y, x2, y);
    // Pins FIRST, body over them, then the labels: a pin stops at the body's
    // edge instead of running into it, and the body cannot swallow a label.
    const body = `<rect class="usercard-body" x="${-edge}" y="${-bodyH / 2}" width="${bodyW}" height="${bodyH}" rx="14" />`;
    // The full "+" mark, like the fullAdder.
    const plus = `<line class="arith-gate-plus" x1="${-arm}" y1="0" x2="${arm}" y2="0" />`
      + `<line class="arith-gate-plus" x1="0" y1="${-arm}" x2="0" y2="${arm}" />`;
    let s = "";
    if (carry) {
      // Inputs (left): two number buses + the single-bit carry-in below them.
      s += busPin(inX, -edge, inYs[0]);
      s += busPin(inX, -edge, inYs[1]);
      s += cable(inX, -edge, inYs[2]);
      // Outputs (right): carry-out (c, single bit) on top, sum (s, bus) below.
      s += cable(edge, outX, outYs[0]);
      s += busPin(edge, outX, outYs[1]);
      s += body + plus;
      s += `<text class="arith-gate-pin-letter" x="${edge - 9}" y="${outYs[0] + 5}" text-anchor="end">c</text>`;
      s += `<text class="arith-gate-pin-letter" x="${edge - 9}" y="${outYs[1] + 5}" text-anchor="end">s</text>`;
    } else {
      // Add16: two number buses in, one bus sum out — no carry pins, no letters.
      s += busPin(inX, -edge, inYs[0]);
      s += busPin(inX, -edge, inYs[1]);
      s += busPin(edge, outX, outYs[0]);
      s += body + plus;
    }
    return `<g class="usercard">${s}</g>`;
  }

  // The Inc gate (chapter 2.6): a "+1" box with ONE bus input on the left and
  // ONE bus output on the right (output = input + 1). Same box/pin styling as
  // addNGateMarkup, but a single symmetric input/output and a "+1" label.
  function incGateMarkup(width) {
    const edge = 44;
    const bodyW = edge * 2;
    const bodyH = 88;
    const inX = -76;
    const outX = 80;
    const busPin = (x1, x2, y) => busGateBar({ x1: Math.min(x1, x2), x2: Math.max(x1, x2), y }, width, true);
    // Pins FIRST, body over them, then the labels: a pin stops at the body's
    // edge instead of running into it, and the body cannot swallow a label.
    let s = busPin(inX, -edge, 0);
    s += busPin(edge, outX, 0);
    s += `<rect class="usercard-body" x="${-edge}" y="${-bodyH / 2}" width="${bodyW}" height="${bodyH}" rx="14" />`;
    // A "+1" mark inside the box.
    s += `<text class="arith-gate-pin-letter" x="0" y="12" text-anchor="middle" style="font-size:32px">+1</text>`;
    return `<g class="usercard">${s}</g>`;
  }

  // The ALU0 gate (chapter 2.6): a box labelled "ALU" with two width-16 number
  // buses on the left, a single-bit control cable poking out the TOP, and one
  // width-16 output bus on the right (control selects AND vs ADD).
  // The ALU-family gate symbol (chapter 2.6): the classic ALU shape — a tall,
  // notched left edge where the operands enter (a chevron pointing right), the
  // top and bottom sloping in, and a short right edge for the result. `inputYs`
  // lists the operand terminal heights (2 for ALU0/ALU1, 3 for ALU2/ALU3); an
  // operand at the notch height reaches the chevron tip like an extra leg.
  // `opts.tall` makes the body taller so three operands fit.
  function aluShapeMarkup(width, label, inputYs, opts) {
    opts = opts || {};
    const hw = 46;
    const hh = opts.tall ? 54 : 40;   // tall left (input) edge half-height
    const hhr = opts.tall ? 30 : 20;  // short right (output) edge half-height
    const nTop = -13, nBot = 13, nTip = -24;  // the chevron notch on the left edge
    const inX = -62, outX = 66;
    const text = label || "ALU";
    const busPin = (x1, x2, y) => busGateBar({ x1: Math.min(x1, x2), x2: Math.max(x1, x2), y }, width, true);
    // Pins FIRST, body over them, then the labels: a pin stops at the body's
    // edge instead of running into it, and the body cannot swallow a label.
    let s = "";
    for (const y of inputYs) s += busPin(inX, Math.abs(y) < nBot ? nTip : -hw, y);
    s += busPin(hw, outX, 0);   // result bus on the right
    // The control pokes out of the sloping top edge toward its terminal: a wide
    // (bus) control is drawn as a bus bar, a single-bit control as a thin cable.
    const topY = -(hh + hhr) / 2;
    s += (opts.controlWidth > 1)
      ? busGateBarV(0, topY + 4, -46)
      : pinLine(0, topY, 0, -46);
    s += `<path class="usercard-body" d="M ${-hw} ${-hh} L ${hw} ${-hhr} L ${hw} ${hhr} L ${-hw} ${hh} L ${-hw} ${nBot} L ${nTip} 0 L ${-hw} ${nTop} Z" />`;
    s += `<text class="arith-gate-pin-letter" x="6" y="6" text-anchor="middle"${text.length > 3 ? ' style="font-size:16px"' : ''}>${text}</text>`;
    return `<g class="usercard">${s}</g>`;
  }

  // The PreperNum gate (chapter 2.6): a box labelled "Prep" with a width-16 bus
  // on the left, a width-2 control bus poking out the TOP, and a width-16 output
  // bus on the right.
  function prepGateMarkup(width) {
    const edge = 44;
    const bodyW = edge * 2;
    const bodyH = 76;
    const inX = -76;
    const outX = 80;
    const busPin = (x1, x2, y) => busGateBar({ x1: Math.min(x1, x2), x2: Math.max(x1, x2), y }, width, true);
    // Pins FIRST, body over them, so a pin stops at the body's edge instead of
    // running into it.
    let s = busPin(inX, -edge, 0);   // number bus in
    s += busPin(edge, outX, 0);      // result bus out
    // The width-2 control bus pokes out of the top edge toward its terminal —
    // drawn as a bus bar (not a thin cable) so it reads as a width-2 bus, with its
    // width labelled to the right of the bar like every other bus. Long enough to
    // reach the "2" beside it (the def's terminal is at the same -60).
    s += busGateBarV(0, -bodyH / 2 + 4, -60);
    s += `<rect class="usercard-body" x="${-edge}" y="${-bodyH / 2}" width="${bodyW}" height="${bodyH}" rx="14" />`;
    // The control's width label goes AFTER the body, to the right of the stub, so
    // the body cannot swallow it.
    const ctrlFont = 13 * k();
    s += `<text class="splitter-width-label" x="12" y="${-51}" text-anchor="start" style="font-size:${ctrlFont}px">2</text>`;
    const prepFont = labelFontSize("Prep", bodyW, 18);
    s += `<text class="arith-gate-pin-letter" x="0" y="${labelBaseline(prepFont)}" text-anchor="middle" style="font-size:${prepFont}px">Prep</text>`;
    return `<g class="usercard">${s}</g>`;
  }

  // Chapter 2.4 multi-bit symbols. Appearance only for now (used in the
  // monologue); their workbench behaviour is not wired up yet.
  function busMarkup() {
    return componentSvgImage("bus.svg", -66, -52, 154, 104);
  }

  // A short length of "bus" cable drawn like the bus symbol / bus wire: a solid
  // black bar with a light dashed line running along its length.
  function splitterBusBar(x1, x2, y, h) {
    const half = h / 2;
    return `<rect class="splitter-bar" x="${x1}" y="${y - half}" width="${x2 - x1}" height="${h}" /><line class="splitter-stripe" x1="${x1 + 3}" y1="${y}" x2="${x2 - 3}" y2="${y}" />`;
  }

  // A width-1 pin is an ordinary cable, not a bus.
  function splitterCableStub(x1, x2, y) {
    return `<line class="splitter-cable" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" />`;
  }

  // The splitter as drawn on the board: a black spine with one input bus on one
  // side and `outputs` legs on the other. A leg whose width is 1 is drawn as a
  // plain cable; otherwise it is a bus bar. Outputs are spaced to leave room for
  // a width label above each pin. Mirrored instances are flipped around the
  // y-axis. (The toolbar uses the static splitter.svg — see splitterMarkup.)
  const SPLITTER_OUTPUT_SPACING = 34;
  const SPLITTER_BAR_H = 11;
  function splitterBoardMarkup(outputs, mirrored, width, legWidths) {
    const n = Math.min(16, Math.max(2, Number(outputs) || 4));
    const spacing = SPLITTER_OUTPUT_SPACING;
    // Per-leg widths (legs may differ). Fall back to the legacy uniform `width`
    // when a legWidths array is not supplied. A leg of width 1 draws as a plain
    // cable; a wider — or still-undetermined — leg draws as a bus bar.
    const legs = Array.isArray(legWidths) ? legWidths : null;
    const legWidthOf = (i) => (legs ? legs[i] : (Number.isInteger(width) ? width : null));
    // Leg i sits at ((n-1)/2 - i)*spacing — leg 0 at the BOTTOM — matching the pin
    // geometry (splitterOutputYs in app.js / splitterPin in editor.html). Drawing
    // it top-down instead would put each leg's bus/cable shape on the opposite leg
    // from its own pin, which shows once legs have different widths.
    const ys = [];
    for (let i = 0; i < n; i++) ys.push(Math.round(((n - 1) / 2 - i) * spacing));
    const halfH = ((n - 1) * spacing) / 2;
    const spineTop = -(halfH + 8);
    const spine = `<rect class="splitter-bar" x="-7" y="${spineTop}" width="14" height="${halfH * 2 + 16}" />`;
    // Pins on both sides are ~half the old length (single 70→38, legs 66→37).
    const inputBar = splitterBusBar(-38, -7, 0, SPLITTER_BAR_H);
    const leg = (y, i) => (legWidthOf(i) === 1 ? splitterCableStub(7, 37, y) : splitterBusBar(7, 37, y, SPLITTER_BAR_H));
    const outputStubs = ys.map((y, i) => leg(y, i)).join("");
    const hit = `<rect class="splitter-hit" x="-44" y="${spineTop - 12}" width="87" height="${halfH * 2 + 40}" fill="transparent" />`;
    const inner = `${hit}${spine}${inputBar}${outputStubs}`;
    return mirrored ? `<g transform="scale(-1 1)">${inner}</g>` : inner;
  }

  function splitterMarkup(options = {}) {
    // The board passes the instance's output count; the toolbar does not, and
    // gets the static reference symbol.
    if (Number.isInteger(options.outputs)) {
      return splitterBoardMarkup(options.outputs, options.mirrored, options.width, options.legWidths);
    }
    return componentSvgImage("splitter.svg", -66, -52, 154, 104);
  }

  // The pin stubs of each base gate (from its SVG), redrawn as bus bars for the
  // bus gates. Each entry is the [x1,x2] extent (and y) of a stub line.
  const BUS_GATE_BARS = {
    Not: [{ x1: -60, x2: -42, y: 0 }, { x1: 48, x2: 80, y: 0 }],
    And: [{ x1: -62, x2: -44, y: -23 }, { x1: -62, x2: -44, y: 23 }, { x1: 44, x2: 66, y: 0 }],
    Or: [{ x1: -58, x2: -28, y: -23 }, { x1: -58, x2: -28, y: 23 }, { x1: 62, x2: 80, y: 0 }],
    // MUX: two data inputs (left) and the output (right) are buses; the control
    // stub on top stays a thin single-bit line.
    Mux: [{ x1: -62, x2: -30, y: -23 }, { x1: -62, x2: -30, y: 23 }, { x1: 30, x2: 66, y: 0 }]
  };

  // A bus gate (gate-Not4 …): the base gate's schematic symbol, with its thin
  // pin stubs overdrawn as bus bars (thick dashed + the width number) so the
  // pins read as width-N buses. Body identical to the base gate; pins differ.
  // Bus gates render at GATE_RENDER_SCALE (0.6) in chapter 2.4, which would
  // shrink the bars below normal bus thickness — so the bar/stripe/label sizes
  // are pre-divided by that scale to come out the same thickness as a real bus.
  // THE STANDARD PIN LENGTH. Every stub a card draws sticks out this far from the
  // body, and the wiring table (WORKSPACE_COMPONENT_DEFS in app.js, mirrored in
  // editor.html) puts the pin at exactly the same place — so a cable always lands
  // on the TIP of the stub and never part-way along it. 40 is chosen to hold the
  // two-digit bus width that is printed over the bar ("16" at this font is about
  // 27 wide); shorter, and the number spills over the end.
  const PIN = 40;

  const BUS_GATE_SCALE = 0.6;
  // A bus bar must look EXACTLY as thick wherever it is drawn. The bar lives
  // inside the component's own <g>, which the board may scale (0.6 past chapter
  // 2.2, but 1 on a clocked table, and 0.78 in the toolbar). Pre-dividing by a
  // fixed 0.6 therefore made the bar 1.67x too fat wherever the component was NOT
  // shrunk — which is why the registers and the bus NOTs looked heavier. So the
  // compensation tracks the scale the caller is actually rendering at.
  let busScale = BUS_GATE_SCALE;
  const k = () => 1 / (busScale || BUS_GATE_SCALE);
  function setBusRenderScale(scale) {
    busScale = (Number.isFinite(scale) && scale > 0) ? scale : BUS_GATE_SCALE;
  }
  // A single-wire pin stub must read at CABLE width (5) wherever it is drawn —
  // and a gate card has two sizes (full on a clocked table, GATE_RENDER_SCALE
  // elsewhere past 2.2), so like the bus bars beside it the stroke compensates for
  // the scale the caller renders at. Without this a pin thins out on the small
  // version while the bus bar next to it stays put.
  const pinStroke = () => 5 * k();

  // A card's NAME should stay the size it reads at, even when the card itself is
  // drawn small (0.6 past the simple-gate chapter) — shrinking the box shouldn't
  // shrink the writing on it. So the font compensates for the render scale, but
  // only as far as the name still sits comfortably inside the body: "RAM1024" on a
  // 104-wide card cannot take the full compensation, so it takes what fits.
  // (Arial bold runs at roughly 0.62 em per character.)
  function labelFontSize(text, boxWidth, baseSize) {
    const wanted = baseSize * k();
    const room = (boxWidth - 14) / (0.62 * Math.max(1, String(text).length));
    return Math.max(baseSize, Math.min(wanted, room));
  }
  // A label's baseline, so it stays vertically centred as its size changes.
  const labelBaseline = (fontSize) => Math.round(fontSize * 0.35);
  function pinLine(x1, y1, x2, y2, cls = "usercard-pin") {
    return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke-width:${pinStroke()}" />`;
  }

  function busGateBar(b, width, showLabel) {
    const K = k();
    const half = (11 * K) / 2;
    // The width number is omitted in the toolbar icon (too small to read, and
    // the tool already has a text label beneath it).
    const label = showLabel
      ? `<text class="splitter-width-label" x="${(b.x1 + b.x2) / 2}" y="${b.y - 13 * K}" text-anchor="middle" style="font-size:${13 * K}px">${width}</text>`
      : "";
    return `
      <rect class="splitter-bar" x="${b.x1}" y="${b.y - half}" width="${b.x2 - b.x1}" height="${11 * K}" />
      <line class="splitter-stripe" x1="${b.x1 + 3}" y1="${b.y}" x2="${b.x2 - 3}" y2="${b.y}" style="stroke-width:${3 * K};stroke-dasharray:${6 * K} ${3 * K}" />
      ${label}`;
  }

  // A VERTICAL bus bar (for a control pin that pokes out the top of a gate): the
  // same thick dashed bar as busGateBar but running along y between y1 and y2 at
  // a fixed x. Used to draw wide control cables (PreperNum, ALU1/2/3) as buses.
  function busGateBarV(cx, y1, y2) {
    const K = k();
    const half = (11 * K) / 2;
    const top = Math.min(y1, y2), bot = Math.max(y1, y2);
    return `
      <rect class="splitter-bar" x="${cx - half}" y="${top}" width="${11 * K}" height="${bot - top}" />
      <line class="splitter-stripe" x1="${cx}" y1="${top + 3}" x2="${cx}" y2="${bot - 3}" style="stroke-width:${3 * K};stroke-dasharray:${6 * K} ${3 * K}" />`;
  }
  // The ≠0 detector (Neq0_4 / Neq0_16): a box labelled "≠0" with ONE bus input on
  // the left and a SINGLE-bit cable output on the right (output = 1 iff the bus is
  // not all-zero). It has no base gate to borrow — an inverter's NOT triangle
  // would mislabel it — so it gets its own "≠0" box, like Inc's "+1" box. Pins
  // match the borrowed Not geometry (in at x=-60, out at x=80).
  function neq0GateMarkup(width, options = {}) {
    const edge = 30;
    const bodyW = edge * 2;
    const bodyH = 64;
    // ≠0 borrows the Not gate's terminals (it has no symbol of its own), so its
    // stub ends where THAT card's pins are — not at the standard length.
    const inX = -60;
    const outX = 80;
    const busPin = (x1, x2, y) => busGateBar({ x1: Math.min(x1, x2), x2: Math.max(x1, x2), y }, width, !options.toolbar);
    // Pins FIRST, body over them, then the labels: a pin stops at the body's
    // edge instead of running into it, and the body cannot swallow a label.
    let s = busPin(inX, -edge, 0);               // bus input on the left
    s += pinLine(edge, 0, outX, 0);              // single-bit cable out
    s += `<rect class="usercard-body" x="${-edge}" y="${-bodyH / 2}" width="${bodyW}" height="${bodyH}" rx="12" />`;
    s += `<text class="arith-gate-pin-letter" x="0" y="10" text-anchor="middle" style="font-size:30px">&#8800;0</text>`;
    return `<g class="usercard">${s}</g>`;
  }
  // The placeable memory card (gate-Register4): a labelled box with a bus data
  // input on the left, a single-bit control stub on top and a bus output right.
  function registerGateMarkup(width, options = {}) {
    const edge = 40;
    const bodyH = 76;
    const busPin = (x1, x2, y) => busGateBar({ x1: Math.min(x1, x2), x2: Math.max(x1, x2), y }, width, !options.toolbar);
    // Pins FIRST, body over them, then the labels: a pin stops at the body's
    // edge instead of running into it, and the body cannot swallow a label.
    let s = busPin(-(edge + PIN), -edge, 0);     // data bus in (left)
    s += busPin(edge, edge + PIN, 0);            // stored bus out (right)
    s += pinLine(0, -46, 0, -bodyH / 2);         // control (top)
    s += `<rect class="usercard-body" x="${-edge}" y="${-bodyH / 2}" width="${edge * 2}" height="${bodyH}" rx="12" />`;
    // Both widths just say "Reg" — the 4 or the 16 is already on the pins.
    const regName = "Reg";
    const regFont = labelFontSize(regName, edge * 2, 20);
    s += `<text class="arith-gate-pin-letter" x="0" y="${labelBaseline(regFont)}" text-anchor="middle" style="font-size:${regFont}px">${regName}</text>`;
    return `<g class="usercard">${s}</g>`;
  }

  // The 4.2 counter card (gate-PC0): a labelled box with NO data input — only
  // the reset stub on top — and the number it holds on a bus out to the right.
  function pcGateMarkup(width, options = {}) {
    const edge = 40;
    const bodyH = 76;
    let s = busGateBar({ x1: edge, x2: edge + PIN, y: 0 }, width, !options.toolbar);
    s += pinLine(0, -46, 0, -bodyH / 2);
    s += `<rect class="usercard-body" x="${-edge}" y="${-bodyH / 2}" width="${edge * 2}" height="${bodyH}" rx="12" />`;
    const name = "PC0";
    const font = labelFontSize(name, edge * 2, 20);
    s += `<text class="arith-gate-pin-letter" x="0" y="${labelBaseline(font)}" text-anchor="middle" style="font-size:${font}px">${name}</text>`;
    return `<g class="usercard">${s}</g>`;
  }

  // The 4.4 counter card (gate-PC): PC0 that can also be JUMPED. Same box, but
  // the reset stub on top has a load stub beside it and a data bus comes in on
  // the left — the number to jump to. Pin geometry copied from its def:
  // in2 (-30,-46) load, in1 (30,-46) reset, in3 (-80,0) data, out (80,0).
  function jumpPcGateMarkup(width, options = {}) {
    // Bigger than PC0's box — it carries two stubs on top and a bus on each side,
    // and at PC0's size the name and the Rst caption were fighting for the same
    // few pixels. The pins do NOT move (the def fixes them at ±80 and y=-46), so
    // the body may only grow until its top edge reaches those stubs: 82 tall
    // leaves the two of them 5px of stub each, which is what keeps them visible.
    const edge = 58;
    // The bars reach 96, not 80. The width number is drawn at the bar's MIDDLE,
    // so a short bar puts it half under the body — which is what hid the "16" on
    // this wider card. A longer bar carries the label clear. The pins move with
    // it (def + editor table), or a cable would land part-way along the bar.
    const REACH = 96;
    const bodyH = 82;
    let s = busGateBar({ x1: -REACH, x2: -edge, y: 0 }, width, !options.toolbar);
    s += busGateBar({ x1: edge, x2: REACH, y: 0 }, width, !options.toolbar);
    s += pinLine(-30, -46, -30, -bodyH / 2);
    s += pinLine(30, -46, 30, -bodyH / 2);
    s += `<rect class="usercard-body" x="${-edge}" y="${-bodyH / 2}" width="${edge * 2}" height="${bodyH}" rx="12" />`;
    const name = "PC";
    const font = labelFontSize(name, edge * 2, 20);
    s += `<text class="arith-gate-pin-letter" x="0" y="${labelBaseline(font)}" text-anchor="middle" style="font-size:${font}px">${name}</text>`;
    // Only the RESET stub is named. The other one is the control input, and the
    // card already reads as a counter with a control on top — naming it added a
    // caption where the eye only needed to find the odd one out. direction:ltr,
    // or the Latin name would be laid out from the wrong side by the RTL page.
    if (!options.toolbar) {
      const nfont = Math.round(10 * k());
      const top = -bodyH / 2 + nfont + 2;
      s += `<text class="arith-gate-pin-letter" x="30" y="${top}" text-anchor="middle" style="font-size:${nfont}px;direction:ltr">Rst</text>`;
    }
    return `<g class="usercard">${s}</g>`;
  }

  // The 4.4 jump decider (gate-JmpCnt): the two condition bits of the
  // instruction as one width-2 bus on the upper left, zr and ng as plain wires
  // below it, and one wire out — jump, or don't.
  function jmpCntGateMarkup(options = {}) {
    // Wider than the pins strictly need: at edge 40 the six letters of "JmpCnt"
    // ran off both sides of the body, since labelFontSize never shrinks below
    // its base size. A wider body means the stubs must be drawn from the PINS
    // (which stay at ±80, where the def puts them) to the body edge — not the
    // default edge+PIN, which overshot them and left every cable landing in the
    // middle of a stub instead of at its end.
    const edge = 56;
    const REACH = 80;
    const bodyH = 170;
    let s = busGateBar({ x1: -REACH, x2: -edge, y: -40 }, 2, !options.toolbar);
    s += pinLine(-REACH, 0, -edge, 0);
    s += pinLine(-REACH, 40, -edge, 40);
    s += pinLine(edge, 0, REACH, 0);
    s += `<rect class="usercard-body" x="${-edge}" y="${-bodyH / 2}" width="${edge * 2}" height="${bodyH}" rx="12" />`;
    const name = "JmpCnt";
    const font = labelFontSize(name, edge * 2, 15);
    // At the TOP, where a card's name belongs — not the middle, where zr comes in
    // at y=0 and a centred name would sit exactly on its label. The baseline is
    // measured from the FONT, not a fixed 20px: k() scales a base-15 name up to
    // 25px, and a constant offset put its capitals right on the card's border.
    s += `<text class="arith-gate-pin-letter" x="0" y="${-bodyH / 2 + Math.round(font * 0.8) + 8}" text-anchor="middle" style="font-size:${font}px">${name}</text>`;
    // zr and ng are two identical single wires — without their names on the
    // body there is nothing on the card to tell them apart.
    if (!options.toolbar) {
      const nfont = Math.round(10 * k());
      const nameText = (y, text) =>
        `<text class="arith-gate-pin-letter" x="${-edge + 8}" y="${y + Math.round(nfont * 0.35)}" text-anchor="start" style="font-size:${nfont}px;direction:ltr">${esc(text)}</text>`;
      s += nameText(0, "zr");
      s += nameText(40, "ng");
    }
    return `<g class="usercard">${s}</g>`;
  }

  // The 4.4 control unit (gate-Cont): the width-4 control bus plus zr and ng in
  // on the left, and four wires out — write to D, to A, to *A, and to the PC
  // (which is to say: jump).
  function contJumpGateMarkup(options = {}) {
    // Same reason as JmpCnt, stubs included: the pins live at ±80 and the body
    // is wider than the default, so each stub is drawn pin-to-body.
    const edge = 48;
    const REACH = 80;
    const bodyH = 170;
    const outYs = [-60, -20, 20, 60];
    const captions = ["D", "A", "‎*A‎", "PC"];
    let s = busGateBar({ x1: -REACH, x2: -edge, y: -40 }, 4, !options.toolbar);
    s += pinLine(-REACH, 0, -edge, 0);
    s += pinLine(-REACH, 40, -edge, 40);
    outYs.forEach((y) => { s += pinLine(edge, y, REACH, y); });
    s += `<rect class="usercard-body" x="${-edge}" y="${-bodyH / 2}" width="${edge * 2}" height="${bodyH}" rx="12" />`;
    const name = "Cont";
    const font = labelFontSize(name, edge * 2, 18);
    // At the TOP, like JmpCnt — a card's name belongs there, the middle band
    // belongs to the zr wire, and the baseline comes off the font so the capitals
    // clear the card's border instead of sitting on it.
    s += `<text class="arith-gate-pin-letter" x="0" y="${-bodyH / 2 + Math.round(font * 0.8) + 8}" text-anchor="middle" style="font-size:${font}px">${name}</text>`;
    if (!options.toolbar) {
      const nfont = Math.round(10 * k());
      s += `<text class="arith-gate-pin-letter" x="${-edge + 8}" y="${Math.round(nfont * 0.35)}" text-anchor="start" style="font-size:${nfont}px;direction:ltr">zr</text>`;
      s += `<text class="arith-gate-pin-letter" x="${-edge + 8}" y="${40 + Math.round(nfont * 0.35)}" text-anchor="start" style="font-size:${nfont}px;direction:ltr">ng</text>`;
      // Like Cont0, the four outputs are captioned ABOVE their own stub, outside
      // the body, each with a halo the colour of the card so a cable running
      // under it cannot swallow the letter.
      const cfont = Math.round(12 * k());
      outYs.forEach((y, i) => {
        s += `<text class="arith-gate-pin-letter" x="${edge + 18}" y="${y - 13}" text-anchor="middle" style="font-size:${cfont}px;paint-order:stroke;stroke:#f4ecdc;stroke-width:3px;stroke-linejoin:round;">${esc(captions[i])}</text>`;
      });
    }
    return `<g class="usercard">${s}</g>`;
  }

  // The 3.5 program memory (gate-Prg): three buses in on the left — the read
  // address, the write address and the data — the control on top, and the word
  // read out on the right. Each name is written ON the body beside its own pin.
  function prgGateMarkup(width, options = {}) {
    const edge = 56;
    const bodyH = 170;
    const inYs = [-60, 0, 60];
    // The two addresses are named; the data bus is not — it is the only thing
    // left it could be.
    const inNames = ["RAdr", "WAdr", ""];
    let s = "";
    inYs.forEach((y) => { s += busGateBar({ x1: -(edge + PIN), x2: -edge, y }, width, !options.toolbar); });
    s += busGateBar({ x1: edge, x2: edge + PIN, y: 0 }, width, !options.toolbar);
    s += pinLine(0, -110, 0, -bodyH / 2);
    s += `<rect class="usercard-body" x="${-edge}" y="${-bodyH / 2}" width="${edge * 2}" height="${bodyH}" rx="12" />`;
    const name = "Prg";
    const font = labelFontSize(name, edge * 2, 18);
    s += `<text class="arith-gate-pin-letter" x="0" y="${bodyH / 2 - 16}" text-anchor="middle" style="font-size:${font}px">${name}</text>`;
    // direction:ltr — the page around this SVG is right-to-left, and in an RTL
    // run "start"/"end" mean the opposite sides, so every name would leave the
    // body through the wrong edge.
    const nfont = Math.round(9 * k());
    inYs.forEach((y, i) => {
      if (!inNames[i]) return;
      s += `<text class="arith-gate-pin-letter" x="${-edge + 8}" y="${y + Math.round(nfont * 0.35)}" text-anchor="start" style="font-size:${nfont}px;direction:ltr">${esc(inNames[i])}</text>`;
    });
    return `<g class="usercard">${s}</g>`;
  }

  // The 4.2 processor card (gate-CPU0): the instruction and the number from
  // memory in on the left, reset on top, and four things out on the right, each
  // captioned — A, PC, the number going out, and the write wire.
  // 4.4's processor (gate-CPU) has exactly the same terminals — the chapter says
  // so out loud — so it draws from here too, under its own name.
  function cpuGateMarkup(width, options = {}, cardName = "CPU0") {
    // The processor is the biggest card on the board: seven pins, and every one
    // of them named ON the body — so the box has to be wide enough to hold a
    // word and tall enough to space the four outputs apart.
    const edge = 70;
    const bodyH = 230;
    const inYs = [-50, 50];
    const outYs = [-85, -30, 30, 85];
    // Short names, the way the guide says them out loud: the instruction and the
    // number from memory in, then the PC, A, the number going back to memory and
    // the write control out. A name that mixes Hebrew with Latin is fenced with
    // LRM (U+200E) so "*A" keeps its order inside the right-to-left word.
    const inNames = ["פקודה", "‎*A‎"];
    const outNames = ["PC", "A", "‎*A‎", "בקרה"];
    // Every bus out is a full word: each memory ignores the top of the address it
    // is handed, so neither address leaves the processor cut down.
    const outWidths = [width, width, width];
    let s = "";
    // The bars are LONG (40) on purpose: the width number is centred over the bar
    // and the body is drawn on top of it, so a short bar leaves half the number
    // under the card and it reads as cut off.
    inYs.forEach((y) => { s += busGateBar({ x1: -(edge + PIN), x2: -edge, y }, width, !options.toolbar); });
    // Three buses out, and the write wire as a plain cable.
    outYs.slice(0, 3).forEach((y, i) => { s += busGateBar({ x1: edge, x2: edge + PIN, y }, outWidths[i], !options.toolbar); });
    s += pinLine(edge, outYs[3], edge + PIN, outYs[3]);
    s += pinLine(0, -170, 0, -bodyH / 2);
    s += `<rect class="usercard-body" x="${-edge}" y="${-bodyH / 2}" width="${edge * 2}" height="${bodyH}" rx="12" />`;
    // The card's own name sits in the MIDDLE of the body — the one band no pin
    // name uses (the pins sit at ±30 and ±50 either side of it). It is the FULL
    // name, 0 and all: "CPU0" is what the chapter calls this card.
    const name = cardName;
    const font = labelFontSize(name, edge * 2, 18);
    s += `<text class="arith-gate-pin-letter" x="0" y="${labelBaseline(font)}" text-anchor="middle" style="font-size:${font}px">${name}</text>`;
    // Each pin's name is written INSIDE the body, on the side its pin leaves from
    // and level with it, so a cable landing on the pin can never cover it.
    const nfont = Math.round(11 * k());
    // direction:ltr is NOT decoration: the page around this SVG is right-to-left,
    // and in an RTL run "start"/"end" mean the opposite sides — every name flipped
    // out through the wrong edge of the body and landed on the bus bars.
    const nameText = (x, y, anchor, text) =>
      `<text class="arith-gate-pin-letter" x="${x}" y="${y + Math.round(nfont * 0.35)}" text-anchor="${anchor}" style="font-size:${nfont}px;direction:ltr">${esc(text)}</text>`;
    inYs.forEach((y, i) => { s += nameText(-edge + 10, y, "start", inNames[i]); });
    outYs.forEach((y, i) => { s += nameText(edge - 10, y, "end", outNames[i]); });
    s += nameText(0, -bodyH / 2 + 18, "middle", "Rst");
    return `<g class="usercard">${s}</g>`;
  }

  // The 4.2 control card (gate-Cont0): the 2-bit bus in on the left and three
  // single wires out on the right, each captioned with the register it writes to.
  function contGateMarkup(options = {}) {
    // Wide enough for the full name: "Cont0" on a 80-wide body had to shrink to
    // two thirds of the size the other cards write at.
    const edge = 50;
    const bodyH = 96;
    const outYs = [-30, 0, 30];
    const captions = ["D", "A", "\u200e*A\u200e"];
    let s = busGateBar({ x1: -(edge + PIN), x2: -edge, y: 0 }, 2, !options.toolbar);
    outYs.forEach((y) => { s += pinLine(edge, y, edge + PIN, y); });
    s += `<rect class="usercard-body" x="${-edge}" y="${-bodyH / 2}" width="${edge * 2}" height="${bodyH}" rx="12" />`;
    const name = "Cont0";
    const font = labelFontSize(name, edge * 2, 18);
    s += `<text class="arith-gate-pin-letter" x="0" y="${labelBaseline(font)}" text-anchor="middle" style="font-size:${font}px">${name}</text>`;
    // The captions sit ABOVE their own wire, outside the body, so a cable landing
    // on the pin never covers the name of what it writes to.
    if (!options.toolbar) {
      // Each caption carries a halo the colour of the card: on a crowded board a
      // cable often runs right under one, and without it the letter disappears.
      const cfont = Math.round(12 * k());
      outYs.forEach((y, i) => {
        // Clear of the stub the cable lands on, not sitting across it.
        s += `<text class="arith-gate-pin-letter" x="68" y="${y - 13}" text-anchor="middle" style="font-size:${cfont}px;paint-order:stroke;stroke:#f4ecdc;stroke-width:3px;stroke-linejoin:round;">${esc(captions[i])}</text>`;
      });
    }
    return `<g class="usercard">${s}</g>`;
  }

  // A placeable RAM card (gate-RAM4 …): a wider labelled box than the register —
  // the name has to fit up to "RAM1024" — with the address bus in on the upper left,
  // the address bus in on the UPPER left and the data bus below it (the same order
  // as the build frame), the control stub on top and the data bus out on the
  // right. The address bar is drawn at ITS width, so the card shows at a glance
  // how many address lines it takes.
  // The 3.4 ports cards: a RAM-shaped card grown tall enough to carry its extra
  // device buses — the port OUTPUTS down the right, the port INPUTS down the
  // left, each captioned so a bus is never just a number.
  function portsGateMarkup(spec, label, options = {}) {
    const edge = 58;
    const bodyH = 440;
    const half = bodyH / 2;
    const outs = spec.portOutputs || 0;
    const ins = spec.portInputs || 0;
    const bar = (x1, x2, y, width) => busGateBar({ x1: Math.min(x1, x2), x2: Math.max(x1, x2), y }, width, !options.toolbar);
    // direction:ltr — the page around this SVG is right-to-left, and there
    // "start"/"end" mean the opposite sides, so a name anchored at the body's
    // left edge would run out through it.
    const cap = (x, y, text, anchor) =>
      `<text class="arith-gate-pin-letter" x="${x}" y="${y}" text-anchor="${anchor}" style="font-size:${Math.round(11 * k())}px;direction:ltr">${esc(text)}</text>`;
    let s = "";
    // A card with no data bus (IPorts) has its address where the data would be,
    // facing the output — the drawing has to follow the pin, or the cable lands
    // on a bar that is not there.
    if (Number.isInteger(spec.addressWidth)) s += bar(-(edge + PIN), -edge, spec.dataIn === false ? -130 : -170, spec.addressWidth);
    // IPorts has no data input at all — everything it shows comes from outside —
    // so it must not grow a bus stub with no pin behind it.
    if (spec.dataIn !== false) s += bar(-(edge + PIN), -edge, -130, spec.width);
    s += bar(edge, edge + PIN, -130, spec.width);
    if (spec.clockedCard !== false) s += pinLine(0, -half - 40, 0, -half);
    // Inputs and outputs sit at the SAME heights, so a port's two ends line up
    // across the card.
    for (let i = 0; i < outs; i += 1) s += bar(edge, edge + PIN, 8 + i * 60, spec.width);
    for (let i = 0; i < ins; i += 1) s += bar(-(edge + PIN), -edge, 8 + i * 60, spec.width);
    s += `<rect class="usercard-body" x="${-edge}" y="${-half}" width="${edge * 2}" height="${bodyH}" rx="12" />`;
    const font = labelFontSize(label, edge * 2, 17);
    // The name sits in the band BETWEEN the address/data buses at the top and the
    // first port row, not squeezed up against the top edge with the bars.
    s += `<text class="arith-gate-pin-letter" x="0" y="${labelBaseline(font) - 60}" text-anchor="middle" style="font-size:${font}px">${esc(label)}</text>`;
    // The address bus is named on the body, level with its own bar.
    if (Number.isInteger(spec.addressWidth)) {
      s += cap(-edge + 6, (spec.dataIn === false ? -130 : -170) + 4, "Adr", "start");
    }
    for (let i = 0; i < outs; i += 1) s += cap(edge - 6, 8 + i * 60 + 4, String(i), "end");
    // The inputs are numbered in DECIMAL on the card — short enough to read at
    // this size, where a two-digit binary name is not.
    for (let i = 0; i < ins; i += 1) s += cap(-edge + 6, 8 + i * 60 + 4, String(i), "start");
    return `<g class="ram-gate" aria-hidden="true">${s}</g>`;
  }

  function ramGateMarkup(spec, label, options = {}) {
    const edge = 52;
    const bodyH = 86;
    const bar = (x1, x2, y, width) => busGateBar({ x1: Math.min(x1, x2), x2: Math.max(x1, x2), y }, width, !options.toolbar);
    // Pins FIRST, body over them, then the name: a pin stops at the body's edge
    // instead of running into it, and the body cannot swallow the name.
    let s = bar(-(edge + PIN), -edge, -24, spec.addressWidth); // address bus in (upper left)
    s += bar(-(edge + PIN), -edge, 24, spec.width);            // data bus in (lower left)
    s += bar(edge, edge + PIN, 0, spec.width);                 // stored bus out (right)
    s += pinLine(0, -56, 0, -bodyH / 2);             // control (top)
    s += `<rect class="usercard-body" x="${-edge}" y="${-bodyH / 2}" width="${edge * 2}" height="${bodyH}" rx="12" />`;
    // The longer names (RAM256, RAM1024) do not fit across the card on one line, so
    // they break after "RAM" and keep the full size rather than shrinking to fit.
    const oneLineFont = labelFontSize(label, edge * 2, 16);
    const parts = /^([A-Za-z]+)(\d+)$/.exec(String(label));
    // Does the whole name fit across the card at full size, with a margin either
    // side? Arial-bold runs about 0.7em per character here, so anything past RAM4
    // (RAM16 on up) breaks after "RAM" instead of being squeezed onto one line.
    const wraps = Boolean(parts) && String(label).length * 0.7 * (16 * k()) > edge * 2 - 20;
    if (wraps) {
      const font = Math.min(labelFontSize(parts[1], edge * 2, 19), labelFontSize(parts[2], edge * 2, 19));
      const lh = Math.round(font * 0.95);
      const top = labelBaseline(font) - Math.round(lh / 2);
      s += `<text class="arith-gate-pin-letter" x="0" y="${top}" text-anchor="middle" style="font-size:${font}px">${esc(parts[1])}</text>`;
      s += `<text class="arith-gate-pin-letter" x="0" y="${top + lh}" text-anchor="middle" style="font-size:${font}px">${esc(parts[2])}</text>`;
    } else {
      s += `<text class="arith-gate-pin-letter" x="0" y="${labelBaseline(oneLineFont)}" text-anchor="middle" style="font-size:${oneLineFont}px">${esc(label)}</text>`;
    }
    return `<g class="usercard">${s}</g>`;
  }

  // The finished wide-routing cards (DMux4Way / Mux4Way16). Same trapezoid and
  // very nearly the same size as the plain MUX / DMUX they generalise, but drawn
  // HERE rather than borrowed from the symbol file: that file draws its own two
  // pin stubs, which would show through beside the four these cards need.
  //
  // Order matters — the pins are drawn FIRST and the body over them, so a pin
  // stops at the body's edge instead of running into it.
  //
  // The MUX takes its four buses on the wide LEFT side, so that side is stretched
  // (±74 instead of ±42) to hold them far enough apart that each one's width label
  // fits above it, the way every other bus is labelled; the DMUX fans out on
  // the wide RIGHT side, and its four are single cables, so they only need
  // bunching (±30/±10) and the body keeps the plain DMUX's size.
  const MUX4_PIN_YS = [-60, -20, 20, 60];
  const DMUX4_PIN_YS = [-30, -10, 10, 30];
  function wideRoutingGateMarkup(spec, options = {}) {
    const mux = spec.kind === "mux4way16";
    const label = !options.toolbar;
    let s = "";
    if (mux) {
      // Four data buses in on the wide left side, one bus out on the right — each
      // labelled above its own bar, like every other bus on every other card.
      MUX4_PIN_YS.forEach((y) => { s += busGateBar({ x1: -62, x2: -30, y }, spec.width, label); });
      s += busGateBar({ x1: 30, x2: 66, y: 0 }, spec.width, label);
    } else {
      // One cable in on the left, four out on the wide right side.
      s += pinLine(-62, 0, -30, 0);
      DMUX4_PIN_YS.forEach((y) => { s += pinLine(30, y, 66, y); });
    }
    // The 2-bit control bus enters the top and runs a little INTO the body, which
    // is drawn over it. The MUX's body is taller (its left side was stretched), so
    // its control starts higher to leave the same length of visible stub as the
    // plain MUX has.
    const ctrlTip = mux ? -66 : -46;
    const ctrlEnd = mux ? -44 : -28;
    s += busGateBarV(0, ctrlTip, ctrlEnd);
    // The body next, so it covers where the pins meet it...
    const body = mux
      ? "M-30 -74 L30 -22 L30 22 L-30 74 Z"
      : "M-30 -22 L30 -42 L30 42 L-30 22 Z";
    s += `<path class="wide-routing-body" d="${body}" />`;
    // ...and the control's width label AFTER it, ABOVE the pin's outer tip. The
    // body's top edge slopes, so a label level with the stub would sit inside it on
    // the DMUX however it is layered — sitting above the tip clears it outright.
    if (label) {
      const cfont = 13 * k();
      s += `<text class="splitter-width-label" x="14" y="${ctrlTip + 2}" text-anchor="start" style="font-size:${cfont}px">2</text>`;
    }
    // Just "MUX" / "DMUX" on the card, like the plain ones — the 4-way part is
    // told by the four pins and the 2-bit control, not by the name.
    s += `<text class="wide-routing-label" x="${mux ? -2 : 2}" y="0">${mux ? "MUX" : "DMUX"}</text>`;
    return `<g class="bus-gate">${s}</g>`;
  }

  function busGateMarkup(spec, options = {}) {
    // Neq0 (≠0) is drawn as its own "≠0" box rather than borrowing a gate symbol.
    if (spec.op === "Neq0") return neq0GateMarkup(spec.width, options);
    const symbol = gateMarkup(taskDefById(spec.op));
    const bars = (BUS_GATE_BARS[spec.op] || []).map((b) => busGateBar(b, spec.width, !options.toolbar)).join("");
    return `<g class="bus-gate">${symbol}${bars}</g>`;
  }

  function componentMarkup(type, options = {}) {
    // Every bus bar this call draws compensates for the scale the caller renders
    // at, so a bus reads the same thickness on the board and in the palette.
    setBusRenderScale(options.renderScale);
    if (type === "source") return sourceMarkup();
    if (type === "nand") return nandMarkup();
    if (type === "lamp") return lampMarkup(Boolean(options.lampOn));
    if (type === "converter-in" || type === "converter-out") {
      return `<g class="converter">${converterMarkup(type === "converter-out" ? "out" : "in", options)}</g>`;
    }
    if (type === "bus") return busMarkup();
    if (type === "nail") return nailMarkup();
    if (type === "flipflopFrame") return flipflopFrameMarkup();
    if (type === "ffCard") return ffCardMarkup();
    if (type === "splitter") return splitterMarkup(options);
    if (type.startsWith("usercard-")) return typeof savedCardMarkup === "function" ? savedCardMarkup(type, options) : "";
    if (type.startsWith("gate-")) {
      // The placeable memory cards: their own labelled box with a data bus in, a
      // control stub on top and a data bus out. Without an entry here the card
      // falls through to gateMarkup, which has no symbol file for it and returns
      // an EMPTY string — an invisible component on the board and in the palette.
      if (type === "gate-Register4") return registerGateMarkup(4, options);
      if (type === "gate-Register") return registerGateMarkup(16, options);
      // The 4.2 cards of the simple computer, each drawn from its own box.
      if (type === "gate-PC0") return pcGateMarkup(16, options);
      if (type === "gate-Cont0") return contGateMarkup(options);
      if (type === "gate-CPU0") return cpuGateMarkup(16, options);
      // The 4.4 cards. Without an entry here they fall through to gateMarkup,
      // which has no symbol file for them and returns an EMPTY string — the card
      // is then invisible on the board AND in the palette.
      if (type === "gate-PC") return jumpPcGateMarkup(16, options);
      if (type === "gate-JmpCnt") return jmpCntGateMarkup(options);
      if (type === "gate-Cont") return contJumpGateMarkup(options);
      if (type === "gate-CPU") return cpuGateMarkup(16, options, "CPU");
      if (type === "gate-Prg") return prgGateMarkup(16, options);
      // The 3.4 ports cards, drawn from their own spec (IPorts included — it runs
      // on the Mux4Way16 engine branch, but it is not a MUX on the board).
      const portsDef = WORKSPACE_DEFS_FOR_VISUALS ? WORKSPACE_DEFS_FOR_VISUALS[type] : null;
      if (portsDef && portsDef.portsCard) {
        return portsGateMarkup({
          width: portsDef.busWidth, addressWidth: portsDef.addressWidth,
          portOutputs: portsDef.portOutputs || 0, portInputs: portsDef.portInputs || 0,
          // Only a card that HOLDS something has a data input and a control.
          dataIn: Boolean(portsDef.ramGate), clockedCard: Boolean(portsDef.ramGate)
        }, portsDef.label, options);
      }
      // The finished wide-routing cards (2.4).
      const wide = typeof wideRoutingGateSpec === "function" ? wideRoutingGateSpec(type) : null;
      if (wide) return wideRoutingGateMarkup(wide, options);
      // The placeable RAM cards (3.3), drawn from their own spec.
      const ram = typeof ramGateSpec === "function" ? ramGateSpec(type) : null;
      if (ram) return ramGateMarkup(ram, type.slice(5), options);
      // A bus gate (gate-Not4 …) draws like its base gate — same symbol, keyed
      // off its op — but with bus pins.
      const bus = typeof busGateSpec === "function" ? busGateSpec(type) : null;
      if (bus) return busGateMarkup(bus, options);
      const gateTask = taskDefById(type.slice(5));
      if (gateTask && gateTask.id === "Add4") return addNGateMarkup(4, true);
      if (gateTask && gateTask.id === "Add16") return addNGateMarkup(16, false);
      if (gateTask && gateTask.id === "Inc") return incGateMarkup(16);
      // The ALU icons are editable SVG files (assets/components/gate-alu*.svg),
      // generated from aluShapeMarkup. Edit the file to change the look.
      if (gateTask && gateTask.id === "ALU0") return componentSvgImage("gate-alu0.svg", -66, -74, 138, 136);
      if (gateTask && gateTask.id === "PreperNum") return prepGateMarkup(16);
      if (gateTask && gateTask.id === "ALU1") return componentSvgImage("gate-alu1.svg", -66, -74, 138, 136);
      // ALU2/ALU3 have three bus inputs; their icon's viewBox is 12px taller at
      // the top so the topmost "16" width label isn't clipped. The image box
      // matches the viewBox 1:1 so the body/pins stay put.
      if (gateTask && gateTask.id === "ALU2") return componentSvgImage("gate-alu2.svg", -66, -74, 138, 136);
      if (gateTask && gateTask.id === "ALU3") return componentSvgImage("gate-alu3.svg", -66, -74, 138, 136);
      // ALU4's viewBox is 42px taller at the bottom so the lengthened ng/zr
      // pins and their captions below them aren't clipped; the image box matches
      // it 1:1 so the body/pins keep their positions.
      if (gateTask && gateTask.id === "ALU4") return componentSvgImage("gate-alu4.svg", -66, -74, 138, 178);
      if (gateTask && ARITH_GATE_IDS.includes(gateTask.id)) return arithGateMarkup(gateTask, options);
      return gateMarkup(gateTask);
    }
    return "";
  }

  // The נעץ (nail): a thick metallic dot. Purely geometric — the cable enters
  // one side and leaves the other; the two pins (±9) are covered by this single
  // dot so it reads as one point. A subtle highlight gives it a pin-head look.
  function nailMarkup() {
    return `
      <g class="nail" aria-hidden="true">
        <circle cx="0" cy="0" r="16" fill="#4b5563" stroke="#1f2937" stroke-width="2" />
        <circle cx="0" cy="0" r="16" fill="url(#nail-shine)" />
        <circle cx="-5" cy="-5" r="4.5" fill="#e5e7eb" opacity="0.75" />
        <defs>
          <radialGradient id="nail-shine" cx="0.35" cy="0.32" r="0.75">
            <stop offset="0" stop-color="#ffffff" stop-opacity="0.55" />
            <stop offset="0.55" stop-color="#9ca3af" stop-opacity="0.15" />
            <stop offset="1" stop-color="#111827" stop-opacity="0.35" />
          </radialGradient>
        </defs>
      </g>`;
  }

  // The flip-flop building frame. Identical look to the task/card frames — it
  // reuses the workspace-task-shell-* classes: a rounded frame rect, pin stubs
  // from each external pin to its internal pin, and the same labels ("כניסה"
  // left, "יציאה" right, "בקרה" poking out the top). Local coords (the group is
  // translated to the component's position).
  function flipflopFrameMarkup() {
    return `
      <g class="workspace-task-shell" aria-hidden="true">
        <rect class="workspace-task-shell-frame" x="-300" y="-188" width="600" height="376" rx="18" />
        <line class="workspace-task-shell-pin" x1="-340" y1="0" x2="-260" y2="0" />
        <text class="workspace-task-shell-pin-label" x="-340" y="-14" text-anchor="middle">כניסה</text>
        <line class="workspace-task-shell-pin" x1="340" y1="0" x2="260" y2="0" />
        <text class="workspace-task-shell-pin-label" x="340" y="-14" text-anchor="middle">יציאה</text>
        <line class="workspace-task-shell-pin" x1="0" y1="-240" x2="0" y2="-160" />
        <text class="workspace-task-shell-pin-label" x="0" y="-254" text-anchor="middle">בקרה</text>
      </g>`;
  }

  // The finished flip-flop card: a rounded box labelled "FF", with short pin stubs
  // (data left, control top, output right).
  function ffCardMarkup() {
    return `
      <g class="ff-card" aria-hidden="true">
        ${pinLine(-66, 0, -40, 0)}
        ${pinLine(0, -46, 0, -30)}
        ${pinLine(40, 0, 66, 0)}
        <rect class="usercard-body" x="-40" y="-30" width="80" height="60" rx="10" />
        <text class="arith-gate-pin-letter" x="0" y="${labelBaseline(labelFontSize("FF", 80, 28))}" text-anchor="middle" style="font-size:${labelFontSize("FF", 80, 28)}px">FF</text>
      </g>`;
  }

  function smokeMarkup() {
    return `
      <g class="nand-smoke" aria-hidden="true">
        <path class="smoke-wisp smoke-wisp-1" d="M0 -47 C-20 -62 6 -76 -10 -94 C-23 -108 -4 -122 -18 -138" />
        <path class="smoke-wisp smoke-wisp-2" d="M12 -47 C27 -64 6 -78 24 -98 C37 -113 14 -124 31 -143" />
        <path class="smoke-wisp smoke-wisp-3" d="M-8 -52 C4 -70 -17 -84 1 -104 C14 -118 -11 -130 4 -150" />
        <path class="smoke-haze" d="M-27 -62 C-8 -84 28 -82 37 -58 C25 -48 -9 -45 -27 -62 Z" />
      </g>`;
  }

  function charredNandMarkup() {
    return `
      <g class="nand-char" aria-hidden="true">
        <path class="nand-char-mark nand-char-mark-1" d="M-24 -30 C-6 -40 8 -30 3 -11 C-10 -10 -24 -15 -24 -30 Z" />
        <path class="nand-char-mark nand-char-mark-2" d="M13 3 C34 -4 47 12 35 29 C17 28 7 19 13 3 Z" />
        <path class="nand-char-crack" d="M-2 -36 L7 -17 L-1 0 L10 18 L4 36" />
      </g>`;
  }

  // Which of the seven segments (a top, b top-right, c bottom-right, d bottom,
  // e bottom-left, f top-left, g middle) light up for each decimal digit. A
  // primitive 7-segment display: "8" uses all seven lamps, "0" uses six (no g).
  const SEVEN_SEG = {
    "0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc",
    "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcdfg"
  };

  // One 7-segment glyph filling a tall cell (top-left x0,y0; size W×H). Lit lamps
  // use a neutral grey; unlit lamps stay a barely-there ghost so the figure-8
  // grid reads. Returns the seven <rect> segments.
  function sevenSegGlyph(ch, x0, y0, W, H, t) {
    const on = SEVEN_SEG[String(ch)] || "";
    const lit = "#cfcfd2", dim = "#26262b";
    const col = (k) => (on.indexOf(k) >= 0 ? lit : dim);
    const midY = y0 + H / 2;
    const hx = x0 + t * 0.7, hw = W - t * 1.4;      // horizontal segment span
    const vh = H / 2 - t * 1.3;                       // vertical segment length
    const hseg = (yy, k) => `<rect x="${hx}" y="${yy - t / 2}" width="${hw}" height="${t}" rx="${t / 2}" fill="${col(k)}" />`;
    const vseg = (xx, yy, k) => `<rect x="${xx - t / 2}" y="${yy}" width="${t}" height="${vh}" rx="${t / 2}" fill="${col(k)}" />`;
    return (
      hseg(y0, "a") +                                 // a: top
      hseg(midY, "g") +                               // g: middle
      hseg(y0 + H, "d") +                             // d: bottom
      vseg(x0, y0 + t * 0.7, "f") +                   // f: upper-left
      vseg(x0 + W, y0 + t * 0.7, "b") +               // b: upper-right
      vseg(x0, midY + t * 0.6, "e") +                 // e: lower-left
      vseg(x0 + W, midY + t * 0.6, "c")               // c: lower-right
    );
  }

  // Shared converter geometry so the placed pin (see converterPinX) lands exactly
  // on the visible bus-stub tip, whatever the digit count.
  const CONV_GEO = { glyphW: 26, glyphH: 64, t: 5, gap: 9, padX: 12, screenPadY: 4, margin: 8, ext: 46, H: 80, half: 5.5 };
  // Half the casing width for an n-digit converter (its left/right edge from the
  // centre).
  function converterBodyEdge(n) {
    const g = CONV_GEO;
    const screenW = Math.max(1, n) * g.glyphW + (Math.max(1, n) - 1) * g.gap + g.padX * 2;
    return screenW / 2 + g.margin;
  }
  // One mechanical counter (odometer) wheel filling a cell (top-left x0,y0; size
  // W×H). The set digit sits centred in a plain serif face, with its neighbours
  // peeking above/below to suggest a wheel you rotate. The housing strips that
  // clip those neighbours are drawn once by the caller (across the whole row).
  function counterWheelGlyph(ch, x0, y0, W, H) {
    const cx = x0 + W / 2, cy = y0 + H / 2;
    const nv = /[0-9]/.test(ch) ? Number(ch) : 0;
    const up = (nv + 1) % 10, dn = (nv + 9) % 10;
    const fs = Math.round(H * 0.42), step = Math.round(H * 0.36);
    const face = "#efe9d8", edge = "#b3a47e", ink = "#2b2620";
    const dig = (v, yy, op) => `<text x="${cx}" y="${yy}" text-anchor="middle" dominant-baseline="central" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="${fs}" fill="${ink}"${op < 1 ? ` opacity="${op}"` : ""}>${v}</text>`;
    return (
      `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="3" fill="${face}" stroke="${edge}" stroke-width="1" />` +
      dig(up, cy - step, 0.32) + dig(dn, cy + step, 0.32) + dig(nv, cy, 1)
    );
  }

  // The binary↔decimal converter schematic. A cream casing with one bus stub — on
  // the LEFT for bin→dec ("in") or the RIGHT for dec→bin ("out"). Centred on the
  // origin; returns inner markup (wrap in <svg> for a dialog, or a board
  // <g transform> for a placed component). The bin→dec reader shows its value on a
  // neutral-grey 7-segment screen; the dec→bin setter shows editable mechanical
  // counter wheels (plain digits) you click to rotate. Placed dec→bin converters
  // are interactive.
  function converterMarkup(dir, options = {}) {
    const digits = String(options.digits != null ? options.digits : "00000");
    const n = Math.max(1, digits.length);
    const g = CONV_GEO;
    const glyphW = g.glyphW, glyphH = g.glyphH, t = g.t, gap = g.gap, padX = g.padX, screenPadY = g.screenPadY;
    const dtot = n * glyphW + (n - 1) * gap;
    const screenW = dtot + padX * 2, screenH = glyphH + screenPadY * 2;
    const edge = converterBodyEdge(n), W = edge * 2, H = g.H, dx0 = -dtot / 2;
    const ext = g.ext, half = g.half;
    const clickable = dir === "out" && options.interactive;
    const cid = options.componentId ? esc(options.componentId) : "";
    // Cream casing.
    let s = `<rect x="${-edge}" y="${-H / 2}" width="${W}" height="${H}" rx="8" fill="#efe7d2" stroke="#2b2b2b" stroke-width="3" />`;
    if (dir === "out") {
      // Recessed housing that the wheels turn inside.
      s += `<rect x="${-screenW / 2}" y="${-screenH / 2}" width="${screenW}" height="${screenH}" rx="4" fill="#c9bd9a" stroke="#8a7c58" stroke-width="1.5" />`;
      const wheelTop = -glyphH / 2;
      for (let i = 0; i < n; i++) {
        const x0 = dx0 + i * (glyphW + gap);
        s += counterWheelGlyph(digits[i], x0, wheelTop, glyphW, glyphH);
      }
      // Housing lips (same colour as the recess) clip the neighbour digits top and
      // bottom, leaving a window that reads like an odometer slot.
      const lip = screenH * 0.27;
      s += `<rect x="${-screenW / 2}" y="${-screenH / 2}" width="${screenW}" height="${lip}" fill="#c9bd9a" />`;
      s += `<rect x="${-screenW / 2}" y="${screenH / 2 - lip}" width="${screenW}" height="${lip}" fill="#c9bd9a" />`;
      s += `<line x1="${-screenW / 2}" y1="${-screenH / 2 + lip}" x2="${screenW / 2}" y2="${-screenH / 2 + lip}" stroke="#00000026" stroke-width="1" />`;
      s += `<line x1="${-screenW / 2}" y1="${screenH / 2 - lip}" x2="${screenW / 2}" y2="${screenH / 2 - lip}" stroke="#ffffff30" stroke-width="1" />`;
      if (clickable) {
        // Each rotate hit-area covers ONLY its digit glyph (not the gaps, screen
        // padding or casing), so every non-digit point on the converter falls
        // through to the component-body drag — the whole part can be moved by
        // grabbing anywhere that isn't a digit.
        for (let i = 0; i < n; i++) {
          const x0 = dx0 + i * (glyphW + gap);
          s += `<rect x="${x0}" y="${-glyphH / 2}" width="${glyphW}" height="${glyphH}" fill="transparent" style="cursor:pointer" data-action="converter-digit" data-component-id="${cid}" data-digit-index="${i}" />`;
        }
      }
    } else {
      // bin→dec reader: neutral-grey 7-segment digits on a dark screen.
      s += `<rect x="${-screenW / 2}" y="${-screenH / 2}" width="${screenW}" height="${screenH}" rx="4" fill="#141416" stroke="#000" stroke-width="1.5" />`;
      for (let i = 0; i < n; i++) {
        const x0 = dx0 + i * (glyphW + gap);
        s += sevenSegGlyph(digits[i], x0, -glyphH / 2, glyphW, glyphH, t);
      }
    }
    // The bus stub (thick dashed bar), left for "in", right for "out".
    const bx1 = dir === "in" ? -edge - ext : edge;
    const bx2 = dir === "in" ? -edge : edge + ext;
    s += `<rect x="${bx1}" y="${-half}" width="${bx2 - bx1}" height="${half * 2}" fill="#111" />
      <line x1="${bx1 + 3}" y1="0" x2="${bx2 - 3}" y2="0" stroke="#e9e2cf" stroke-width="2.4" stroke-dasharray="6 3" />`;
    return s;
  }

  return { componentSvgFilenameForType, componentMarkup, converterMarkup, smokeMarkup, charredNandMarkup };
}
