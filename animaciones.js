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

  /* ---------- logo: logarithmic spiral through forms found in nature ---------- */
  var CX = 874, CY = 133.5, LA = 539.1533290846429, LB = -0.31;
  var T_IN = 8.73058406949642, T_OUT = -0.12237672170707943;
  var FCX = 1046.5, FCY = 236;
  var NS = 150;

  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function logPts(cx, cy, a, b, rot, t0, t1) {
    var pts = new Array(NS + 1);
    for (var i = 0; i <= NS; i++) {
      var th = t0 + (t1 - t0) * (i / NS);
      var r = a * Math.exp(b * th);
      pts[i] = [cx + r * Math.cos(th + rot), cy + r * Math.sin(th + rot)];
    }
    return pts;
  }
  function fermatPts(cx, cy, k, rot, tmax) {
    var pts = new Array(NS + 1);
    for (var i = 0; i <= NS; i++) {
      var th = 0.4 + (tmax - 0.4) * (i / NS);
      var r = k * Math.sqrt(th);
      pts[i] = [cx + r * Math.cos(th + rot), cy + r * Math.sin(th + rot)];
    }
    return pts;
  }
  function mixPts(A, B, t) {
    var o = new Array(A.length);
    for (var i = 0; i < A.length; i++) o[i] = [lerp(A[i][0], B[i][0], t), lerp(A[i][1], B[i][1], t)];
    return o;
  }
  function dOf(pts, frac) {
    var m = Math.max(2, Math.round((pts.length - 1) * frac) + 1);
    var d = "M" + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1);
    for (var i = 1; i < m; i++) d += "L" + pts[i][0].toFixed(1) + " " + pts[i][1].toFixed(1);
    return d;
  }

  var OPEN = logPts(FCX, FCY, 20, 0.198, -0.85, 0.35, 11.05);
  var NAUT = logPts(FCX, FCY, 14, 0.178, -0.35, 0.45, 13.15);
  var SUN = fermatPts(FCX, FCY, 34, -0.55, 17.2);
  var GAL = logPts(FCX, FCY, 26, 0.268, 0.35, 0.25, 7.55);
  var GAL2 = logPts(FCX, FCY, 26, 0.268, 0.35 + Math.PI, 0.25, 7.55);
  var HUR = logPts(FCX, FCY, 22, 0.36, 1.15, 0.12, 6.35);
  var HOME = logPts(CX, CY, LA, LB, 0, T_IN, T_OUT);
  var FORMS = { open: OPEN, nautilus: NAUT, sunflower: SUN, galaxy: GAL, hurricane: HUR, logo: HOME };

  function gate(u, center, width) {
    return Math.max(0, 1 - Math.abs(u - center) / width);
  }

  function sceneAt(u) {
    var stops = [
      [0, "open"], [0.16, "open"], [0.30, "nautilus"], [0.46, "sunflower"],
      [0.62, "galaxy"], [0.76, "hurricane"], [0.90, "logo"], [1, "logo"]
    ];
    var aName = "open", bName = "open", e = 0;
    for (var i = 0; i < stops.length - 1; i++) {
      if (u <= stops[i + 1][0] || i === stops.length - 2) {
        var span = stops[i + 1][0] - stops[i][0];
        e = span ? smooth((u - stops[i][0]) / span) : 0;
        aName = stops[i][1];
        bName = stops[i + 1][1];
        break;
      }
    }
    var pts = aName === bName ? FORMS[aName] : mixPts(FORMS[aName], FORMS[bName], e);
    var draw = u < 0.16 ? smooth(u / 0.16) : 1;
    var strokes = [];
    var dots = [];
    var ch = gate(u, 0.33, 0.15);
    if (ch > 0.02) {
      var a = 14, b = 0.178, rot = -0.35, t0 = 0.45, t1 = 13.15;
      for (var k = 0; k < 7; k++) {
        var th = t0 + (t1 - t0) * (0.38 + 0.52 * k / 7);
        var r1 = a * Math.exp(b * th);
        var r0 = a * Math.exp(b * (th - Math.PI * 2));
        if (r0 < 10) continue;
        var x1 = FCX + r1 * Math.cos(th + rot), y1 = FCY + r1 * Math.sin(th + rot);
        var x0 = FCX + r0 * Math.cos(th + rot), y0 = FCY + r0 * Math.sin(th + rot);
        strokes.push({ d: "M" + x0.toFixed(1) + " " + y0.toFixed(1) + "L" + x1.toFixed(1) + " " + y1.toFixed(1), op: ch * 0.9, sw: 5.5 });
      }
    }
    var seeds = gate(u, 0.50, 0.13);
    if (seeds > 0.02) {
      var GA = Math.PI * (3 - Math.sqrt(5));
      var c = 21.5;
      for (var n = 1; n <= 40; n++) {
        var rr = c * Math.sqrt(n);
        if (rr > 162) break;
        var ths = n * GA;
        var appear = Math.min(1, seeds * (1.25 - n / 46));
        if (appear <= 0) continue;
        dots.push({ x: FCX + rr * Math.cos(ths), y: FCY + rr * Math.sin(ths), r: 5.4 + n * 0.06, op: appear });
      }
    }
    var arm = Math.max(gate(u, 0.66, 0.13), gate(u, 0.78, 0.11) * 0.4);
    if (arm > 0.02) {
      strokes.push({ d: dOf(GAL2, 1), op: arm * 0.72, sw: 5 });
      for (var s = 0; s < 7; s++) {
        var p = GAL[18 + s * 16];
        var q = GAL2[24 + s * 14];
        if (p) dots.push({ x: p[0], y: p[1], r: 3.6, op: arm * 0.85 });
        if (q) dots.push({ x: q[0], y: q[1], r: 3.2, op: arm * 0.7 });
      }
    }
    var eye = gate(u, 0.78, 0.1);
    if (eye > 0.02) {
      strokes.push({
        d: "M" + (FCX + 26) + " " + FCY + "A26 26 0 1 1 " + (FCX - 26) + " " + FCY + "A26 26 0 1 1 " + (FCX + 26) + " " + FCY,
        op: eye * 0.95,
        sw: 4.2
      });
    }
    var word = u < 0.70 ? 0 : smooth((u - 0.70) / 0.24);
    return { d: dOf(pts, draw), strokes: strokes, dots: dots, word: word };
  }

  function playLogo(svg) {
    if (reduce) return;
    var scene = svg.querySelector(".logo-scene");
    if (!scene) return;
    cancelAnimationFrame(svg._raf);
    scene.textContent = "";
    var gen = (svg._gen || 0) + 1;
    svg._gen = gen;
    svg._playing = true;
    svg.classList.add("is-playing");
    svg.classList.remove("is-word");
    var wordEl = svg.querySelector(".logo-word");
    if (wordEl) wordEl.style.opacity = "0";
    var ns = "http://www.w3.org/2000/svg";
    var main = document.createElementNS(ns, "path");
    main.setAttribute("fill", "none");
    main.setAttribute("stroke", "url(#logoSpiralGold)");
    main.setAttribute("stroke-width", "8.5");
    main.setAttribute("stroke-linecap", "round");
    main.setAttribute("stroke-linejoin", "round");
    scene.appendChild(main);
    var extra = [];
    function clearExtra() {
      extra.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
      extra = [];
    }
    var t0 = performance.now();
    var DUR = 5000;
    function frame(now) {
      if (svg._gen !== gen) return;
      var u = Math.min(1, (now - t0) / DUR);
      var st = sceneAt(u);
      main.setAttribute("d", st.d);
      clearExtra();
      st.strokes.forEach(function (s) {
        var p = document.createElementNS(ns, "path");
        p.setAttribute("d", s.d);
        p.setAttribute("fill", "none");
        p.setAttribute("stroke", "url(#logoSpiralGold)");
        p.setAttribute("stroke-width", s.sw);
        p.setAttribute("stroke-linecap", "round");
        p.setAttribute("opacity", s.op.toFixed(3));
        scene.appendChild(p);
        extra.push(p);
      });
      st.dots.forEach(function (dot) {
        var c = document.createElementNS(ns, "circle");
        c.setAttribute("cx", dot.x.toFixed(1));
        c.setAttribute("cy", dot.y.toFixed(1));
        c.setAttribute("r", dot.r.toFixed(2));
        c.setAttribute("fill", "#e2b15a");
        c.setAttribute("opacity", dot.op.toFixed(3));
        scene.appendChild(c);
        extra.push(c);
      });
      if (wordEl) wordEl.style.opacity = st.word.toFixed(3);
      if (st.word > 0.98) svg.classList.add("is-word");
      if (u < 1) {
        svg._raf = requestAnimationFrame(frame);
      } else {
        svg.classList.add("is-word");
        svg.classList.remove("is-playing");
        scene.textContent = "";
        svg._playing = false;
        svg._gen = gen + 1;
      }
    }
    svg._raf = requestAnimationFrame(frame);
  }

  function bindLogo(svg) {
    if (reduce) {
      svg.classList.remove("is-playing");
      return;
    }
    if (svg.getAttribute("data-autoplay") === "1") playLogo(svg);
    svg.addEventListener("pointerenter", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      if (!svg._playing) playLogo(svg);
    });
    svg.addEventListener("pointerup", function (e) {
      if (!e.pointerType || e.pointerType === "mouse") return;
      if (!svg._playing) playLogo(svg);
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
