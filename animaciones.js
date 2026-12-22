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

  /* ---------- logo: the mark is drawn as a technical construction ---------- */
  var CX = 874, CY = 133.5, LA = 539.1533290846429, LB = -0.31;
  var T_IN = 8.73058406949642, T_OUT = -0.12237672170707943;
  var NS = 280;
  var FRAME = { x: 662.5, y: 3.5, w: 769, h: 478 };
  var NSURI = "http://www.w3.org/2000/svg";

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
  function span(t, a, b) { return clamp01((t - a) / (b - a)); }

  function logPoint(th, b) {
    var r = LA * Math.exp((b == null ? LB : b) * th);
    return [CX + r * Math.cos(th), CY + r * Math.sin(th)];
  }
  function spiralPath(b, t0, t1) {
    var d = "", i, th, p;
    t0 = t0 == null ? T_IN : t0;
    t1 = t1 == null ? T_OUT : t1;
    for (i = 0; i <= NS; i++) {
      th = t0 + (t1 - t0) * (i / NS);
      p = logPoint(th, b);
      d += (i ? "L" : "M") + p[0].toFixed(2) + " " + p[1].toFixed(2);
    }
    return d;
  }
  var HOME_D = spiralPath(LB);

  function svgEl(name, attrs) {
    var n = document.createElementNS(NSURI, name), k;
    for (k in attrs) if (attrs.hasOwnProperty(k)) n.setAttribute(k, attrs[k]);
    return n;
  }

  /* Prefer the original logo path so the drawn mark resolves onto the same curve. */
  function originalCurve() {
    var node = document.querySelector("#logoSpiralStatic path");
    var d = node && node.getAttribute("d");
    return d || HOME_D;
  }

  /* Layout marks: golden cut of the frame, pole of the spiral, and a pencil of the true curve. */
  function construction(curve) {
    var x = FRAME.x, y = FRAME.y, h = FRAME.h;
    var xCut = x + h;
    var g = svgEl("g", { "class": "logo-construct", fill: "none", "stroke-linecap": "round" });
    g.appendChild(svgEl("line", {
      x1: xCut, y1: y + 14, x2: xCut, y2: y + h - 14,
      stroke: "#f0c56a", "stroke-width": "1.15", "vector-effect": "non-scaling-stroke",
      opacity: "0", "data-role": "cut"
    }));
    var tick = 26;
    g.appendChild(svgEl("line", {
      x1: CX - tick, y1: CY, x2: CX + tick, y2: CY,
      stroke: "#f0c56a", "stroke-width": "1.2", "vector-effect": "non-scaling-stroke",
      opacity: "0", "data-role": "tick"
    }));
    g.appendChild(svgEl("line", {
      x1: CX, y1: CY - tick, x2: CX, y2: CY + tick,
      stroke: "#f0c56a", "stroke-width": "1.2", "vector-effect": "non-scaling-stroke",
      opacity: "0", "data-role": "tick"
    }));
    var pencil = svgEl("path", {
      d: curve || originalCurve(), fill: "none", stroke: "#f3d7a4",
      "stroke-width": "4.4", "stroke-linecap": "round", "stroke-linejoin": "round",
      opacity: "0", "data-role": "pencil"
    });
    g.appendChild(pencil);
    return g;
  }

  function restFrame(frameEl) {
    if (!frameEl) return;
    frameEl.style.strokeDasharray = "none";
    frameEl.style.strokeDashoffset = "0";
    frameEl.style.filter = "";
  }

  /* Swap the drawn scene for the real static mark, still inside the hold. */
  function holdOriginal(svg) {
    var wordEl = svg.querySelector(".logo-word");
    var frameEl = svg.querySelector(".logo-frame");
    var stat = svg.querySelector(".logo-static");
    var scene = svg.querySelector(".logo-scene");
    restFrame(frameEl);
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
  }

  function roleOpacity(role, pencil, cut, tick) {
    if (role === "pencil") return pencil;
    if (role === "cut") return cut;
    return tick;
  }

  function setDash(path, drawn) {
    var len = path._len || (path._len = path.getTotalLength());
    path.setAttribute("stroke-dasharray", String(len));
    path.setAttribute("stroke-dashoffset", String(len * (1 - drawn)));
  }

  function playLogo(svg) {
    if (reduce) return;
    var scene = svg.querySelector(".logo-scene");
    if (!scene) return;
    cancelAnimationFrame(svg._raf);
    cancelAnimationFrame(svg._hoverRaf);
    scene.textContent = "";
    var gen = (svg._gen || 0) + 1;
    svg._gen = gen;
    svg._playing = true;
    svg._held = false;
    svg._ghost = 0;
    svg.classList.add("is-playing");
    svg.classList.remove("is-word");
    var wordEl = svg.querySelector(".logo-word");
    if (wordEl) {
      wordEl.style.opacity = "0";
      wordEl.style.transform = "translateY(8px)";
    }

    var frameEl = svg.querySelector(".logo-frame");
    if (frameEl) {
      frameEl._len = frameEl.getTotalLength();
      frameEl.style.strokeDasharray = String(frameEl._len);
      frameEl.style.strokeDashoffset = String(frameEl._len);
    }

    var curve = originalCurve();
    var guides = construction(curve);
    scene.appendChild(guides);
    var pencil = guides.querySelector("[data-role='pencil']");
    setDash(pencil, 0);

    var spiral = svgEl("path", {
      d: curve,
      fill: "none",
      stroke: "url(#logoSpiralGold)",
      "stroke-width": "8.5",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    });
    scene.appendChild(spiral);
    setDash(spiral, 0);

    var nib = svgEl("circle", { r: "4.4", fill: "#f8e2b0", opacity: "0" });
    scene.appendChild(nib);

    var shade = svgEl("circle", { cx: "889.5", cy: "159.6", r: "15.5", fill: "#6c6e47", opacity: "0" });
    var bead = svgEl("circle", { cx: "877.5", cy: "146.6", r: "15.5", fill: "#f7b733", opacity: "0" });
    scene.appendChild(shade);
    scene.appendChild(bead);

    var t0 = performance.now();
    var DUR = 4200;

    function frame(now) {
      if (svg._gen !== gen) return;
      var t = Math.min(DUR, now - t0);
      var u = t / DUR;
      var i, node, appear, drawn, pt, len;

      if (u >= 0.92) {
        if (!svg._held) holdOriginal(svg);
        if (u < 1) {
          svg._raf = requestAnimationFrame(frame);
        } else {
          clearLogoMotion(svg);
          svg._gen = gen + 1;
        }
        return;
      }

      if (frameEl) {
        var framed = easeInOut(span(u, 0.00, 0.17));
        if (framed >= 1) {
          restFrame(frameEl);
        } else {
          frameEl.style.strokeDasharray = String(frameEl._len);
          frameEl.style.strokeDashoffset = String(frameEl._len * (1 - framed));
        }
      }

      var cutIn = easeOut(span(u, 0.08, 0.18));
      var tickIn = easeOut(span(u, 0.10, 0.20));
      var layoutOut = 1 - easeInOut(span(u, 0.50, 0.64));
      var pencilDraw = easeDraw(span(u, 0.12, 0.44));
      setDash(pencil, pencilDraw);
      pencil.setAttribute("opacity", (0.78 * layoutOut * (pencilDraw > 0 ? 1 : 0)).toFixed(3));
      for (i = 0; i < guides.childNodes.length; i++) {
        node = guides.childNodes[i];
        if (node.getAttribute("data-role") === "pencil") continue;
        appear = node.getAttribute("data-role") === "cut" ? cutIn : tickIn;
        node.setAttribute("opacity", (appear * layoutOut * (node.getAttribute("data-role") === "cut" ? 0.62 : 0.74)).toFixed(3));
      }

      drawn = easeDraw(span(u, 0.28, 0.62));
      if (u >= 0.62) drawn = 1;
      if (drawn >= 1) {
        spiral.removeAttribute("stroke-dasharray");
        spiral.removeAttribute("stroke-dashoffset");
      } else {
        setDash(spiral, drawn);
      }
      spiral.setAttribute("opacity", drawn > 0 ? "1" : "0");
      if (drawn > 0.002 && drawn < 0.998) {
        len = spiral._len;
        pt = spiral.getPointAtLength(len * drawn);
        nib.setAttribute("cx", pt.x.toFixed(2));
        nib.setAttribute("cy", pt.y.toFixed(2));
        nib.setAttribute("opacity", (0.9 * Math.min(1, drawn * 14) * (1 - span(u, 0.60, 0.64))).toFixed(3));
      } else {
        nib.setAttribute("opacity", "0");
      }

      var dots = easeOut(span(u, 0.58, 0.70));
      if (u >= 0.70) dots = 1;
      shade.setAttribute("opacity", dots.toFixed(3));
      bead.setAttribute("opacity", dots.toFixed(3));
      shade.setAttribute("r", (15.5 * lerp(0.62, 1, dots)).toFixed(2));
      bead.setAttribute("r", (15.5 * lerp(0.62, 1, dots)).toFixed(2));
      if (dots >= 1) {
        shade.setAttribute("r", "15.5");
        bead.setAttribute("r", "15.5");
        shade.setAttribute("opacity", "1");
        bead.setAttribute("opacity", "1");
      }

      var word = easeOut(span(u, 0.68, 0.90));
      if (u >= 0.90) word = 1;
      if (wordEl) {
        if (word >= 1) {
          wordEl.style.opacity = "1";
          wordEl.style.transform = "none";
        } else {
          wordEl.style.opacity = word.toFixed(3);
          wordEl.style.transform = "translateY(" + ((1 - word) * 8).toFixed(2) + "px)";
        }
      }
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
            g.childNodes[i].setAttribute("opacity", (op * roleOpacity(role, 0, 0.48, 0.58)).toFixed(3));
          }
        }
        if (p < 1) svg._hoverRaf = requestAnimationFrame(fade);
        else scene.textContent = "";
      })(start);
      return;
    }
    scene.textContent = "";
    var guides = construction(originalCurve());
    scene.appendChild(guides);
    var pencil = guides.querySelector("[data-role='pencil']");
    if (pencil) {
      setDash(pencil, 1);
      pencil.setAttribute("opacity", "0");
    }
    var t0 = performance.now();
    (function rise(now) {
      if (svg._playing) return;
      var p = easeOut(clamp01((now - t0) / 380));
      svg._ghost = p;
      for (var i = 0; i < guides.childNodes.length; i++) {
        var role = guides.childNodes[i].getAttribute("data-role");
        guides.childNodes[i].setAttribute("opacity", (p * roleOpacity(role, 0, 0.48, 0.58)).toFixed(3));
      }
      if (p < 1) svg._hoverRaf = requestAnimationFrame(rise);
    })(t0);
  }

  /* Intro plays once. Hover only ghosts the construction, and never on touch. */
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
