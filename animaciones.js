/* Motion for Academia Logaritmo.
   Static markup stays readable without this file.
   prefers-reduced-motion skips every animation. */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.__logoAnim = true;

  /* ---------- price counter (display only; the calculator owns the maths) ---------- */
  var shown = 0, hasPrice = false, priceRaf = 0;
  function euros(n) {
    return n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  window.animaPrecioLog = function (elDet, total, hayConsultar) {
    var el = elDet && elDet.querySelector(".sim-res__precio");
    if (total == null || !el) {
      hasPrice = false;
      shown = 0;
      cancelAnimationFrame(priceRaf);
      return;
    }
    var suffix = " \u20ac" + (hayConsultar ? " +" : "");
    var to = total;
    var from = hasPrice ? shown : 0;
    hasPrice = true;
    cancelAnimationFrame(priceRaf);
    if (reduce || Math.abs(to - from) < 0.005) {
      shown = to;
      el.textContent = euros(to) + suffix;
      return;
    }
    var t0 = performance.now();
    var dur = 640;
    (function frame(now) {
      var p = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      if (p >= 1) {
        shown = to;
        el.textContent = euros(to) + suffix;
        return;
      }
      shown = from + (to - from) * e;
      el.textContent = euros(shown) + suffix;
      priceRaf = requestAnimationFrame(frame);
    })(t0);
  };

  /* ---------- logo: atom, salt lattice, solar system, then logarithmic forms ---------- */
  var CX = 874, CY = 133.5, LA = 539.1533290846429, LB = -0.31;
  var T_IN = 8.73058406949642, T_OUT = -0.12237672170707943;
  var FCX = 1046.5, FCY = 242;
  var NS = 220;
  var FRAME = { x: 662.5, y: 3.5, w: 769, h: 478 };
  var NSURI = "http://www.w3.org/2000/svg";
  var A_LIFT = 18;
  var A_NOD = -2.6;
  var easeSettle = bezier(0.18, 0.72, 0.22, 1);

  function clamp01(t) { return t < 0 ? 0 : t > 1 ? 1 : t; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function bezier(p1x, p1y, p2x, p2y) {
    function sample(a, b, t) { return ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t; }
    function slope(a, b, t) { return 3 * (1 - 3 * b + 3 * a) * t * t + 2 * (3 * b - 6 * a) * t + 3 * a; }
    return function (x) {
      x = clamp01(x);
      if (x === 0 || x === 1) return x;
      var t = x, i, s, d;
      for (i = 0; i < 6; i++) {
        s = slope(p1x, p2x, t);
        if (Math.abs(s) < 1e-6) break;
        d = sample(p1x, p2x, t) - x;
        t -= d / s;
      }
      return sample(p1y, p2y, clamp01(t));
    };
  }
  var easeDraw = bezier(0.45, 0.02, 0.18, 1);
  var easeOut = bezier(0.22, 1, 0.36, 1);
  var easeInOut = bezier(0.65, 0, 0.35, 1);
  var easeMorph = bezier(0.55, 0.02, 0.2, 1);
  function span(t, a, b) { return clamp01((t - a) / (b - a)); }
  function gate(u, center, width) {
    return Math.max(0, 1 - Math.abs(u - center) / width);
  }

  function svgEl(name, attrs) {
    var n = document.createElementNS(NSURI, name), k;
    for (k in attrs) if (attrs.hasOwnProperty(k)) n.setAttribute(k, attrs[k]);
    return n;
  }

  function logPts(cx, cy, a, b, rot, t0, t1) {
    var pts = new Array(NS + 1), i, th, r;
    for (i = 0; i <= NS; i++) {
      th = t0 + (t1 - t0) * (i / NS);
      r = a * Math.exp(b * th);
      pts[i] = [cx + r * Math.cos(th + rot), cy + r * Math.sin(th + rot)];
    }
    return pts;
  }
  function fermatPts(cx, cy, k, rot, tmax) {
    var pts = new Array(NS + 1), i, th, r;
    for (i = 0; i <= NS; i++) {
      th = 0.35 + (tmax - 0.35) * (i / NS);
      r = k * Math.sqrt(th);
      pts[i] = [cx + r * Math.cos(th + rot), cy + r * Math.sin(th + rot)];
    }
    return pts;
  }
  function mixPts(A, B, t) {
    var o = new Array(A.length), i;
    for (i = 0; i < A.length; i++) o[i] = [lerp(A[i][0], B[i][0], t), lerp(A[i][1], B[i][1], t)];
    return o;
  }
  function dOf(pts, frac) {
    var m = Math.max(2, Math.round((pts.length - 1) * frac) + 1);
    var d = "M" + pts[0][0].toFixed(2) + " " + pts[0][1].toFixed(2), i;
    for (i = 1; i < m; i++) d += "L" + pts[i][0].toFixed(2) + " " + pts[i][1].toFixed(2);
    return d;
  }
  function parsePoly(d) {
    var pts = [], re = /[ML]\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g, m;
    while ((m = re.exec(d))) pts.push([+m[1], +m[2]]);
    return pts;
  }
  function resample(pts, n) {
    if (!pts.length) return pts;
    if (pts.length === n) return pts;
    var out = new Array(n), i, x, i0, i1, f;
    for (i = 0; i < n; i++) {
      x = (pts.length - 1) * (i / (n - 1));
      i0 = Math.floor(x);
      i1 = Math.min(pts.length - 1, i0 + 1);
      f = x - i0;
      out[i] = [lerp(pts[i0][0], pts[i1][0], f), lerp(pts[i0][1], pts[i1][1], f)];
    }
    return out;
  }

  function originalCurve() {
    var node = document.querySelector("#logoSpiralStatic path");
    return (node && node.getAttribute("d")) || "";
  }
  function logoPts() {
    var parsed = parsePoly(originalCurve());
    if (parsed.length >= 2) return resample(parsed, NS + 1);
    return logPts(CX, CY, LA, LB, 0, T_IN, T_OUT);
  }

  var OPEN = logPts(FCX, FCY, 22, 0.205, -0.9, 0.28, 10.2);
  var NAUT = logPts(FCX, FCY, 12.2, 0.168, -0.32, 0.38, 13.4);
  var SUNF = fermatPts(FCX, FCY, 32, -0.5, 16.8);
  var GAL = logPts(FCX, FCY, 24, 0.255, 0.32, 0.2, 7.55);
  var GAL2 = logPts(FCX, FCY, 24, 0.255, 0.32 + Math.PI, 0.2, 7.55);
  var HUR = logPts(FCX, FCY, 16, 0.33, 1.12, 0.18, 6.55);

  function formAt(u, home) {
    var stops = [
      [0.492, OPEN], [0.545, OPEN],
      [0.585, NAUT], [0.628, NAUT],
      [0.668, SUNF], [0.712, SUNF],
      [0.752, GAL], [0.798, GAL],
      [0.832, HUR], [0.868, HUR],
      [0.932, home], [1, home]
    ];
    var i, spanU, e;
    for (i = 0; i < stops.length - 1; i++) {
      if (u <= stops[i + 1][0] || i === stops.length - 2) {
        spanU = stops[i + 1][0] - stops[i][0];
        e = spanU ? easeMorph(span(u, stops[i][0], stops[i + 1][0])) : 0;
        if (stops[i][1] === stops[i + 1][1]) return stops[i][1];
        return mixPts(stops[i][1], stops[i + 1][1], e);
      }
    }
    return home;
  }

  function restFrame(frameEl) {
    if (!frameEl) return;
    frameEl.style.strokeDasharray = "none";
    frameEl.style.strokeDashoffset = "0";
    frameEl.style.filter = "";
  }

  function splitLoga(d) {
    var cut = d.lastIndexOf("M");
    if (cut <= 0) return null;
    return { stem: d.slice(0, cut), base: d.slice(cut) };
  }

  function glyph(d, fill, shadow) {
    var outer = svgEl("g", shadow ? { transform: "translate(12 13)" } : {});
    var inner = svgEl("g", { transform: "translate(0,486) scale(0.1,-0.1)" });
    inner.appendChild(svgEl("path", { d: d, fill: fill }));
    outer.appendChild(inner);
    return outer;
  }

  function clearWordStage(svg) {
    var word = svg.querySelector(".logo-word");
    var extras, i, uses;
    if (!word) return;
    uses = word.querySelectorAll("use");
    for (i = 0; i < uses.length; i++) uses[i].style.opacity = "";
    extras = [];
    for (i = 0; i < word.childNodes.length; i++) {
      if (word.childNodes[i].getAttribute && word.childNodes[i].getAttribute("data-logo-stage")) extras.push(word.childNodes[i]);
    }
    for (i = 0; i < extras.length; i++) word.removeChild(extras[i]);
    word.style.opacity = "";
    word.style.transform = "";
  }

  /* Temporary split of loga so the subscript a can settle without changing the static mark. */
  function stageWord(svg) {
    var word = svg.querySelector(".logo-word");
    var gold = document.querySelector("#logoLoga path");
    var shade = document.querySelector("#logoLogaS path");
    var goldSplit, shadeSplit, uses, i, aShade, aGold;
    clearWordStage(svg);
    if (!word || !gold || !shade) return null;
    goldSplit = splitLoga(gold.getAttribute("d") || "");
    shadeSplit = splitLoga(shade.getAttribute("d") || "");
    if (!goldSplit || !shadeSplit) return null;
    uses = word.querySelectorAll("use");
    for (i = 0; i < uses.length; i++) {
      if ((uses[i].getAttribute("href") || "").indexOf("logoLoga") !== -1) uses[i].style.opacity = "0";
    }
    var shadeStem = glyph(shadeSplit.stem, "#6c6e47", true);
    var goldStem = glyph(goldSplit.stem, "#f7b733", false);
    shadeStem.setAttribute("data-logo-stage", "1");
    goldStem.setAttribute("data-logo-stage", "1");
    word.insertBefore(shadeStem, word.firstChild);
    word.insertBefore(goldStem, shadeStem.nextSibling);
    aShade = svgEl("g", { "data-logo-stage": "1", "data-logo-a": "1" });
    aShade.appendChild(glyph(shadeSplit.base, "#6c6e47", true));
    aGold = svgEl("g", { "data-logo-stage": "1", "data-logo-a": "1" });
    aGold.appendChild(glyph(goldSplit.base, "#f7b733", false));
    var ritmo = word.querySelector('use[href="#logoRitmoS"]');
    word.insertBefore(aShade, ritmo);
    word.insertBefore(aGold, ritmo);
    return {
      shade: aShade,
      gold: aGold,
      shadePivot: pivotOf(aShade),
      goldPivot: pivotOf(aGold)
    };
  }

  function pivotOf(group) {
    var path = group.querySelector("path");
    var svg = group.ownerSVGElement;
    var box, frame, vb;
    if (!path || !svg || !svg.viewBox) return { x: 550, y: 300 };
    box = path.getBoundingClientRect();
    frame = svg.getBoundingClientRect();
    vb = svg.viewBox.baseVal;
    if (!frame.width || !frame.height || !box.width) return { x: 550, y: 300 };
    return {
      x: (box.left + box.width / 2 - frame.left) * vb.width / frame.width,
      y: (box.top + box.height * 0.62 - frame.top) * vb.height / frame.height
    };
  }

  function placeBase(group, pivot, lift, nod) {
    if (!group || !pivot) return;
    group.setAttribute(
      "transform",
      "translate(0 " + lift.toFixed(2) + ") translate(" + pivot.x.toFixed(2) + " " + pivot.y.toFixed(2) +
        ") rotate(" + nod.toFixed(2) + ") translate(" + (-pivot.x).toFixed(2) + " " + (-pivot.y).toFixed(2) + ")"
    );
  }

  /* remain=1 keeps the base a raised and slightly tipped; remain=0 is the exact subscript pose. */
  function setBaseDrop(stage, remain) {
    if (!stage) return;
    placeBase(stage.shade, stage.shadePivot, -A_LIFT * remain, A_NOD * remain);
    placeBase(stage.gold, stage.goldPivot, -A_LIFT * remain, A_NOD * remain);
  }

  function holdOriginal(svg) {
    var wordEl = svg.querySelector(".logo-word");
    var frameEl = svg.querySelector(".logo-frame");
    var stat = svg.querySelector(".logo-static");
    var scene = svg.querySelector(".logo-scene");
    restFrame(frameEl);
    clearWordStage(svg);
    if (wordEl) {
      wordEl.style.opacity = "1";
      wordEl.style.transform = "none";
    }
    svg.classList.add("is-word");
    if (stat) {
      stat.style.transition = "none";
      stat.style.opacity = "1";
    }
    if (scene) scene.textContent = "";
    svg._held = true;
  }

  function clearLogoMotion(svg) {
    var wordEl = svg.querySelector(".logo-word");
    var frameEl = svg.querySelector(".logo-frame");
    var stat = svg.querySelector(".logo-static");
    var scene = svg.querySelector(".logo-scene");
    if (stat) {
      stat.style.transition = "none";
      stat.style.opacity = "1";
    }
    svg.classList.add("is-word");
    svg.classList.remove("is-playing");
    clearWordStage(svg);
    if (wordEl) {
      wordEl.style.opacity = "";
      wordEl.style.transform = "";
    }
    if (frameEl) {
      frameEl.style.strokeDasharray = "";
      frameEl.style.strokeDashoffset = "";
      frameEl.style.filter = "";
    }
    if (scene) scene.textContent = "";
    if (stat) {
      void stat.getBoundingClientRect();
      stat.style.transition = "";
      stat.style.opacity = "";
    }
    svg._playing = false;
    svg._held = false;
    svg._ghost = 0;
    svg._stage = null;
  }

  function construction() {
    var x = FRAME.x, y = FRAME.y, h = FRAME.h;
    var g = svgEl("g", { "class": "logo-construct", fill: "none", "stroke-linecap": "round" });
    g.appendChild(svgEl("line", {
      x1: x + h, y1: y + 14, x2: x + h, y2: y + h - 14,
      stroke: "#f0c56a", "stroke-width": "1.15", "vector-effect": "non-scaling-stroke",
      opacity: "0", "data-role": "cut"
    }));
    g.appendChild(svgEl("line", {
      x1: CX - 26, y1: CY, x2: CX + 26, y2: CY,
      stroke: "#f0c56a", "stroke-width": "1.2", "vector-effect": "non-scaling-stroke",
      opacity: "0", "data-role": "tick"
    }));
    g.appendChild(svgEl("line", {
      x1: CX, y1: CY - 26, x2: CX, y2: CY + 26,
      stroke: "#f0c56a", "stroke-width": "1.2", "vector-effect": "non-scaling-stroke",
      opacity: "0", "data-role": "tick"
    }));
    return g;
  }

  function orbitPoint(cx, cy, rx, ry, rot, ang) {
    var x = rx * Math.cos(ang), y = ry * Math.sin(ang);
    var c = Math.cos(rot), s = Math.sin(rot);
    return [cx + x * c - y * s, cy + x * s + y * c];
  }

  function latticePoint(i, j, k, scale) {
    var x = i - 1, y = j - 1, z = k - 0.5;
    return [FCX + (x - z) * 58 * scale, FCY + (x + z) * 30 * scale - y * 62 * scale];
  }

  function buildScience(scene) {
    var atom = svgEl("g", { fill: "none", opacity: "0" });
    var lattice = svgEl("g", { opacity: "0" });
    var solar = svgEl("g", { fill: "none", opacity: "0" });
    var orbits = [], electrons = [], ions = [], bonds = [], planets = [], rings = [];
    var i, j, k, n, a, b;
    scene.appendChild(atom);
    scene.appendChild(lattice);
    scene.appendChild(solar);

    atom.appendChild(svgEl("circle", {
      cx: String(FCX), cy: String(FCY), r: "15",
      fill: "#f7b733", stroke: "none"
    }));
    for (i = 0; i < 3; i++) {
      orbits.push(svgEl("ellipse", {
        cx: String(FCX), cy: String(FCY), rx: "148", ry: "54",
        stroke: "url(#logoSpiralGold)", "stroke-width": "3.6",
        transform: "rotate(" + (i * 60) + " " + FCX + " " + FCY + ")"
      }));
      atom.appendChild(orbits[i]);
      electrons.push(svgEl("circle", { r: "7.2", fill: "#f6d7a4", stroke: "none" }));
      atom.appendChild(electrons[i]);
    }

    for (k = 0; k < 2; k++) {
      for (j = 0; j < 3; j++) {
        for (i = 0; i < 3; i++) {
          ions.push({ i: i, j: j, k: k, cl: ((i + j + k) % 2) === 0, node: null });
        }
      }
    }
    for (n = 0; n < ions.length; n++) {
      a = ions[n];
      for (b = n + 1; b < ions.length; b++) {
        var d = Math.abs(a.i - ions[b].i) + Math.abs(a.j - ions[b].j) + Math.abs(a.k - ions[b].k);
        if (d === 1) {
          bonds.push({ a: n, b: b, node: svgEl("line", {
            stroke: "#e2b15a", "stroke-width": "3.1", "stroke-linecap": "round"
          }) });
          lattice.appendChild(bonds[bonds.length - 1].node);
        }
      }
    }
    for (n = 0; n < ions.length; n++) {
      ions[n].node = svgEl("circle", {
        r: ions[n].cl ? "11.5" : "7.6",
        fill: ions[n].cl ? "#f0c56a" : "#f7b733",
        stroke: "none"
      });
      lattice.appendChild(ions[n].node);
    }

    solar.appendChild(svgEl("circle", {
      cx: String(FCX), cy: String(FCY), r: "18",
      fill: "#f7b733", stroke: "none", "data-sun": "1"
    }));
    for (i = 0; i < 3; i++) {
      rings.push(svgEl("ellipse", {
        cx: String(FCX), cy: String(FCY),
        rx: String(62 + i * 42), ry: String(28 + i * 18),
        stroke: "url(#logoSpiralGold)", "stroke-width": "3.2",
        transform: "rotate(-18 " + FCX + " " + FCY + ")"
      }));
      solar.appendChild(rings[i]);
      planets.push(svgEl("circle", {
        r: String(5.4 + i * 0.8), fill: i === 1 ? "#f6d7a4" : "#f0c56a", stroke: "none"
      }));
      solar.appendChild(planets[i]);
    }
    return { atom: atom, lattice: lattice, solar: solar, electrons: electrons, ions: ions, bonds: bonds, planets: planets };
  }

  function paintScience(sci, u, t) {
    var atomIn = easeOut(span(u, 0.04, 0.10));
    var atomOut = easeInOut(span(u, 0.172, 0.208));
    var latIn = easeInOut(span(u, 0.198, 0.242));
    var latOut = easeInOut(span(u, 0.312, 0.348));
    var solIn = easeInOut(span(u, 0.338, 0.388));
    var solOut = easeInOut(span(u, 0.458, 0.508));
    var atomOp = atomIn * (1 - atomOut);
    var latOp = latIn * (1 - latOut);
    var solOp = solIn * (1 - solOut);
    var i, p, ang, pt, home, dest, fade, scale;
    sci.atom.setAttribute("opacity", atomOp.toFixed(3));
    sci.lattice.setAttribute("opacity", latOp.toFixed(3));
    sci.solar.setAttribute("opacity", solOp.toFixed(3));

    for (i = 0; i < 3; i++) {
      ang = t * (0.0024 + i * 0.0007) + i * 1.7;
      p = orbitPoint(FCX, FCY, 148, 54, i * Math.PI / 3, ang);
      if (atomOut > 0) {
        p = [lerp(p[0], FCX, atomOut * 0.55), lerp(p[1], FCY, atomOut * 0.55)];
      }
      sci.electrons[i].setAttribute("cx", p[0].toFixed(2));
      sci.electrons[i].setAttribute("cy", p[1].toFixed(2));
    }

    scale = 0.78 + 0.22 * latIn;
    if (latOut > 0) scale = lerp(scale, 0.22, latOut);
    for (i = 0; i < sci.ions.length; i++) {
      home = latticePoint(sci.ions[i].i, sci.ions[i].j, sci.ions[i].k, scale);
      dest = home;
      fade = 1;
      if (latOut > 0) {
        if (sci.ions[i].i === 1 && sci.ions[i].j === 1 && sci.ions[i].k === 0) dest = [FCX, FCY];
        else if (i < 3) {
          dest = orbitPoint(FCX, FCY, 62 + i * 42, 28 + i * 18, -18 * Math.PI / 180, t * 0.0011 + i * 2.1);
        } else {
          dest = [FCX, FCY];
          fade = 1 - latOut;
        }
        home = [lerp(home[0], dest[0], latOut), lerp(home[1], dest[1], latOut)];
      }
      sci.ions[i].node.setAttribute("cx", home[0].toFixed(2));
      sci.ions[i].node.setAttribute("cy", home[1].toFixed(2));
      sci.ions[i].node.setAttribute("opacity", fade.toFixed(3));
    }
    for (i = 0; i < sci.bonds.length; i++) {
      p = sci.ions[sci.bonds[i].a].node;
      pt = sci.ions[sci.bonds[i].b].node;
      sci.bonds[i].node.setAttribute("x1", p.getAttribute("cx"));
      sci.bonds[i].node.setAttribute("y1", p.getAttribute("cy"));
      sci.bonds[i].node.setAttribute("x2", pt.getAttribute("cx"));
      sci.bonds[i].node.setAttribute("y2", pt.getAttribute("cy"));
      sci.bonds[i].node.setAttribute("opacity", (1 - latOut).toFixed(3));
    }

    for (i = 0; i < 3; i++) {
      ang = t * (0.00115 - i * 0.00018) + i * 2.1;
      p = orbitPoint(FCX, FCY, 62 + i * 42, 28 + i * 18, -18 * Math.PI / 180, ang);
      sci.planets[i].setAttribute("cx", p[0].toFixed(2));
      sci.planets[i].setAttribute("cy", p[1].toFixed(2));
    }
    return solOut;
  }

  function playLogo(svg) {
    if (reduce) return;
    var scene = svg.querySelector(".logo-scene");
    if (!scene) return;
    cancelAnimationFrame(svg._raf);
    cancelAnimationFrame(svg._hoverRaf);
    scene.textContent = "";
    clearWordStage(svg);
    var gen = (svg._gen || 0) + 1;
    svg._gen = gen;
    svg._playing = true;
    svg._held = false;
    svg._ghost = 0;
    svg.classList.add("is-playing");
    svg.classList.remove("is-word");

    var wordEl = svg.querySelector(".logo-word");
    var stage = stageWord(svg);
    svg._stage = stage;
    if (wordEl) {
      wordEl.style.opacity = "0";
      wordEl.style.transform = "translateY(6px)";
    }
    setBaseDrop(stage, 1);

    var frameEl = svg.querySelector(".logo-frame");
    if (frameEl) {
      frameEl._len = frameEl.getTotalLength();
      frameEl.style.strokeDasharray = String(frameEl._len);
      frameEl.style.strokeDashoffset = String(frameEl._len);
    }

    var home = logoPts();
    var curve = originalCurve();
    var main = svgEl("path", {
      fill: "none",
      stroke: "url(#logoSpiralGold)",
      "stroke-width": "8.5",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    });
    scene.appendChild(main);

    var arm = svgEl("path", {
      d: dOf(GAL2, 1),
      fill: "none",
      stroke: "url(#logoSpiralGold)",
      "stroke-width": "6.2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      opacity: "0"
    });
    scene.appendChild(arm);

    var chambers = svgEl("g", { fill: "none", stroke: "#f0c56a", "stroke-linecap": "round" });
    scene.appendChild(chambers);
    var seeds = svgEl("g", { fill: "#e2b15a" });
    scene.appendChild(seeds);
    var stars = svgEl("g", { fill: "#f6d7a4" });
    scene.appendChild(stars);
    var eye = svgEl("circle", {
      cx: String(FCX), cy: String(FCY), r: "28",
      fill: "none", stroke: "#f3d7a4", "stroke-width": "4.2",
      opacity: "0"
    });
    scene.appendChild(eye);

    var shade = svgEl("circle", { cx: "889.5", cy: "159.6", r: "15.5", fill: "#6c6e47", opacity: "0" });
    var bead = svgEl("circle", { cx: "877.5", cy: "146.6", r: "15.5", fill: "#f7b733", opacity: "0" });
    scene.appendChild(shade);
    scene.appendChild(bead);
    var science = buildScience(scene);

    var motifKey = "";
    function syncMotifs(u) {
      var ch = gate(u, 0.606, 0.055);
      var seed = gate(u, 0.690, 0.055);
      var gal = Math.max(gate(u, 0.775, 0.055), gate(u, 0.825, 0.03) * 0.22);
      var eyeOp = gate(u, 0.850, 0.04);
      var key = [ch.toFixed(3), seed.toFixed(3), gal.toFixed(3), eyeOp.toFixed(3)].join("|");
      var i, th, r1, r0, n, rr, p, q;
      if (key === motifKey) return;
      motifKey = key;
      chambers.textContent = "";
      seeds.textContent = "";
      stars.textContent = "";
      if (ch > 0.04) {
        for (i = 0; i < 6; i++) {
          th = 0.38 + (13.4 - 0.38) * (0.36 + 0.54 * i / 6);
          r1 = 12.2 * Math.exp(0.168 * th);
          r0 = 12.2 * Math.exp(0.168 * (th - Math.PI * 2));
          if (r0 < 14) continue;
          chambers.appendChild(svgEl("line", {
            x1: (FCX + r0 * Math.cos(th - 0.32)).toFixed(2),
            y1: (FCY + r0 * Math.sin(th - 0.32)).toFixed(2),
            x2: (FCX + r1 * Math.cos(th - 0.32)).toFixed(2),
            y2: (FCY + r1 * Math.sin(th - 0.32)).toFixed(2),
            stroke: "#f0c56a",
            "stroke-width": "4.4",
            "stroke-linecap": "round",
            opacity: (ch * 0.72).toFixed(3)
          }));
        }
      }
      if (seed > 0.04) {
        for (n = 1; n <= 32; n++) {
          rr = 19.2 * Math.sqrt(n);
          if (rr > 152) break;
          seeds.appendChild(svgEl("circle", {
            cx: (FCX + rr * Math.cos(n * Math.PI * (3 - Math.sqrt(5)) - 0.5)).toFixed(2),
            cy: (FCY + rr * Math.sin(n * Math.PI * (3 - Math.sqrt(5)) - 0.5)).toFixed(2),
            r: (5.2 + n * 0.04).toFixed(2),
            opacity: (seed * Math.min(1, 1.12 - n / 38)).toFixed(3)
          }));
        }
      }
      arm.setAttribute("opacity", (gal * 0.82).toFixed(3));
      if (gal > 0.04) {
        for (i = 0; i < 6; i++) {
          p = GAL[28 + i * 28];
          q = GAL2[36 + i * 26];
          if (p) stars.appendChild(svgEl("circle", { cx: p[0].toFixed(2), cy: p[1].toFixed(2), r: "4.2", opacity: (gal * 0.85).toFixed(3) }));
          if (q) stars.appendChild(svgEl("circle", { cx: q[0].toFixed(2), cy: q[1].toFixed(2), r: "3.4", opacity: (gal * 0.68).toFixed(3) }));
        }
      }
      eye.setAttribute("opacity", (eyeOp * 0.88).toFixed(3));
    }

    var t0 = performance.now();
    var DUR = 7000;

    function frame(now) {
      if (svg._gen !== gen) return;
      var t = Math.min(DUR, now - t0);
      var u = t / DUR;
      var pts, draw, dots, word, drop;

      if (u >= 0.975) {
        if (!svg._held) holdOriginal(svg);
        if (u < 1) svg._raf = requestAnimationFrame(frame);
        else {
          clearLogoMotion(svg);
          svg._gen = gen + 1;
        }
        return;
      }

      if (frameEl) {
        var framed = easeInOut(span(u, 0.00, 0.10));
        if (framed >= 1) restFrame(frameEl);
        else {
          frameEl.style.strokeDasharray = String(frameEl._len);
          frameEl.style.strokeDashoffset = String(frameEl._len * (1 - framed));
        }
      }

      paintScience(science, u, t * 5500 / DUR);
      pts = formAt(u, home);
      draw = u < 0.492 ? 0 : (u < 0.545 ? easeDraw(span(u, 0.492, 0.545)) : 1);
      if (u >= 0.932 && curve) main.setAttribute("d", curve);
      else main.setAttribute("d", dOf(pts, Math.max(draw, 0.02)));
      main.setAttribute("opacity", draw > 0 ? "1" : "0");
      syncMotifs(u);

      dots = easeOut(span(u, 0.905, 0.952));
      if (u >= 0.952) dots = 1;
      shade.setAttribute("opacity", dots.toFixed(3));
      bead.setAttribute("opacity", dots.toFixed(3));
      shade.setAttribute("r", (15.5 * lerp(0.72, 1, dots)).toFixed(2));
      bead.setAttribute("r", (15.5 * lerp(0.72, 1, dots)).toFixed(2));
      if (dots >= 1) {
        shade.setAttribute("r", "15.5");
        bead.setAttribute("r", "15.5");
      }

      word = easeOut(span(u, 0.888, 0.946));
      if (u >= 0.946) word = 1;
      if (wordEl) {
        if (word >= 1) {
          wordEl.style.opacity = "1";
          wordEl.style.transform = "none";
        } else {
          wordEl.style.opacity = word.toFixed(3);
          wordEl.style.transform = "translateY(" + ((1 - word) * 6).toFixed(2) + "px)";
        }
      }
      drop = easeSettle(span(u, 0.942, 0.972));
      if (u >= 0.972) drop = 1;
      setBaseDrop(stage, 1 - drop);
      if (word > 0.98) svg.classList.add("is-word");

      svg._raf = requestAnimationFrame(frame);
    }
    svg._raf = requestAnimationFrame(frame);
  }

  function ghostConstruct(svg, on) {
    if (reduce || svg._playing) return;
    var scene = svg.querySelector(".logo-scene");
    if (!scene) return;
    cancelAnimationFrame(svg._hoverRaf);
    if (!on) {
      var start = performance.now();
      var from = svg._ghost || 0;
      (function fade(now) {
        var p = easeOut(clamp01((now - start) / 380));
        var op = from * (1 - p);
        svg._ghost = op;
        var g = scene.querySelector(".logo-construct");
        if (g) {
          for (var i = 0; i < g.childNodes.length; i++) {
            var role = g.childNodes[i].getAttribute("data-role");
            g.childNodes[i].setAttribute("opacity", (op * (role === "cut" ? 0.42 : 0.5)).toFixed(3));
          }
        }
        if (p < 1) svg._hoverRaf = requestAnimationFrame(fade);
        else scene.textContent = "";
      })(start);
      return;
    }
    scene.textContent = "";
    var guides = construction();
    scene.appendChild(guides);
    var t0 = performance.now();
    (function rise(now) {
      if (svg._playing) return;
      var p = easeOut(clamp01((now - t0) / 380));
      svg._ghost = p;
      for (var i = 0; i < guides.childNodes.length; i++) {
        var role = guides.childNodes[i].getAttribute("data-role");
        guides.childNodes[i].setAttribute("opacity", (p * (role === "cut" ? 0.42 : 0.5)).toFixed(3));
      }
      if (p < 1) svg._hoverRaf = requestAnimationFrame(rise);
    })(t0);
  }

  function bindLogo(svg) {
    if (reduce) {
      svg.classList.remove("is-playing");
      return;
    }
    if (svg.getAttribute("data-autoplay") === "1") playLogo(svg);
    svg.addEventListener("pointerenter", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      ghostConstruct(svg, true);
    });
    svg.addEventListener("pointerleave", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      ghostConstruct(svg, false);
    });
  }
  document.querySelectorAll(".logo-mark").forEach(bindLogo);
  window.animaLogo = playLogo;

  /* ---------- scroll reveals, in the pacing of a quiet editorial site ---------- */
  function splitWords(el) {
    if (el.dataset.split || el.children.length) return;
    var text = el.textContent;
    var frag = document.createDocumentFragment();
    var n = 0;
    text.split(/(\s+)/).forEach(function (part) {
      if (!part) return;
      if (!/\S/.test(part)) {
        frag.appendChild(document.createTextNode(part));
        return;
      }
      var w = document.createElement("span");
      w.className = "rw";
      w.style.setProperty("--i", String(n));
      var inn = document.createElement("span");
      inn.textContent = part;
      w.appendChild(inn);
      frag.appendChild(w);
      n++;
    });
    el.replaceChildren(frag);
    el.dataset.split = "1";
  }
  function settleWords(el) {
    var spans = el.querySelectorAll(".rw > span");
    var wait = (spans.length ? (spans.length - 1) * 46 + 760 : 760);
    setTimeout(function () {
      spans.forEach(function (s) { s.style.filter = "none"; });
    }, wait);
  }

  if (!reduce && "IntersectionObserver" in window) {
    document.documentElement.classList.add("anim-ready");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        if (en.target.classList.contains("reveal-title")) settleWords(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".reveal-title").forEach(function (el) {
      splitWords(el);
      io.observe(el);
    });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  }

  /* Background clips. Sources are attached only when motion is allowed, so a
     still poster is what reduced-motion and Save-Data visitors get. */
  var saveData = navigator.connection && navigator.connection.saveData;
  var lightData = window.matchMedia("(prefers-reduced-data: reduce)").matches;
  var clips = document.querySelectorAll("video.bg-video");
  if (clips.length && !reduce && !saveData && !lightData) {
    var small = window.matchMedia("(max-width: 700px)");
    function mountClip(v) {
      if (v.dataset.ready) return;
      v.dataset.ready = "1";
      var sm = small.matches;
      var webm = document.createElement("source");
      webm.src = sm ? v.dataset.webmSm : v.dataset.webm;
      webm.type = "video/webm";
      var mp4 = document.createElement("source");
      mp4.src = sm ? v.dataset.mp4Sm : v.dataset.mp4;
      mp4.type = "video/mp4";
      v.appendChild(webm);
      v.appendChild(mp4);
      v.preload = "metadata";
      v.load();
    }
    function playClip(v) {
      var pending = v.play();
      if (pending && pending.catch) pending.catch(function () {});
    }
    clips.forEach(function (v) {
      v.addEventListener("playing", function () { v.classList.add("is-on"); });
    });
    if ("IntersectionObserver" in window) {
      var vio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var v = en.target;
          if (en.isIntersecting) {
            mountClip(v);
            playClip(v);
          } else if (v.dataset.ready) {
            v.pause();
          }
        });
      }, { threshold: 0.25, rootMargin: "120px 0px" });
      clips.forEach(function (v) { vio.observe(v); });
    } else {
      clips.forEach(function (v) { mountClip(v); playClip(v); });
    }
  }
})();
