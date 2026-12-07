// "Advice as gradients", drawn like a quick MS Paint sketch.
// Left: the dot follows one random piece of advice per step and goes nowhere.
// Right: each step offers several pieces of advice; the ones that don't point downhill on
// your own loss landscape fade out, and the dot follows the average of the rest.
(function () {
  var canvas = document.getElementById("grad-anim");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var PW = 380, PH = 340;              // one panel, in canvas units
  var MIN = { x: 245, y: 155 };        // bottom of the loss landscape
  var START = { x: 82, y: 268 };
  var RX = 120, RY = 88;               // outer contour radii
  var STEP_MS = 1150;
  var FONT = '"Comic Sans MS", "Comic Neue", "Chalkboard SE", "Marker Felt", cursive';
  var COL = { paper: "#ffffff", ink: "#111111", red: "#e3261b", green: "#1a9e1a", blue: "#1f5bff", gray: "#9a9a9a", trail: "#7fa7ff" };

  var stacked = false;                 // panels side by side, or stacked on narrow screens
  function layout() {
    stacked = canvas.parentElement.clientWidth < 560;
    var w = stacked ? PW : PW * 2, h = stacked ? PH * 2 : PH;
    var r = window.devicePixelRatio || 1;
    canvas.width = w * r; canvas.height = h * r;
    canvas.style.aspectRatio = w + " / " + h;
    ctx.setTransform(r, 0, 0, r, 0, 0);
  }

  // A fixed seed keeps the hand-drawn contours from shimmering between frames.
  var seed = 11;
  function srand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  var rings = [1, 0.7, 0.42, 0.16].map(function (s) {
    var pts = [], n = 40;
    for (var i = 0; i < n; i++) {
      var t = (i / n) * Math.PI * 2, j = 1 + (srand() - 0.5) * 0.06;
      pts.push([MIN.x + Math.cos(t) * RX * s * j, MIN.y + Math.sin(t) * RY * s * j]);
    }
    pts.push(pts[0]);
    return pts;
  });

  function wobbly(x1, y1, x2, y2, amp) {
    var len = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / len, ny = (x2 - x1) / len, pts = [];
    for (var i = 0; i <= 5; i++) {
      var t = i / 5, o = i === 0 || i === 5 ? 0 : (Math.random() - 0.5) * amp;
      pts.push([x1 + (x2 - x1) * t + nx * o, y1 + (y2 - y1) * t + ny * o]);
    }
    return pts;
  }
  function stroke(pts, color, width, dash, alpha, upto) {
    var n = upto == null ? pts.length : Math.max(2, Math.ceil(pts.length * upto));
    ctx.save();
    ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width;
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash(dash || []);
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < n; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke(); ctx.restore();
  }
  function arrow(a, grow, alpha) {
    if (alpha <= 0.01) return;
    var t = Math.min(1, grow);
    var x2 = a.x + a.dx * t, y2 = a.y + a.dy * t;
    stroke(a.pts, a.color, a.width, a.dash, alpha, t);
    if (t < 0.95) return;
    var ang = Math.atan2(a.dy, a.dx), hl = 6 + a.width * 2;
    stroke([[x2 - hl * Math.cos(ang - 0.5), y2 - hl * Math.sin(ang - 0.5)], [x2, y2], [x2 - hl * Math.cos(ang + 0.5), y2 - hl * Math.sin(ang + 0.5)]], a.color, a.width, null, alpha);
  }
  function makeArrow(x, y, dx, dy, color, width, dash) {
    return { x: x, y: y, dx: dx, dy: dy, color: color, width: width, dash: dash, pts: wobbly(x, y, x + dx, y + dy, 2.4) };
  }
  function downhill(p) {
    var gx = (p.x - MIN.x) / (RX * RX), gy = (p.y - MIN.y) / (RY * RY), n = Math.hypot(gx, gy) || 1;
    return { x: -gx / n, y: -gy / n };
  }
  function clampToPanel(p) { return { x: Math.min(PW - 25, Math.max(25, p.x)), y: Math.min(PH - 25, Math.max(55, p.y)) }; }

  // Left panel: one random piece of advice per step, pulled back if it drifts far from the start.
  function leftStep(s) {
    var ang = Math.random() * Math.PI * 2;
    var away = Math.hypot(s.pos.x - START.x, s.pos.y - START.y);
    if (away > 55) ang = Math.atan2(START.y - s.pos.y, START.x - s.pos.x) + (Math.random() - 0.5) * 2.2;
    var len = 38 + Math.random() * 30;
    var to = clampToPanel({ x: s.pos.x + Math.cos(ang) * len, y: s.pos.y + Math.sin(ang) * len });
    s.arrows = [makeArrow(s.pos.x, s.pos.y, to.x - s.pos.x, to.y - s.pos.y, COL.red, 3)];
    s.move = { from: s.pos, to: to };
  }
  // Right panel: five pieces of advice; keep the ones that point downhill and follow their average.
  function rightStep(s) {
    var d = downhill(s.pos), kept = [], dropped = [];
    for (var i = 0; i < 5; i++) {
      var ang = Math.random() * Math.PI * 2, len = 38 + Math.random() * 26;
      var v = { x: Math.cos(ang) * len, y: Math.sin(ang) * len };
      ((v.x * d.x + v.y * d.y) / len > 0.3 ? kept : dropped).push(v);
    }
    if (!kept.length) { var a0 = Math.atan2(d.y, d.x) + (Math.random() - 0.5) * 0.8; kept.push({ x: Math.cos(a0) * 45, y: Math.sin(a0) * 45 }); }
    var mx = 0, my = 0;
    kept.forEach(function (v) { mx += v.x / kept.length; my += v.y / kept.length; });
    var dist = Math.hypot(MIN.x - s.pos.x, MIN.y - s.pos.y), ml = Math.hypot(mx, my) || 1;
    var stepLen = Math.min(58, dist * 0.55, ml * 1.4);
    if (dist < 14) { mx = MIN.x - s.pos.x; my = MIN.y - s.pos.y; stepLen = dist; ml = dist || 1; }
    var avg = { x: (mx / ml) * stepLen, y: (my / ml) * stepLen };
    s.arrows = kept.map(function (v) { return makeArrow(s.pos.x, s.pos.y, v.x, v.y, COL.red, 2.5); })
      .concat(dropped.map(function (v) { var a = makeArrow(s.pos.x, s.pos.y, v.x, v.y, COL.gray, 2, [4, 6]); a.ignored = true; return a; }));
    s.avg = makeArrow(s.pos.x, s.pos.y, avg.x, avg.y, COL.green, 5);
    s.move = { from: s.pos, to: { x: s.pos.x + avg.x, y: s.pos.y + avg.y } };
  }

  function fresh() { return { pos: { x: START.x, y: START.y }, trail: [{ x: START.x, y: START.y }], arrows: [], avg: null, move: null, done: 0 }; }
  var L = fresh(), R = fresh();
  leftStep(L); rightStep(R);

  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

  function drawPanel(s, right, phase) {
    ctx.fillStyle = COL.paper; ctx.fillRect(0, 0, PW, PH);
    rings.forEach(function (pts) { stroke(pts, COL.ink, 2, null, 0.85); });
    ctx.fillStyle = COL.ink; ctx.font = "bold 18px " + FONT; ctx.textAlign = "center"; ctx.fillText("x", MIN.x, MIN.y + 6);
    ctx.textAlign = "left"; ctx.font = "17px " + FONT;
    ctx.fillText(right ? "advice that fits you" : "everyone's advice", 16, 30);

    if (s.trail.length > 1) stroke(s.trail.map(function (p) { return [p.x, p.y]; }), COL.trail, 2, [2, 5], 0.9);

    // phase in [0, 1): arrows grow (0-0.3), dot moves (0.35-0.75), arrows fade (0.75-1)
    var grow = phase / 0.3, fade = phase < 0.75 ? 1 : 1 - (phase - 0.75) / 0.25;
    s.arrows.forEach(function (a) {
      var al = fade;
      if (a.ignored && phase > 0.3) al = Math.max(0, 1 - (phase - 0.3) / 0.25) * 0.9;
      arrow(a, grow, al);
    });
    if (right && s.avg) arrow(s.avg, (phase - 0.25) / 0.15, fade);

    var p = s.pos;
    if (s.move && phase >= 0.35) {
      var t = ease(Math.min(1, (phase - 0.35) / 0.4));
      p = { x: s.move.from.x + (s.move.to.x - s.move.from.x) * t, y: s.move.from.y + (s.move.to.y - s.move.from.y) * t };
    }
    ctx.fillStyle = COL.blue; ctx.strokeStyle = COL.ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  function drawAll(phaseL, phaseR) {
    var w = stacked ? PW : PW * 2, h = stacked ? PH * 2 : PH;
    ctx.clearRect(0, 0, w, h);
    ctx.save(); drawPanel(L, false, phaseL); ctx.restore();
    ctx.save(); ctx.translate(stacked ? 0 : PW, stacked ? PH : 0); drawPanel(R, true, phaseR); ctx.restore();
    // hand-drawn divider between the panels
    var div = stacked ? wobbly(10, PH, PW - 10, PH, 0) : wobbly(PW, 10, PW, PH - 10, 0);
    stroke(div, COL.ink, 3, null, 1);
  }

  function finishStep(s, right) {
    s.pos = s.move.to;
    s.trail.push({ x: s.pos.x, y: s.pos.y });
    if (s.trail.length > 30) s.trail.shift();
    if (right && Math.hypot(MIN.x - s.pos.x, MIN.y - s.pos.y) < 3) return "arrived";
    return "next";
  }

  layout();
  if (reduce) {
    // Static frame: run the steps without animating and draw where each dot ends up.
    for (var i = 0; i < 14; i++) { finishStep(L, false); leftStep(L); }
    for (var k = 0; k < 14; k++) { if (finishStep(R, true) === "arrived") break; rightStep(R); }
    L.arrows = []; R.arrows = []; R.avg = null; L.move = null; R.move = null;
    drawAll(0.5, 0.5);
    window.addEventListener("resize", function () { layout(); drawAll(0.5, 0.5); });
    return;
  }

  var visible = true, t0 = null, last = null, holdUntil = 0, stepIndex = 0;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(canvas);
  }
  window.addEventListener("resize", layout);

  function frame(now) {
    if (t0 === null) t0 = now;
    if (!visible && last !== null) { t0 += now - last; last = now; requestAnimationFrame(frame); return; } // pause off screen
    last = now;
    if (visible) {
      var elapsed = now - t0, idx = Math.floor(elapsed / STEP_MS), phase = (elapsed % STEP_MS) / STEP_MS;
      while (stepIndex < idx) {
        stepIndex++;
        finishStep(L, false); leftStep(L);
        if (now < holdUntil) continue;
        if (finishStep(R, true) === "arrived") { R.arrows = []; R.avg = null; R.move = null; R.done = now; holdUntil = now + 1800; }
        else rightStep(R);
      }
      if (R.done && now >= holdUntil) { R = fresh(); rightStep(R); R.done = 0; }
      drawAll(phase, R.move ? phase : 0.5);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
