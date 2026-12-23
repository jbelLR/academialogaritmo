/* Panel de la academia: todos los alumnos del campus, lo que hay por corregir y por contestar, y ver lo que ve cada uno.
   Se carga al entrar con la clave del panel. Aquí no va ningún dato: todo llega del servidor. Usa las funciones de campus.html. */
(function(){
  const css = document.createElement('style');
  css.textContent = `
  #pAdmin .cab{margin-bottom:14px}
  .adN{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:6px}
  .adN a{background:rgba(255,255,255,.08);border-radius:14px;padding:12px 8px;text-align:center;color:#fff;text-decoration:none;font-size:13.5px;line-height:1.25}
  .adN b{display:block;font-size:28px;line-height:1.1}
  .adN a.hay{background:#E9A93A;color:#20160A}
  .adC{background:rgba(255,255,255,.08);border-radius:16px;padding:14px 15px;margin-bottom:10px}
  .adC h3{font-size:19px;line-height:1.2;margin:0}
  .adC h3 small{font-size:14px;font-weight:600;opacity:.75;margin-left:6px}
  .adC p{font-size:15.5px;line-height:1.4;margin:5px 0 0;overflow-wrap:anywhere}
  .adC .q{opacity:.75}
  .adL{display:grid;grid-template-columns:auto 1fr;gap:3px 12px;font-size:15px;line-height:1.4;margin-top:9px}
  .adL dt{opacity:.7}
  .adL dd{margin:0;overflow-wrap:anywhere}
  .adF{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
  .adF span{font-size:13.5px;font-weight:700;border-radius:99px;padding:4px 11px;background:rgba(233,169,58,.2);color:#f6cd86}
  .adB{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
  .adB button,.adB a.btn{font-size:15px;padding:11px 14px}
  #pAdmin textarea,#pAdmin input{font:inherit;font-size:16px;width:100%;margin-top:10px;padding:11px 12px;border-radius:12px;border:1.5px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff}
  #pAdmin textarea{min-height:74px;resize:vertical}
  #pAdmin textarea::placeholder,#pAdmin input::placeholder{color:rgba(255,255,255,.6)}
  #pAdmin textarea:focus-visible{outline:3px solid #fff;outline-offset:2px}
  .adRev{white-space:pre-wrap;border-left:3px solid #E9A93A;padding-left:10px}`;
  document.head.appendChild(css);

  const P = $('#pAdmin'); let d = null, busca = '';
  const dia = s => fechaMedia(s), plural = (n, uno, varios) => n + ' ' + (n === 1 ? uno : varios);
  /** «2026-12-23 12:36» → «miércoles, 23 dic, 12:36» */
  const cuando = t => { const x = String(t || ''); return x ? dia(x.slice(0, 10)) + (x.length > 10 ? ', ' + x.slice(11, 16) : '') : ''; };

  /** Su próxima clase, {fecha, ini, fin}, o nada. Mismo orden que en el campus: día suelto, periodo, días fijos y lo programado. */
  function proxima(a){
    for (let n = 0; n <= 60; n++){
      const s = iso(mas(n)), w = deIso(s).getDay(), su = a.sueltas.find(x => x.fecha === s);
      if (su) return su;
      if (festivo(s)) continue;
      const p = a.periodos.filter(x => (!x.desde || x.desde <= s) && (!x.hasta || x.hasta >= s)), t = p.find(x => x.dia === w);
      if (t) return {fecha: s, ini: t.ini, fin: t.fin};
      if ((!p.length && a.horario.indexOf(w) >= 0) || a.programa.indexOf(s) >= 0) return {fecha: s, ini: '', fin: ''};
    }
    return null;
  }
  const mandada = (a, x) => a.entregas.some(e => recorta(e.deber) === recorta(x.que) || recorta(tituloCorto(e.deber)) === recorta(tituloCorto(x.que)));
  const MES = () => hoy().toLocaleDateString('es-ES', {month: 'long'});
  /** Lo que falta por poner o por saber de cada alumno. */
  function faltas(a, pr){
    const l = [], v = a.vuelve, hoyI = iso(hoy()), dice = v && v.fecha >= hoyI;
    if (!pr) l.push(dice ? 'Dijo que vuelve el ' + dia(v.fecha) + ', sin apuntar' : 'Sin próxima clase');
    else if (!pr.ini) l.push('Próxima clase sin hora');
    const pd = a.documentos.find(x => /protecci/i.test(x.que));
    if (!pd) l.push('Protección de datos: no consta'); else if (!pd.esta) l.push('Falta la hoja de protección de datos');
    a.documentos.filter(x => !x.esta && !/protecci/i.test(x.que)).forEach(x => l.push('Falta: ' + x.que));
    if (!a.progreso) l.push('Sin progreso puesto');
    const im = a.importes.find(x => llano(x.mes).indexOf(llano(MES())) === 0);
    if (!im) l.push('Sin importe de ' + MES()); else if (!im.estado) l.push(MES().replace(/^./, c => c.toUpperCase()) + ': ' + im.importe + ', sin marcar como pagado');
    return l;
  }
  const entro = x => x ? cuando(x.ultima) + (x.veces > 1 ? ' · ' + x.veces + ' veces' : '') : 'todavía no consta';

  function alumno(a){
    const pr = proxima(a), hoyI = iso(hoy()), pend = porFecha(a.deberes.filter(x => !mandada(a, x))), tarde = pend.filter(x => x.para && x.para < hoyI).length;
    const ex = a.examenes.slice().sort((x, y) => (x.fecha || '9') < (y.fecha || '9') ? -1 : 1)[0], f = faltas(a, pr), nom = esc(a.nombre.split(' ')[0]);
    return '<div class="adC"><h3>' + esc(a.nombre) + '<small>' + esc(a.curso || 'sin curso') + (a.activo ? '' : ' · no puede entrar') + '</small></h3><dl class="adL">' +
      '<dt>Próxima clase</dt><dd>' + (pr ? esc(dia(pr.fecha) + deA(pr)) : '—') + '</dd>' +
      '<dt>Para casa</dt><dd>' + (a.deberes.length ? (pend.length ? plural(pend.length, 'tarea', 'tareas') + ' por entregar' + (tarde ? ', ' + tarde + ' con el día pasado' : '') : 'todo entregado') : 'nada puesto') + '</dd>' +
      '<dt>Examen</dt><dd>' + (ex ? esc([ex.asig, ex.fecha ? dia(ex.fecha) : ex.cuando || 'sin día', ex.tema].filter(Boolean).join(' · ')) : 'ninguno apuntado') + '</dd>' +
      '<dt>Entró el alumno</dt><dd>' + esc(entro(a.alumno)) + '</dd><dt>Entró la familia</dt><dd>' + esc(entro(a.familia)) + '</dd></dl>' +
      (f.length ? '<div class="adF">' + f.map(x => '<span>' + esc(x) + '</span>').join('') + '</div>' : '') +
      '<div class="adB"><button data-ver="' + esc(a.id) + '">Ver como ' + nom + '</button><button class="sec" data-ver="' + esc(a.id) + '" data-fam="1">Ver como su familia</button></div></div>';
  }
  function entrega(e, i){
    return '<div class="adC" data-ent="' + i + '"><h3>' + esc(e.nombre) + '<small>' + esc(cuando(e.recibida)) + '</small></h3><p>' + esc(tituloCorto(e.deber)) + '</p>' +
      '<div class="adB">' + e.fotos.map((u, n) => '<a class="btn sec" href="' + esc(u) + '" target="_blank" rel="noopener">📷 Foto ' + (n + 1) + '</a>').join('') + '</div>' +
      (e.revision ? '<p class="q">Revisión, solo para la academia:</p><p class="adRev">' + esc(e.revision) + '</p>' : '') +
      '<textarea maxlength="600" aria-label="Comentario para el alumno" placeholder="Comentario: lo ven el alumno y su familia">' + esc(e.comentario) + '</textarea>' +
      '<div class="adB"><button data-corregir="' + i + '">✔ Marcar como corregido</button></div></div>';
  }
  function peticion(p, i){
    const clase = p.pide === 'Reservar clase';
    return '<div class="adC" data-pet="' + i + '"><h3>' + esc(p.nombre) + '<small>' + esc(cuando(p.recibida)) + '</small></h3><p><b>' + esc(p.pide.replace(/^Familia: /, 'La familia ')) + '</b></p>' +
      '<p>' + esc([p.fecha ? fechaLarga(p.fecha) : '', p.asig, p.detalle].filter(Boolean).join(' · ')) + '</p>' + (p.pago ? '<p class="q">Contestada con «falta pago».</p>' : '') +
      '<input maxlength="300" aria-label="Respuesta" placeholder="Respuesta, si hace falta">' +
      '<div class="adB"><button data-vale="sí">Sí</button>' + (clase && !p.pago ? '<button class="sec" data-vale="falta pago">Hay hueco, falta el pago</button>' : '') + '<button class="sec" data-vale="no">No</button></div></div>';
  }
  function pintaLista(){
    const q = llano(busca), l = d.alumnos.filter(a => !q || llano(a.nombre).indexOf(q) >= 0 || a.id.toLowerCase().indexOf(q) >= 0);
    $('#adLista').innerHTML = l.map(alumno).join('') || '<div class="vacio">No hay ninguno con ese nombre.</div>';
  }
  function pinta(){
    const sin = d.alumnos.filter(a => a.activo && !proxima(a)).length, caja = (n, t, id) => '<a href="#' + id + '" data-va="' + id + '" class="' + (n ? 'hay' : '') + '"><b>' + n + '</b>' + t + '</a>';
    P.innerHTML = '<div class="cab"><h1>Panel de la academia<small>' + plural(d.alumnos.length, 'alumno', 'alumnos') + ' en el campus</small></h1><button class="sec" id="adOtra">Actualizar</button><button class="sec" id="adSale">Salir</button></div>' +
      '<div class="adN">' + caja(d.entregas.length, 'por corregir', 'adEnt') + caja(d.peticiones.length, 'por contestar', 'adPet') + caja(sin, 'sin próxima clase', 'adAlu') + '</div>' +
      '<div class="tanda" id="adAlu"><span>Alumnos</span></div>' + (d.alumnos.length > 6 ? '<input id="adBusca" type="search" style="margin:0 0 10px" placeholder="Buscar por nombre" aria-label="Buscar por nombre" value="' + esc(busca) + '">' : '') + '<div id="adLista"></div>' +
      '<div class="tanda" id="adEnt"><span>Fotos por corregir</span></div>' + (d.entregas.map(entrega).join('') || '<div class="vacio">Nada por corregir.</div>') +
      '<div class="tanda" id="adPet"><span>Peticiones por contestar</span></div>' + (d.peticiones.map(peticion).join('') || '<div class="vacio">Nada por contestar.</div>');
    pintaLista();
    if ($('#adBusca')) $('#adBusca').oninput = ev => { busca = ev.target.value; pintaLista(); };
  }
  async function trae(params, texto){
    cargando(texto); const r = await api(params); cargando('');
    if (!r.ok){ avisa(r.error || 'No ha funcionado. Prueba otra vez.'); return null; }
    return r;
  }
  function avisa(t){ const x = $('#toast'); x.textContent = t; x.style.display = 'block'; clearTimeout(avisa.t); avisa.t = setTimeout(() => x.style.display = 'none', 4000); }
  async function mira(id, fam){
    const a = d.alumnos.find(x => x.id === id), r = await trae({accion: 'datos', como: id, familia: fam}, 'Abriendo lo que ve…'); if (!r) return;
    alto = window.scrollY; mirando = {id: id, familia: fam, nombre: a.nombre};
    try { sessionStorage.removeItem('campusZona'); } catch(e){}
    abreCampus(r);
  }
  let alto = 0;
  P.addEventListener('click', async ev => {
    const va = ev.target.closest('[data-va]'); if (va){ ev.preventDefault(); return $('#' + va.dataset.va).scrollIntoView({behavior: 'smooth'}); }
    const b = ev.target.closest('button'); if (!b) return;
    if (b.id === 'adSale'){ guardaClave(''); clave = ''; d = null; P.innerHTML = ''; return ver('pEntrar'); }
    if (b.id === 'adOtra'){ const r = await trae({accion: 'datos'}, 'Actualizando…'); if (r){ d = r; pinta(); } return; }
    if (b.dataset.ver) return mira(b.dataset.ver, !!b.dataset.fam);
    if (b.dataset.corregir){
      const e = d.entregas[+b.dataset.corregir], t = b.closest('.adC').querySelector('textarea').value.trim();
      const r = await trae({accion: 'corregir', fila: e.fila, recibida: e.recibida, id: e.id, comentario: t}, 'Guardando…');
      if (r){ d = r; pinta(); avisa('✔ Corregido. Ya lo ven ' + e.nombre.split(' ')[0] + ' y su familia.'); }
    }
    if (b.dataset.vale){
      const c = b.closest('.adC'), p = d.peticiones[+c.dataset.pet];
      const r = await trae({accion: 'contestar', ref: p.ref, vale: b.dataset.vale, respuesta: c.querySelector('input').value.trim()}, 'Guardando…');
      if (r){ d = r; pinta(); avisa('✔ Contestado: ' + b.dataset.vale); }
    }
  });
  window.ADMIN = {
    abre(r){ mirando = null; datos = null; real = false; d = r; pinta(); ver('pAdmin'); },
    /** De mirar a un alumno, otra vez al panel, por donde iba. */
    vuelve(){ mirando = null; datos = null; real = false; document.body.classList.remove('mirando', 'fam'); $('#mira').hidden = true; ver('pAdmin'); window.scrollTo(0, alto); }
  };
})();
