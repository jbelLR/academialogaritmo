/* Panel de seguimiento del ejemplo. Todos los datos son inventados y salen de las tablas de aquí abajo:
   las cifras, las gráficas y la tabla se calculan de ellas, así que siempre cuadran entre sí. */
(function(){
  'use strict';
  /* Doce semanas completas, de la más antigua a la última: ejercicios corregidos, bien, y si entregó la tarea de la semana. */
  const ASIG = [
    {a: 'Matemáticas', c: '#2a6fdb', n: [8,10,9,12,10,14,12,15,14,16,15,18], b: [4,5,5,7,6,9,8,11,11,13,13,16], t: [1,0,1,1,0,1,1,1,1,1,1,1],
      temas: [['Límites y continuidad', 45, 30, 'Los infinitos: qué crece más rápido.'], ['Operaciones con matrices', 50, 40, ''], ['Determinantes', 38, 28, 'Los signos al desarrollar por adjuntos.'], ['Discusión de sistemas', 20, 10, 'Separar bien los casos según el parámetro.']]},
    {a: 'Física', c: '#c2356f', n: [6,8,7,9,8,8,10,9,10,8,9,10], b: [4,6,5,7,6,6,7,6,6,5,5,6], t: [0,1,1,0,1,1,1,0,1,1,0,1],
      temas: [['Dinámica y energía', 36, 28, ''], ['Leyes de Kepler', 30, 21, 'Despejar el periodo sin perder el cuadrado.'], ['Campo gravitatorio', 36, 20, 'Sumar los campos como vectores, no como números.']]},
    {a: 'Química', c: '#7a5cd0', n: [5,6,6,7,6,8,7,8,9,8,9,9], b: [3,4,4,5,4,6,5,6,7,7,8,8], t: [1,1,0,1,1,0,1,1,1,1,1,1],
      temas: [['Estructura atómica', 34, 29, ''], ['Tabla periódica', 30, 22, ''], ['Enlace químico', 24, 16, 'La geometría de las moléculas con pares libres.']]}
  ];
  const SEM = 12, REPARTO = [28, 11, 30, 12, 8, 11, 0], DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  const TINTA = '#1e2a47', GRIS = '#5d6b82', RAYA = '#dfe6ef', AZULES = ['#eef2f7', '#c3d8f5', '#8db5ee', '#4f8be3', '#1f56ad'];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const suma = l => l.reduce((s, x) => s + x, 0), pc = (x, y) => y ? Math.round(100 * x / y) : 0, dec = n => String(Math.round(n * 10) / 10).replace('.', ',');
  const lunes = i => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7 - 7 * (SEM - i)); return d; };
  const dia = d => d.toLocaleDateString('es-ES', {day: 'numeric', month: 'short'}).replace('.', '');
  const quieto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let caja = null, examenes = [], cual = '', nombre = '', entra = true;

  const CSS = '.pn{background:#fff;color:' + TINTA + ';border-radius:20px;padding:18px 16px;margin:14px 0 18px;position:relative}' +
    '.pn h2{font-size:25px;line-height:1.1}.pn h2 small{display:block;font-size:14px;font-weight:600;color:' + GRIS + ';margin-top:4px}' +
    '.pnF{display:flex;flex-wrap:wrap;gap:7px;margin:14px 0}.pnF button{display:flex;align-items:center;gap:7px;background:#eef2f7;color:' + TINTA + ';font-size:14.5px;font-weight:700;padding:9px 13px;border-radius:99px}' +
    '.pnF button[aria-pressed=true]{background:' + TINTA + ';color:#fff}.pnF i,.pnL i{width:10px;height:10px;border-radius:50%;flex:none;display:inline-block}.pn button:focus-visible{outline-color:' + TINTA + '}' +
    '.pnK{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.pnK>div,.pnC{border:1px solid ' + RAYA + ';border-radius:15px;padding:13px 13px 12px;min-width:0}' +
    '.pnK span{display:block;font-size:13px;line-height:1.25;color:' + GRIS + ';font-weight:600}.pnK b{display:block;font-size:31px;line-height:1.15;margin:3px 0 2px;letter-spacing:-.5px}.pnK b small{font-size:17px;font-weight:700;letter-spacing:0;color:' + GRIS + '}' +
    '.pnD{font-size:13px;font-weight:800;line-height:1.3}.pnD em{font-style:normal;font-weight:600;color:' + GRIS + '}.pnD.s{color:#0b6e4d}.pnD.b{color:#a83232}.pnD.i{color:' + GRIS + '}' +
    '.pnK svg{display:block;width:100%;height:30px;margin-top:8px;overflow:visible}' +
    '.pnG{display:grid;gap:9px;margin-top:9px}.pnC h3{font-size:16.5px;line-height:1.25}.pnC p{font-size:13px;color:' + GRIS + ';line-height:1.35;margin-top:2px}.pnC svg{display:block;margin-top:10px;overflow:visible;touch-action:pan-y}' +
    '.pnC text{font:600 11.5px Inter,system-ui,sans-serif;fill:' + GRIS + ';font-variant-numeric:tabular-nums}.pnC text.f{font-weight:800;font-size:12.5px;fill:' + TINTA + '}' +
    '.pnL{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:13px;color:' + GRIS + ';margin-top:8px}.pnL span{display:flex;align-items:center;gap:6px}.pnL i.q{border-radius:3px}' +
    '.pnT{padding:11px 0 0;margin-top:11px;border-top:1px solid ' + RAYA + '}.pnT:first-of-type{border-top:0}.pnT div{display:flex;justify-content:space-between;gap:12px;font-size:14.5px;line-height:1.3}.pnT div b{font-weight:700}.pnT div b small{display:block;font-size:12.5px;font-weight:600;color:' + GRIS + '}.pnT div strong{white-space:nowrap}' +
    '.pnT u{display:block;height:8px;border-radius:99px;background:#e4ebf4;margin-top:7px;overflow:hidden;text-decoration:none}.pnT u i{display:block;height:100%;border-radius:99px}' +
    '.pnE{display:flex;align-items:center;gap:10px;padding:11px 0;border-top:1px solid ' + RAYA + ';font-size:14.5px}.pnE:first-of-type{border-top:0}.pnE span{flex:1;min-width:0;line-height:1.3}.pnE span small{display:block;font-size:12.5px;color:' + GRIS + '}.pnE b{font-size:21px;font-variant-numeric:tabular-nums}.pnE .pnD{width:74px;text-align:right}' +
    '.pnR{background:' + TINTA + ';color:#fff;border-radius:15px;padding:15px 16px;margin-top:9px}.pnR h3{font-size:16.5px}.pnR ul{margin:8px 0 0;padding-left:19px;font-size:15px;line-height:1.45}.pnR li+li{margin-top:5px}' +
    '.pnB{margin-top:12px;font-size:14px}.pnB summary{cursor:pointer;font-weight:700;padding:6px 0}.pnB div{overflow-x:auto}.pnB table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}.pnB th,.pnB td{padding:7px 8px;border-top:1px solid ' + RAYA + ';text-align:right;white-space:nowrap}.pnB th:first-child,.pnB td:first-child{text-align:left;padding-left:0}.pnB th{font-size:12.5px;color:' + GRIS + '}' +
    '.pnN{font-size:13px;line-height:1.4;color:' + GRIS + ';margin-top:12px}' +
    '.pnO{position:absolute;z-index:4;pointer-events:none;background:' + TINTA + ';color:#fff;border-radius:10px;padding:8px 11px;font-size:13px;line-height:1.4;box-shadow:0 6px 18px rgba(20,35,60,.28);white-space:nowrap;display:none}.pnO b{display:block}.pnO i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px}' +
    '@media(min-width:700px){.pn{padding:24px}.pnK{grid-template-columns:repeat(4,minmax(0,1fr))}.pnG{grid-template-columns:repeat(2,minmax(0,1fr))}.pnG .todo{grid-column:1/-1}.pnX{display:grid;grid-template-columns:1fr 1fr;column-gap:32px}.pnX>div:nth-child(2){border-top:0}}' +
    '@media(prefers-reduced-motion:no-preference){.pn.entra .tr{stroke-dasharray:1;stroke-dashoffset:1;animation:pnTr 1.1s ease-out forwards}.pn.entra .cr{transform-box:fill-box;transform-origin:bottom;animation:pnCr .6s cubic-bezier(.22,1,.36,1) backwards}.pn.entra .pnT u i{animation:pnAn .9s cubic-bezier(.22,1,.36,1) backwards}}' +
    '@keyframes pnTr{to{stroke-dashoffset:0}}@keyframes pnCr{from{transform:scaleY(0)}}@keyframes pnAn{from{width:0}}';

  const ver = () => ASIG.filter(x => !cual || x.a === cual);
  const porSemana = (l, k) => Array.from({length: SEM}, (_, i) => suma(l.map(x => x[k][i])));
  const ult = l => suma(l.slice(-4)), ant = l => suma(l.slice(-8, -4));
  /** Subida o bajada frente a las cuatro semanas anteriores. */
  function cambio(d, uni, frente){
    const r = Math.round(d * 10) / 10;
    return '<div class="pnD ' + (r > 0 ? 's' : r < 0 ? 'b' : 'i') + '">' + (r > 0 ? '▲ +' : r < 0 ? '▼ −' : '= ') + (r ? dec(Math.abs(r)) + uni : 'igual') + (frente ? ' <em>' + frente + '</em>' : '') + '</div>';
  }
  function chispa(l){
    const a = Math.min(...l), z = Math.max(...l), p = l.map((v, i) => [2 + i * 96 / (l.length - 1), 26 - 22 * (v - a) / (z - a || 1)]);
    return '<svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path d="M' + p.map(q => q.join(' ')).join('L') + '" fill="none" stroke="#9db0c9" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>';
  }
  function notas(l){
    return l.map(x => { const e = examenes.filter(k => k.asig === x.a && k.nota != null).sort((p, q) => p.fecha < q.fecha ? -1 : 1); return {a: x.a, e: e, d: e.length > 1 ? e[e.length - 1].nota - e[e.length - 2].nota : 0}; }).filter(x => x.e.length);
  }
  function cifras(){
    const l = ver(), n = porSemana(l, 'n'), b = porSemana(l, 'b'), t = porSemana(l, 't'), ns = notas(l), todas = [].concat(...ns.map(x => x.e));
    const cuadro = (q, v, d, s) => '<div><span>' + q + '</span><b>' + v + '</b>' + d + s + '</div>';
    return '<div class="pnK">' +
      cuadro('Ejercicios bien', pc(ult(b), ult(n)) + '<small> %</small>', cambio(pc(ult(b), ult(n)) - pc(ant(b), ant(n)), ' puntos'), chispa(b.map((x, i) => pc(x, n[i])))) +
      cuadro('Ejercicios corregidos', ult(n), cambio(ult(n) - ant(n), ''), chispa(n)) +
      cuadro('Tareas entregadas', ult(t) + '<small> de ' + 4 * l.length + '</small>', cambio(ult(t) - ant(t), ''), chispa(t.map((_, i) => suma(t.slice(Math.max(0, i - 3), i + 1))))) +
      (todas.length ? cuadro('Media de exámenes', dec(suma(todas.map(e => e.nota)) / todas.length), cambio(suma(ns.map(x => x.d)) / ns.length, '', 'con los últimos'), chispa(todas.slice().sort((p, q) => p.fecha < q.fecha ? -1 : 1).map(e => e.nota))) : '') + '</div>';
  }
  /** Porcentaje bien, en grupos de dos semanas para que no baile. */
  const serie = x => Array.from({length: SEM - 1}, (_, i) => pc(x.b[i] + x.b[i + 1], x.n[i] + x.n[i + 1]));
  function lineas(w){
    const h = 218, iz = 34, de = cual ? 44 : 104, ar = 10, ab = 26, X = i => iz + i * (w - iz - de) / (SEM - 2), Y = v => ar + (100 - v) * (h - ar - ab) / 60, l = ver();
    let s = '';
    [40, 60, 80, 100].forEach(v => { s += '<line x1="' + iz + '" x2="' + (w - de) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="' + RAYA + '"/><text x="' + (iz - 7) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + v + '</text>'; });
    [0, 5, 10].forEach(i => { s += '<text x="' + X(i) + '" y="' + (h - 6) + '" text-anchor="' + (i ? i === 10 ? 'end' : 'middle' : 'start') + '">' + dia(lunes(i + 1)) + '</text>'; });
    const fin = l.map(x => ({x: x, v: serie(x)[SEM - 2]})).sort((p, q) => q.v - p.v); let antes = -99;
    fin.forEach(f => { f.y = Math.max(Y(f.v) + 4, antes + 16); antes = f.y; });
    s += '<line class="cz" y1="' + ar + '" y2="' + (h - ab) + '" stroke="#98a5b5" visibility="hidden"/>';
    l.forEach(x => { const p = serie(x).map((v, i) => X(i).toFixed(1) + ' ' + Y(v).toFixed(1));
      if (cual) s += '<path d="M' + p.join('L') + 'L' + X(SEM - 2) + ' ' + (h - ab) + 'L' + X(0) + ' ' + (h - ab) + 'Z" fill="' + x.c + '" opacity=".1"/>';
      s += '<path class="tr" pathLength="1" d="M' + p.join('L') + '" fill="none" stroke="' + x.c + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>'; });
    fin.forEach(f => { s += '<circle cx="' + X(SEM - 2) + '" cy="' + Y(f.v) + '" r="5" fill="' + f.x.c + '" stroke="#fff" stroke-width="2"/><text class="f" x="' + (X(SEM - 2) + 11) + '" y="' + f.y + '">' + f.v + ' %' + (cual ? '' : ' ' + ({'Matemáticas': 'Mates'}[f.x.a] || f.x.a)) + '</text>'; });
    return {h: h, s: s, X: X, n: SEM - 1, ancho: (w - iz - de) / (SEM - 2), dice: i => '<b>' + dia(lunes(i)) + ' – ' + dia(new Date(+lunes(i + 1) + 6 * 864e5)) + '</b>' + l.map(x => '<i style="background:' + x.c + '"></i>' + x.a + ': ' + serie(x)[i] + ' %').join('<br>')};
  }
  function columnas(w){
    const h = 190, iz = 28, ar = 16, ab = 24, l = ver(), n = porSemana(l, 'n'), b = porSemana(l, 'b'), paso = cual ? 5 : 10, tope = Math.ceil(Math.max(...n) / paso) * paso, Y = v => ar + (tope - v) * (h - ar - ab) / tope, hueco = (w - iz) / SEM, g = Math.min(22, hueco - 5), X = i => iz + (i + .5) * hueco;
    let s = '';
    for (let v = 0; v <= tope; v += paso * (tope / paso > 4 ? 2 : 1)) s += '<line x1="' + iz + '" x2="' + w + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="' + (v ? RAYA : '#b8c6da') + '"/><text x="' + (iz - 7) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + v + '</text>';
    n.forEach((v, i) => { const x = X(i) - g / 2, m = v - b[i], r = Math.min(4, g / 2), y = Y(v), yb = m ? Y(b[i]) + 1 : y, alto = Y(b[i]) - 1 - y;
      const punta = (yy, hh, c) => hh <= 0 ? '' : '<path d="M' + x + ' ' + (yy + hh) + 'V' + (yy + Math.min(r, hh)) + 'q0 -' + Math.min(r, hh) + ' ' + r + ' -' + Math.min(r, hh) + 'h' + (g - 2 * r) + 'q' + r + ' 0 ' + r + ' ' + Math.min(r, hh) + 'V' + (yy + hh) + 'Z" fill="' + c + '"/>';
      s += '<g class="cr" style="animation-delay:' + i * 35 + 'ms">' + (m ? '<rect x="' + x + '" y="' + yb + '" width="' + g + '" height="' + (Y(0) - yb) + '" fill="#11966a"/>' + punta(y, alto, '#E9A93A') : punta(y, Y(0) - y, '#11966a')) + '</g>'; });
    [0, 5, 11].forEach(i => { s += '<text x="' + (i === 11 ? w : X(i)) + '" y="' + (h - 5) + '" text-anchor="' + (i === 11 ? 'end' : 'middle') + '">' + dia(lunes(i)) + '</text>'; });
    s += '<text class="f" x="' + X(11) + '" y="' + (Y(n[11]) - 6) + '" text-anchor="middle">' + n[11] + '</text>';
    return {h: h, s: s, X: X, n: SEM, ancho: hueco, dice: i => '<b>Semana del ' + dia(lunes(i)) + '</b><i style="background:#11966a"></i>Bien: ' + b[i] + '<br><i style="background:#E9A93A"></i>Para repasar: ' + (n[i] - b[i])};
  }
  /** Reparte los ejercicios de la semana entre los días; el total de la semana no cambia. */
  function porDia(n, i){
    const g = REPARTO.map((_, d) => REPARTO[d === 6 ? 6 : (d + (i % 3 === 1 ? 2 : 0)) % 6]), r = g.map(x => Math.floor(n * x / 100)); let q = n - suma(r);
    g.map((x, d) => [n * x / 100 % 1, d]).sort((p, z) => z[0] - p[0]).forEach(p => { if (q > 0 && g[p[1]]){ r[p[1]]++; q--; } });
    return r;
  }
  function constancia(w){
    const n = porSemana(ver(), 'n').map(porDia), iz = 20, p = (w - iz) / SEM, alto = Math.min(20, p - 3), h = 7 * (alto + 3) + 22, z = Math.max(...[].concat(...n));
    let s = DIAS.map((d, j) => '<text x="0" y="' + (j * (alto + 3) + alto / 2 + 4) + '">' + d + '</text>').join('');
    n.forEach((sem, i) => sem.forEach((v, j) => { s += '<rect x="' + (iz + i * p) + '" y="' + j * (alto + 3) + '" width="' + (p - 3) + '" height="' + alto + '" rx="4" fill="' + AZULES[v ? Math.min(4, Math.ceil(4 * v / z)) : 0] + '"><title>' + esc(dia(new Date(+lunes(i) + j * 864e5)) + ': ' + v + (v === 1 ? ' ejercicio' : ' ejercicios')) + '</title></rect>'; }));
    [0, 4, 8].forEach(i => { s += '<text x="' + (iz + i * p) + '" y="' + (h - 4) + '">' + dia(lunes(i)) + '</text>'; });
    return {h: h, s: s};
  }
  function consejos(){
    const l = ver(), q = [], v = l.map(x => ({x: x, d: pc(ult(x.b), ult(x.n)) - pc(ant(x.b), ant(x.n)), p: pc(ult(x.b), ult(x.n))}));
    v.filter(k => k.d > 0).sort((a, b) => b.d - a.d).slice(0, 1).forEach(k => q.push('<b>' + k.x.a + ' sube:</b> ha pasado al ' + k.p + ' % de ejercicios bien, ' + k.d + ' puntos más que las cuatro semanas anteriores.'));
    v.filter(k => k.d < 0).sort((a, b) => a.d - b.d).slice(0, 1).forEach(k => q.push('<b>' + k.x.a + ' baja:</b> está en el ' + k.p + ' %, ' + -k.d + ' puntos menos. Toca volver un paso atrás antes de seguir.'));
    [].concat(...l.map(x => x.temas.map(t => ({x: x, t: t, p: pc(t[2], t[1])})))).filter(k => k.t[3]).sort((a, b) => a.p - b.p).slice(0, 2).forEach(k => q.push('<b>Repasar ' + k.t[0].charAt(0).toLowerCase() + k.t[0].slice(1) + ':</b> ' + k.t[3].charAt(0).toLowerCase() + k.t[3].slice(1)));
    return q;
  }
  const grafica = (id, t, p, extra, c) => '<div class="pnC' + (c || '') + '"><h3>' + t + '</h3><p>' + p + '</p>' + (extra || '') + '<div data-g="' + id + '"></div></div>';
  function pinta(){
    if (!caja || !caja.clientWidth) return;
    const l = ver(), temas = [].concat(...l.map(x => x.temas.map(t => ({c: x.c, a: x.a, t: t[0], n: t[1], p: pc(t[2], t[1])})))).sort((p, q) => q.p - p.p), ns = notas(l), n = porSemana(l, 'n'), b = porSemana(l, 'b');
    caja.innerHTML = '<div class="pn' + (entra && !quieto() ? ' entra' : '') + '"><h2>Panel de ' + esc(nombre) + '<small>Últimas doce semanas · ' + 'del ' + dia(lunes(0)) + ' al ' + dia(new Date(+lunes(SEM - 1) + 6 * 864e5)) + '</small></h2>' +
      '<div class="pnF" role="group" aria-label="Asignatura"><button aria-pressed="' + !cual + '" data-pn="">Todas</button>' + ASIG.map(x => '<button aria-pressed="' + (cual === x.a) + '" data-pn="' + x.a + '"><i style="background:' + x.c + '"></i>' + x.a + '</button>').join('') + '</div>' +
      cifras() + '<p class="pnN" style="margin:8px 0 0">Las tres primeras son de las últimas cuatro semanas; la flecha compara con las cuatro anteriores.</p><div class="pnG">' +
      grafica('lin', 'Cómo evoluciona', 'Porcentaje de ejercicios bien, cada dos semanas.', '', ' todo') +
      grafica('col', 'Cuánto practica', 'Ejercicios corregidos cada semana.', '<div class="pnL"><span><i class="q" style="background:#11966a"></i>Bien</span><span><i class="q" style="background:#E9A93A"></i>Para repasar</span></div>') +
      grafica('dia', 'Qué días trabaja', 'Ejercicios hechos cada día.', '<div class="pnL"><span>Menos ' + AZULES.map(c => '<i class="q" style="background:' + c + '"></i>').join('') + ' Más</span></div>') +
      '<div class="pnC todo"><h3>Tema a tema</h3><p>De lo que mejor lleva a lo que toca repasar.</p><div class="pnX">' + temas.map(t => '<div class="pnT"><div><b>' + t.t + '<small>' + (cual ? '' : t.a + ' · ') + t.n + ' ejercicios</small></b><strong>' + t.p + ' %</strong></div><u><i style="width:' + t.p + '%;background:' + t.c + '"></i></u></div>').join('') + '</div></div>' +
      '<div class="pnC todo"><h3>Notas de los exámenes</h3><p>Cada una, comparada con la anterior de su asignatura.</p><div class="pnX">' + [].concat(...ns.map(x => x.e.map((e, i) => ({e: e, d: i ? e.nota - x.e[i - 1].nota : null})))).sort((p, q) => p.e.fecha < q.e.fecha ? 1 : -1).map(x => '<div class="pnE"><span>' + esc(x.e.asig) + '<small>' + esc(x.e.tema || '') + ' · ' + dia(new Date(x.e.fecha + 'T12:00')) + '</small></span>' + (x.d == null ? '<div class="pnD i">primera</div>' : cambio(x.d, '')) + '<b>' + dec(x.e.nota) + '</b></div>').join('') + '</div></div></div>' +
      '<div class="pnR"><h3>Qué nos dice y qué haríamos ahora</h3><ul>' + consejos().map(x => '<li>' + x + '</li>').join('') + '</ul></div>' +
      '<details class="pnB"><summary>Ver los números en una tabla</summary><div><table><tr><th>Semana del</th><th>Corregidos</th><th>Bien</th><th>%</th></tr>' + n.map((v, i) => '<tr><td>' + dia(lunes(i)) + '</td><td>' + v + '</td><td>' + b[i] + '</td><td>' + pc(b[i], v) + ' %</td></tr>').reverse().join('') + '</table></div></details>' +
      '<p class="pnN"><b>Muestra con datos inventados.</b> Es un seguimiento completo. El de cada alumno depende de lo que trabaja en la academia y de lo que se va corrigiendo.</p><div class="pnO" role="status"></div></div>';
    const g = {lin: lineas, col: columnas, dia: constancia}, globo = caja.querySelector('.pnO'), pn = caja.querySelector('.pn');
    Object.keys(g).forEach(k => { const d = caja.querySelector('[data-g=' + k + ']'), w = d.clientWidth, r = g[k](w);
      d.innerHTML = '<svg width="' + w + '" height="' + r.h + '" role="img" aria-label="' + d.parentNode.querySelector('h3').textContent + '. Los números están en la tabla del final.">' + r.s + '</svg>';
      if (!r.dice) return;
      const v = d.firstChild, cz = v.querySelector('.cz'), fuera = () => { globo.style.display = 'none'; if (cz) cz.setAttribute('visibility', 'hidden'); };
      const mueve = e => { const c = v.getBoundingClientRect(), p = pn.getBoundingClientRect(), i = Math.max(0, Math.min(r.n - 1, Math.round((e.clientX - c.left - r.X(0)) / r.ancho)));
        if (cz){ cz.setAttribute('x1', r.X(i)); cz.setAttribute('x2', r.X(i)); cz.setAttribute('visibility', 'visible'); }
        globo.innerHTML = r.dice(i); globo.style.display = 'block'; const a = globo.offsetWidth, x = c.left - p.left + r.X(i);
        globo.style.left = Math.max(6, Math.min(p.width - a - 6, x + (x + a + 16 > p.width ? -a - 12 : 12))) + 'px'; globo.style.top = (c.top - p.top + 4) + 'px'; };
      v.addEventListener('pointermove', mueve); v.addEventListener('pointerdown', mueve); v.addEventListener('pointerleave', fuera); });
    entra = false;
  }
  let ancho = 0;
  window.addEventListener('resize', () => { if (caja && caja.clientWidth && caja.clientWidth !== ancho){ ancho = caja.clientWidth; pinta(); } });
  window.PANEL = {
    /** Pinta el panel dentro de una caja. «ex» son los exámenes del ejemplo. */
    pon(donde, quien, ex){
      if (!document.getElementById('pnCss')){ const s = document.createElement('style'); s.id = 'pnCss'; s.textContent = CSS; document.head.append(s); }
      if (caja !== donde){ caja = donde; entra = true; cual = ''; donde.addEventListener('click', ev => { const b = ev.target.closest('[data-pn]'); if (!b) return; cual = b.dataset.pn; entra = true; pinta(); donde.querySelector('[data-pn="' + cual + '"]').focus({preventScroll: true}); }); }
      nombre = quien; examenes = ex; ancho = donde.clientWidth; pinta();
    },
    /** Los mismos números, como los usa el informe de cada asignatura. */
    progreso: hasta => [].concat(...ASIG.map(x => x.temas.map(t => ({asig: x.a, tema: t[0], hechos: t[1], de: t[1], bien: t[2], mal: t[1] - t[2], trabajar: t[3], mapa: '', hasta: hasta})))),
    datos: ASIG
  };
})();
