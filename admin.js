/* Panel de la academia: lista de alumnos con buscador y filtros, y la ficha de cada uno: fotos por corregir, peticiones, deberes y datos.
   Se carga al entrar con la clave del panel. Aquí no va ningún dato: todo llega del servidor. Usa las funciones de campus.html. */
(function(){
  const css = document.createElement('style');
  css.textContent = `
  #pAdmin.on{max-width:none;padding:0;display:grid;grid-template-columns:330px minmax(0,1fr);height:100vh;height:100dvh;min-height:0;background:#fff;color:#12262F;line-height:1.45}
  #pAdmin *{min-width:0}
  #pAdmin button,#pAdmin a.btn{font-size:15px;font-weight:700;padding:10px 16px;min-height:44px;border-radius:9px}
  #pAdmin button.sec,#pAdmin a.btn.sec{background:#E6EDEF;color:#12262F}
  #pAdmin :focus-visible{outline:3px solid #E9A93A;outline-offset:2px}
  #pAdmin h2,#pAdmin h3{line-height:1.15}
  .adS{background:#0F3A4D;color:#fff;display:flex;flex-direction:column;height:100%;overflow:hidden}
  .adT{padding:18px 16px 12px}
  .adT h1{font-size:22px;line-height:1.15}
  .adT p{font-size:14px;opacity:.8;margin-top:3px}
  #adBusca{font:inherit;font-size:16px;width:100%;min-height:44px;margin-top:12px;padding:9px 12px;border-radius:9px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.1);color:#fff}
  #adBusca::placeholder{color:rgba(255,255,255,.7)}
  .adFi{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
  #pAdmin .adFi button{font-size:13.5px;font-weight:600;padding:6px 11px;min-height:36px;border-radius:99px;background:rgba(255,255,255,.12);color:#fff}
  #pAdmin .adFi button[aria-pressed=true]{background:#E9A93A;color:#20160A}
  .adLi{flex:1;overflow-y:auto;border-top:1px solid rgba(255,255,255,.16);padding:6px 8px}
  #pAdmin .adLi button{display:flex;align-items:center;gap:8px;width:100%;text-align:left;background:transparent;color:#fff;font-weight:600;padding:8px 10px;min-height:52px;transform:none}
  #pAdmin .adLi button:hover{background:rgba(255,255,255,.08)}
  #pAdmin .adLi button[aria-current=true]{background:#fff;color:#12262F}
  .adLi .n{flex:1;line-height:1.25}
  .adLi small{display:block;font-size:13px;font-weight:400;opacity:.8}
  .adLi em{flex:none;font-style:normal;font-size:13px;font-weight:700;border-radius:99px;padding:3px 9px;background:#E9A93A;color:#20160A}
  .adLi em.p{background:#F4D9D4;color:#7C1F12}
  .adLi .nada{font-size:15px;padding:14px 10px;opacity:.85}
  .adPie{display:flex;gap:8px;padding:10px 12px;border-top:1px solid rgba(255,255,255,.16)}
  #pAdmin .adPie button{flex:1;background:rgba(255,255,255,.14);color:#fff}
  .adM{overflow-y:auto;height:100%;padding:26px clamp(16px,3vw,44px) 60px}
  #pAdmin #adVolver{display:none}
  .adH{display:flex;flex-wrap:wrap;gap:12px 24px;justify-content:space-between;align-items:flex-start}
  .adH h2{font-size:32px}
  .adH p{color:#52666F;margin-top:4px}
  .adB{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  .adF{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}
  .adF span{font-size:14px;font-weight:600;border-radius:7px;padding:4px 10px;background:#FBEBCB;color:#65420A}
  .adD{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px 24px;margin:18px 0 0;padding:14px 0;border-block:1px solid #D5DEE1}
  .adD dt{font-size:14px;color:#52666F}
  .adD dd{margin:1px 0 0;font-weight:600;font-size:15.5px;overflow-wrap:anywhere}
  .adX{margin-top:28px}
  .adX>h3{font-size:21px;margin-bottom:12px}
  #pAdmin .adE{display:flex;gap:6px;overflow-x:auto;padding:3px 3px 10px}
  #pAdmin .adE button{flex:none;max-width:250px;text-align:left;font-size:14px;line-height:1.25;background:#EEF3F4;color:#12262F}
  #pAdmin .adE button[aria-pressed=true]{background:#0F3A4D;color:#fff}
  .adE small{display:block;font-weight:400;font-size:13px;opacity:.85}
  .adV{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(300px,1fr);gap:22px}
  .adV.gra{position:fixed;inset:0;z-index:25;background:#fff;grid-template-columns:minmax(0,1fr) clamp(320px,25vw,430px);gap:0}
  .adV.gra>div:first-child{position:static;align-self:stretch;height:100vh;height:100dvh;display:flex;flex-direction:column;min-width:0;padding:8px 0 0 8px}
  .adV.gra>div:first-child>.adB{margin:0 8px 8px 0}
  .adV.gra .adFo{flex:1;height:auto;min-height:0;border-radius:10px 10px 0 0}
  .adV.gra .adSe{margin-right:8px}
  .adV.gra>div:last-child{height:100vh;height:100dvh;overflow-y:auto;padding:12px 14px 40px;border-left:1px solid #D5DEE1}
  .adQue{flex:1 1 160px;min-width:0;font-weight:700;font-size:15px;line-height:1.25;align-self:center}
  .adQue small{display:block;font-weight:400;color:#52666F}
  .adV>div:first-child{position:sticky;top:0;align-self:start}
  .adV iframe{display:block;width:100%;height:calc(100vh - 150px);min-height:420px;border:1px solid #D5DEE1;border-radius:10px;background:#EEF3F4}
  .adV .adB{margin-bottom:10px}
  .adFo{height:calc(100vh - 150px);min-height:420px;overflow:auto;border-radius:10px;background:#1A1D1F;color:#fff}
  .adFo p{padding:20px}
  .adPa{position:relative;width:100%}
  .adPa img{display:block;width:100%;height:auto}
  .adPa svg{position:absolute;inset:0;width:100%;height:100%}
  .adPa g{cursor:pointer}
  .adPa text{font-weight:800;paint-order:stroke;stroke:#fff;stroke-linejoin:round}
  #pAdmin .adIt{display:block;width:100%;text-align:left;background:#F3F6F7;color:#12262F;font-weight:400;font-size:15.5px;line-height:1.45;padding:11px 13px;margin-top:9px;border:2px solid transparent;transform:none}
  #pAdmin .adIt.sel{border-color:#E9A93A}
  .adIt b{display:inline-block;color:#fff;border-radius:6px;padding:1px 9px;margin-right:8px}
  .adIt .en{display:block;margin:6px 0;overflow-x:auto;overflow-y:hidden;padding-bottom:2px}
  .f-p{background:#925C00}
  .adMa .p{background:#E0A33A}
  .adMio{background:#FFF7E6;border:1px solid #E9C98A;border-radius:10px;padding:12px 13px;margin-top:6px}
  #pAdmin .adMio button{padding:7px 11px;font-size:14.5px}
  #pAdmin .adMio button.ya{background:#0F3A4D;color:#fff}
  .adMio input{margin:9px 0}
  .adSuyo{display:block;margin-top:5px;color:#65420A;font-weight:700}
  .f-o{background:#176C4E}.f-x{background:#C23B2A}.f-n{background:#925C00}
  #pAdmin .adOk{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
  #pAdmin .adOk button{background:#E3F1EB;color:#176C4E;padding:6px 10px;min-width:54px}
  #pAdmin .adOk .sinp{background:#FBEBCB;color:#65420A}
  #pAdmin .adOk .sel{outline:3px solid #E9A93A}
  .adV details{margin-top:12px}.adV summary{cursor:pointer;font-weight:700;min-height:32px}
  .adMa b[data-ej]{cursor:pointer}.adMa b.sel{outline:2px solid #12262F;outline-offset:1px;position:relative}
  .adV h4{font-size:16px;margin:16px 0 6px}
  .adV h4:first-child{margin-top:0}
  .adCo{background:#F3F6F7;border-radius:10px;padding:16px 18px;font-size:15.5px;overflow-wrap:anywhere}
  .adCo h4{margin:0}
  .adCo .adOjo{margin:2px 0 0}
  .adCo p{margin-top:10px}
  .adCo b.t{display:block;margin-top:14px;font-size:15px}
  .adCo ul{list-style:none;margin-top:4px}
  .adCo li{border-left:3px solid currentColor;padding:2px 0 2px 11px;margin-top:7px}
  .adCo li span{color:#12262F}
  .adG{display:flex;gap:2px;height:14px;border-radius:5px;overflow:hidden;margin-top:12px}
  .adLe{display:flex;flex-wrap:wrap;gap:2px 16px;font-size:14px;margin-top:6px}
  .adLe b{font-size:17px}
  .c-ok{color:#1D7F63}.c-mal{color:#B3261E}.c-med{color:#8A5A00}.c-no{color:#52666F}
  .adG .c-ok{background:#1D7F63}.adG .c-mal{background:#C23B2A}.adG .c-med{background:#E0A33A}.adG .c-no{background:#A9B6BB}
  .adPr{margin-top:18px;border-block:1px solid #D5DEE1;padding:14px 0}
  .adPr h3{font-size:17px}
  .adVa{display:flex;flex-wrap:wrap;align-items:center;gap:10px 20px;background:#E9F5EF;border:1px solid #9CCFB5;border-radius:10px;padding:12px 14px;margin:0 0 12px}
  .adVa div{flex:1 1 320px}
  .adVa p{margin:3px 0 0;font-size:15px;color:#3C5148}
  .adFa{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:12px 28px}
  .adFa>div{display:flex;gap:14px;border-top:1px solid #D5DEE1;padding-top:10px}
  .adFa .n{font-size:30px;line-height:1;color:#B3261E;min-width:36px}
  .adFa small{color:#52666F;font-size:14px}
  #pAdmin .adFa .adOk{margin-top:6px}
  #pAdmin .adFa .adOk button{background:#FBE9E7;color:#8F1D16}
  #pAdmin .adFa .adOk button.fn{background:#FCEFD6;color:#6B4300}
  .adPa.dibuja{cursor:crosshair;touch-action:none}
  .adPa.dibuja svg [data-ej]{pointer-events:none}
  .adSe{background:#E8F1FF;border:1px solid #9DBDF0;border-radius:10px;padding:12px 13px;margin:0 0 12px}
  .adSe input,.adSe select{font:inherit;font-size:16px;padding:10px 12px;border-radius:9px;border:1px solid #8AA0A9;background:#fff;color:#12262F}
  .adSe input{width:100%;margin:9px 0}
  .adSe select{padding:6px 8px;margin-left:6px}
  .adPu summary{cursor:pointer;font-size:17px;font-weight:700;min-height:32px}
  .adPr summary{cursor:pointer;margin-top:12px;min-height:30px}
  .adPr summary h3{display:inline}
  .adPr details .adBl{margin-top:8px}
  .adPr h3 small{font-size:15px;font-weight:500;color:#52666F;margin-left:6px}
  .adPr h3+.adBl{margin-top:10px}
  .adPr .adBl+h3{margin-top:16px}
  .adBl{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px 16px}
  .adBl div{font-size:13.5px;line-height:1.25}
  .adBl i{display:flex;height:9px;background:#DDE5E8;border-radius:5px;overflow:hidden;margin-bottom:5px}
  .adBl u{display:block;height:100%}
  .adBl .ok{background:#1D7F63}.adBl .mal{background:#C23B2A}.adBl .sin{background:#E0A33A}
  .adBl span{color:#52666F}
  .adBl.mapa{grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}
  .adMa{display:grid;grid-template-columns:repeat(30,minmax(0,1fr));gap:1px;margin-bottom:5px}
  .adMa b{aspect-ratio:1;border-radius:2px;background:#DDE5E8}
  .adMa .o{background:#1D7F63}.adMa .x{background:#C23B2A}.adMa .n{background:#E0A33A}
  #pAdmin textarea,#pAdmin .adP input,#pAdmin .adMio input{font:inherit;font-size:16px;width:100%;padding:11px 12px;border-radius:9px;border:1px solid #8FA2AA;background:#fff;color:#12262F}
  #pAdmin textarea{min-height:130px;resize:vertical}
  .adV .adOjo{font-size:14px;color:#52666F;margin:6px 0 10px}
  .adP{background:#EEF3F4;border-radius:10px;padding:14px 16px;margin-bottom:10px}
  .adP p{margin:2px 0 10px}
  .adP .adB{margin-top:10px}
  .adDe{width:100%;border-collapse:collapse;font-size:15.5px}
  .adDe th{text-align:left;font-size:14px;font-weight:600;color:#52666F;padding:0 12px 6px 0}
  .adDe td{border-top:1px solid #D5DEE1;padding:9px 12px 9px 0;vertical-align:top;overflow-wrap:anywhere}
  .adDe td:nth-child(n+2),.adDe th:nth-child(n+2){white-space:nowrap}
  .adDe b{font-weight:700}
  .adDe .si{color:#1D6B47}.adDe .co{color:#8A5A00}.adDe .no{color:#B3261E}
  .adLibre{color:#52666F;max-width:60ch}
  #toast{z-index:65}
  #adGu{position:fixed;right:16px;bottom:16px;z-index:60;background:#16323C;color:#fff;font-size:14px;padding:7px 13px;border-radius:99px;pointer-events:none}#adGu[hidden]{display:none}
  @media(max-width:1180px){.adV{grid-template-columns:minmax(0,1fr)}.adV iframe,.adFo{height:60vh}.adV>div:first-child{position:static}}
  @media(max-width:900px){.adV.gra{grid-template-columns:minmax(0,1fr);grid-template-rows:62vh minmax(0,1fr)}.adV.gra>div:first-child,.adV.gra>div:last-child{height:auto;min-height:0}.adV.gra>div:last-child{border-left:0;border-top:1px solid #D5DEE1}}
  @media(max-width:760px){
    #pAdmin.on{display:block;height:auto;min-height:100vh}
    .adS{height:100vh;height:100dvh}
    .adM{display:none;height:auto;padding-top:14px}
    #pAdmin.ficha .adS{display:none}#pAdmin.ficha .adM{display:block}
    #pAdmin #adVolver{display:inline-block;margin-bottom:14px}
    .adH h2{font-size:27px}
  }`;
  document.head.appendChild(css);
  const gu = document.createElement('div'); gu.id = 'adGu'; gu.hidden = true; gu.setAttribute('role', 'status'); gu.textContent = 'Guardando…'; document.body.appendChild(gu);

  const P = $('#pAdmin'), borr = {};                          // borr: comentarios y respuestas a medio escribir, solo mientras el panel está abierto
  const prog = {};                                            // progreso del dosier de cada alumno, según se van abriendo
  const det = {}, fot = {};                                     // lo que ha mandado cada alumno, con su corrección, y las fotos ya bajadas
  const vuelta = {}, giradas = {};                              // giros hechos a mano, y las fotos ya enderezadas
  let DOS = null, ejer = '', zoom = 1, marcas = true, grande = false;          // DOS: los dosieres (bloques y enunciados), sin datos de nadie
  let d = null, L = [], busca = '', filtro = 'todos', sel = '', ent = 0, foto = 0;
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
  const entro = x => x ? cuando(x.ultima) + (x.veces > 1 ? ' · ' + x.veces + ' veces' : '') : 'no consta';
  const limpio = t => llano(String(t || '').replace(/\s*\(.*?\)\s*$/, ''));
  const deFamilia = t => /\(familia\)\s*$/i.test(t || '');
  const claveDe = e => e.id + '|' + e.recibida + '|' + e.fila;

  /** Junta a cada alumno con sus fotos y sus peticiones. Lo que llega de alguien que no está en la lista sale aparte, para que nada se quede sin ver. */
  function junta(){
    L = d.alumnos.map(a => ({a: a, id: a.id, nombre: a.nombre, ent: [], pet: [], pr: proxima(a)}));
    const de = x => {
      let f = x.id && L.find(l => l.id === x.id);
      if (!f){ const mismos = L.filter(l => limpio(l.nombre) === limpio(x.nombre)); if (mismos.length === 1 && !x.id) f = mismos[0]; }
      if (!f){ f = {a: null, id: 'otro:' + (x.id || limpio(x.nombre)), nombre: String(x.nombre || 'Sin nombre').replace(/\s*\(familia\)\s*$/i, ''), ent: [], pet: [], pr: null}; L.push(f); }
      return f;
    };
    d.entregas.forEach(e => de(e).ent.push(e));
    d.peticiones.forEach(p => de(p).pet.push(p));
    L.forEach(l => { l.ent.sort((x, y) => x.recibida < y.recibida ? -1 : 1); l.falta = l.a ? faltas(l.a, l.pr) : []; });
    L.sort((x, y) => (y.pet.length > 0) - (x.pet.length > 0) || (y.ent.length > 0) - (x.ent.length > 0) || x.nombre.localeCompare(y.nombre, 'es'));
  }
  function sinPago(l){ if (!l.a || !l.a.activo) return false; const im = l.a.importes.find(x => llano(x.mes).indexOf(llano(MES())) === 0); return !im || !im.estado; }
  const FILTROS = [
    ['todos', 'Todos', () => true], ['corregir', 'Por corregir', l => l.ent.length > 0], ['contestar', 'Por contestar', l => l.pet.length > 0],
    ['clase', 'Sin próxima clase', l => !!l.a && l.a.activo && !l.pr], ['pago', 'Pago del mes', sinPago]];
  const visibles = () => { const q = llano(busca), f = FILTROS.find(x => x[0] === filtro)[2]; return L.filter(l => f(l) && (!q || llano(l.nombre).indexOf(q) >= 0 || l.id.toLowerCase().indexOf(q) >= 0 || llano(l.a && l.a.curso).indexOf(q) >= 0)); };

  function pintaFiltros(){ $('#adFi').innerHTML = FILTROS.map(f => '<button data-filtro="' + f[0] + '" aria-pressed="' + (f[0] === filtro) + '">' + f[1] + ' ' + L.filter(f[2]).length + '</button>').join(''); }
  function pintaLista(){
    $('#adLista').innerHTML = visibles().map(l => '<button data-al="' + esc(l.id) + '" aria-current="' + (l.id === sel) + '"><span class="n">' + esc(l.nombre) + '<small>' + esc(!l.a ? 'No está en la lista del campus' : (l.a.curso || 'Sin curso') + (l.a.activo ? '' : ' · no puede entrar')) + '</small></span>' +
      (l.pet.length ? '<em class="p">' + plural(l.pet.length, 'petición', 'peticiones') + '</em>' : '') + (l.ent.length ? '<em>' + l.ent.length + ' por corregir</em>' : '') + '</button>').join('') ||
      '<p class="nada">' + (busca ? 'No hay ninguno con ese nombre o curso.' : 'No hay ninguno en este filtro.') + '</p>';
  }

  /** La revisión que deja la IA en la hoja, con sus cuentas y los fallos en lista. No se pierde texto: lo que no se reconoce sale como párrafo. */
  const GR = [['ok', 'bien', /(\d+) bien\b|los (\d+) están bien/g], ['mal', 'mal', /(\d+) mal\b/g], ['med', 'sin acabar', /(\d+) (?:a medias|sin acabar|sin simplificar)/g], ['no', 'no se ve o no está', /(\d+) (?:que )?(?:no se (?:leen?|pueden? valorar)|sin hacer)/g]];
  function correccion(t){
    const m = String(t).match(/^Borrador IA(?: (\d+\/\d+))?:\s*/), lin = String(t).slice(m ? m[0].length : 0).split('\n').map(x => x.trim()).filter(Boolean);
    const c = GR.map(g => [...(lin[0] || '').matchAll(g[2])].reduce((n, x) => n + +(x[1] || x[2]), 0)), tot = c.reduce((a, b) => a + b, 0);
    let h = '<h4>Corrección de la IA</h4><p class="adOjo">' + (m ? 'Borrador' + (m[1] ? ' del ' + m[1] : '') + '. ' : '') + 'Solo lo ve la academia.</p>';
    if (tot > 1) h += '<div class="adG">' + c.map((n, i) => n ? '<i class="c-' + GR[i][0] + '" style="flex:' + n + '"></i>' : '').join('') + '</div><div class="adLe">' + c.map((n, i) => n ? '<span class="c-' + GR[i][0] + '"><b>' + n + '</b> ' + GR[i][1] + '</span>' : '').join('') + '</div>';
    lin.forEach(x => {
      const k = x.match(/^(Bien|Mal|Sin acabar|No se leen?|No se pueden? valorar):\s*/);
      if (!k){ h += '<p>' + esc(x) + '</p>'; return; }
      const cl = k[1] === 'Bien' ? 'ok' : k[1] === 'Mal' ? 'mal' : k[1] === 'Sin acabar' ? 'med' : 'no', l = x.slice(k[0].length).split(/(?:,|;|\.| y)\s+(?=\d{1,2}(?:-\d{1,2}|[a-f])? \()/);
      h += '<b class="t c-' + cl + '">' + k[1] + '</b><ul class="c-' + cl + '">' + l.map(y => '<li><span>' + esc(y) + '</span></li>').join('') + '</ul>';
    });
    return h;
  }
  /** El dosier casilla a casilla, si la hoja lo trae: «o» bien, «x» mal, «n» sin acabar o sin comprobar y «.» sin hacer; «|» separa fáciles, medios y tipo examen. */
  const casillas = m => '<div class="adMa">' + String(m).replace(/\|/g, '').split('').map((c, i) => '<b class="' + (/[oxn]/.test(c) ? c : '') + '" title="Ejercicio ' + (i + 1) + ': ' + ({o: 'bien', x: 'mal', n: 'sin acabar o sin comprobar'}[c] || 'sin hacer') + '"></b>').join('') + '</div>';
  /** Arriba de la ficha: cuánto lleva del dosier, por bloques, y cuántas tareas ha mandado. */
  function progreso(l){
    const a = l.a, p = prog[l.id], n = a.deberes.filter(x => mandada(a, x) || l.ent.some(e => recorta(tituloCorto(e.deber)) === recorta(tituloCorto(x.que)))).length;
    const tareas = a.deberes.length ? 'Ha mandado ' + n + ' de ' + plural(a.deberes.length, 'tarea', 'tareas') + '.' : 'No tiene tareas puestas.';
    if (p === undefined) return '<h3>Progreso del dosier</h3><p class="adLibre">Mirando…</p>';
    const con = (p || []).filter(x => x.de > 0), asigs = con.map(x => x.asig).filter((x, i, t) => t.indexOf(x) === i);
    if (!con.length && !mapas(l, con)) return '<h3>Progreso del dosier</h3><p class="adLibre">' + tareas + (p ? ' Sus ejercicios del dosier todavía no están contados en la hoja, en «Campus progreso».' : ' No se ha podido mirar su progreso.') + '</p>';
    return mapas(l, con) + asigs.filter(as => !dosDe(l, as)).map(as => {
      const f = con.filter(x => x.asig === as), t = k => f.reduce((s, x) => s + (+x[k] || 0), 0), he = t('hechos'), de = t('de'), hasta = f.map(x => x.hasta || '').sort().pop(), w = (v, x) => 'width:' + Math.min(100, 100 * v / x.de) + '%';
      return '<h3>Progreso del dosier' + (as ? ' de ' + esc(as) : '') + ': ' + Math.round(100 * he / de) + ' %<small>' + he + ' de ' + de + ' ejercicios' + (hasta ? ', contados hasta el ' + esc(dia(hasta)) : '') + '</small></h3><div class="adBl' + (f.some(x => x.mapa) ? ' mapa' : '') + '">' +
        f.map(x => '<div' + (x.trabajar ? ' title="' + esc(x.trabajar) + '"' : '') + '>' + (x.mapa ? casillas(x.mapa) : '<i><u class="ok" style="' + w(x.bien, x) + '"></u><u class="mal" style="' + w(x.mal, x) + '"></u><u class="sin" style="' + w(Math.max(0, x.hechos - x.bien - x.mal), x) + '"></u></i>') + esc(x.tema) + ' <span>' + x.hechos + '/' + x.de + '</span></div>').join('') + '</div>';
    }).join('') + '<p class="adLibre" style="margin-top:10px;max-width:none"><b class="c-ok">Verde</b>, bien. <b class="c-med">Naranja</b>, a medias, sin pasos o sin comprobar. <b class="c-mal">Rojo</b>, mal. ' + tareas + '</p>';
  }
  /** ¿Se puede pintar su dosier casilla a casilla? Hace falta tener fotos corregidas o el mapa en la hoja. */
  function dosDe(l, as){ const x = det[l.id]; return Object.keys(DOS || {}).find(k => DOS[k].asig === as && ((x && x.correcciones.some(c => c.dosier === k)) || (prog[l.id] || []).some(p => p.asig === as && p.mapa && DOS[k].bloques.some(b => b[0] === p.tema)))); }
  /** El dosier con cada ejercicio en su color: lo apuntado en «Campus progreso» más lo de las fotos. Si algún día lo hizo bien, cuenta como bien; si no, vale lo último. */
  function mapas(l, con){
    const H = hojas(l)[ent], ab = H && H.fotos.map(u => corrDe(l, idFoto(u))).find(Boolean), l2 = Object.keys(DOS || {}).filter(k => dosDe(l, DOS[k].asig) === k), a1 = ab && l2.indexOf(ab.dosier) >= 0 ? ab.dosier : l2[0];   // abierto, el de la hoja que se mira
    return l2.sort((x, y) => (y === a1) - (x === a1)).map(k => {
      const D = DOS[k], m = {}, pon = (e, s, f) => { if (!m[e] || PESO[s] >= PESO[m[e].s]) m[e] = {s: s, f: f || (m[e] && m[e].s === s ? m[e].f : '')}; };
      con.filter(p => p.asig === D.asig && p.mapa).forEach(p => { const b = D.bloques.findIndex(z => z[0] === p.tema); if (b >= 0) p.mapa.replace(/\|/g, '').split('').forEach((c, i) => { if (/[oxn]/.test(c)) pon((b + D.ini) + '-' + (i + 1), c, ''); }); });
      ((det[l.id] || {}).correcciones || []).filter(c => c.dosier === k).sort((a, b) => a.dia < b.dia ? -1 : 1).forEach(c => limpiaEj(c).forEach(e => pon(e[0], e[1], c.foto)));
      const tot = D.bloques.reduce((n, b) => n + b[1], 0), v = Object.keys(m), cu = s => v.filter(e => m[e].s === s).length;
      const tit = '<h3>Dosier de ' + esc(D.asig) + ': ' + Math.round(100 * v.length / tot) + ' %<small>' + v.length + ' de ' + tot + ' ejercicios: ' + cu('o') + ' bien, ' + (cu('p') ? cu('p') + ' sin pasos, ' : '') + cu('n') + ' a medias, ' + cu('x') + ' mal</small></h3>', cuerpo = '<div class="adBl mapa">' + D.bloques.map((b, i) => {
        let h = '', n = 0; for (let j = 1; j <= b[1]; j++){ const e = (i + D.ini) + '-' + j, x = m[e]; if (x) n++; h += '<b class="' + (x ? x.s : '') + (x && x.f && e === ejer && corrDe(l, idAbierta()) === corrDe(l, x.f) ? ' sel' : '') + '"' + (x && x.f ? ' data-ej="' + e + '" data-hoja="' + x.f + '"' : '') + ' title="' + e + ': ' + (x ? NOM[x.s] : 'sin hacer') + '"></b>'; }
        return '<div><div class="adMa">' + h + '</div>' + (i + D.ini) + '. ' + esc(b[0]) + ' <span>' + n + '/' + b[1] + '</span></div>'; }).join('') + '</div>';
      return k === a1 ? tit + cuerpo : '<details><summary>' + tit + '</summary>' + cuerpo + '</details>';
    }).join('');
  }
  /** Las hojas de examen y el ejercicio del dosier del que sale cada apartado. */
  const EXAMEN = {examen3eso: {'1-1': ['1-61'], '1-2': ['1-75'], '2-1': ['2-44'], '2-2': ['2-74'], '3-1': ['3-38'], '3-2': ['3-72'], '3-3': ['3-61'], '4-1': ['4-32', '4-48'], '4-2': ['4-59'], '4-3': ['4-70'], '5-1': ['6-31', '6-33'], '5-2': ['6-62'], '6-1': ['8-49'], '6-2': ['8-61']}};
  const MADRE = {examen3eso: 'mates3eso'}, base = (c, id) => (EXAMEN[c.dosier] || {})[id] || [id];
  /** De qué tipo es un fallo. Manda lo que ponga la hoja entre corchetes al empezar la nota («[Signos] …»); si no, se saca de cómo está escrita. */
  const TIPOS = [
    ['No termina o no se ve', /^(Se queda|Solo copia|Copia un trozo|Lo deja en blanco|Solo pone|Solo pasa|No se (?:ve|lee)|Se lee|Calcula el corchete|Calcula bien|Apunta los datos|Hace solo|Pasa bien a fracción|Los números van bien|Desarrolla bien|Divide cada término|Escribe bien)/],
    ['Multiplicar polinomios', /términos parecidos|cada exponente sube/],
    ['Identidades notables', /doble producto|cuadrado de \d*x/],
    ['Potencias de monomios', /exponente afecta/],
    ['Ruffini', /Ruffini/],
    ['Sacar todo el factor común', /^Saca solo/],
    ['Quitar paréntesis y corchetes', /cambia(?:r)? (?:todos|los tres|el signo)|corchete|pierde el signo|^−2 · 3/],
    ['Exponentes negativos', /exponentes se restan|⁻|exponente −/],
    ['Simplificar al final', /[Ss]implificar|sin simplificar/],
    ['Despejar', /despej|[Mm]ezcla presiones/],
    ['Unidades y contestar la pregunta', /sin unidad|no dice qué/]];
  const TEMA = {2: 'Operar con fracciones', 4: 'Decimales y fracciones'};
  function tipoDe(c, e){
    const t = String(e[7] || ''), m = t.match(/^\[([^\]\d][^\]]*)\]/); if (m) return m[1];
    const x = TIPOS.find(y => y[1].test(t)); if (x) return x[0];
    return (/^mates|^examen/.test(c.dosier) && TEMA[parseInt(base(c, e[0])[0], 10)]) || 'Cuentas y despistes';
  }
  /* Que ya lo había fallado antes se sabe por la nota («Ya lo falló el 12/12.») o por un mapa de la hoja anterior a la foto. */
  /** En qué falla: los ejercicios mal o a medias, por tipo de fallo. Lo que en otra hoja ya está bien no sale. «×2» es que lo ha fallado en dos sitios distintos. */
  function fallos(l){
    const x = det[l.id]; if (!x || !x.correcciones.length) return '';
    const F = {}, bien = {}, antes = {};
    (prog[l.id] || []).forEach(q => Object.keys(DOS || {}).forEach(k => { const b = DOS[k].bloques.findIndex(z => z[0] === q.tema); if (DOS[k].asig === q.asig && b >= 0 && q.mapa) q.mapa.replace(/\|/g, '').split('').forEach((c, i) => { if (c === 'x') antes[k + ' ' + (b + DOS[k].ini) + '-' + (i + 1)] = q.hasta || '1'; }); }));
    x.correcciones.slice().sort((a, b) => a.dia < b.dia ? -1 : 1).forEach(c => limpiaEj(c).forEach(e => {
      const k = (MADRE[c.dosier] || c.dosier) + ' ' + base(c, e[0])[0];
      if (e[1] === 'o' || e[1] === 'p'){ if (!MADRE[c.dosier]) bien[k] = 1; return; }
      const f = F[k] = F[k] || {en: {}, tipo: tipoDe(c, e), asig: /^fyq/.test(c.dosier) ? 'Física y Química' : 'Matemáticas'};
      f.en[c.dosier] = 1; f.c = c; f.e = e;
    }));
    const G = {}; Object.keys(F).forEach(k => { const f = F[k]; if (bien[k]) return; f.n = Object.keys(f.en).length + (/Ya lo falló/.test(f.e[7] || '') || base(f.c, f.e[0]).some(b => { const d = antes[(MADRE[f.c.dosier] || f.c.dosier) + ' ' + b]; return d && d < f.c.dia; }) ? 1 : 0); const t = f.asig + '|' + f.tipo; (G[t] = G[t] || []).push(f); });
    const T = Object.keys(G).sort((a, b) => G[b].length - G[a].length); if (!T.length) return '';
    const H = hojas(l), fotos = H.reduce((n, e) => n + e.fotos.length, 0), ult = H.map(e => String(e.recibida)).sort().pop(), dos = T.some(t => t[0] === 'F') && T.some(t => t[0] === 'M');
    return '<section class="adX"><h3>En qué falla</h3><div class="adFa">' + T.map(t => '<div><b class="n">' + G[t].length + '</b><div><b>' + esc(t.split('|')[1]) + '</b>' + (dos ? ' <small>' + esc(t.split('|')[0]) + '</small>' : '') + '<div class="adOk">' +
      G[t].map(f => '<button data-ej="' + f.e[0] + '" data-hoja="' + f.c.foto + '" class="f' + f.e[1] + '" title="' + esc(sinSitio(f.e[7])) + '">' + (MADRE[f.c.dosier] ? 'Examen ' : '') + nomEj(f.c, f.e[0]) + (f.n > 1 ? ' ×' + f.n : '') + '</button>').join('') + '</div></div></div>').join('') + '</div>' +
      '<p class="adLibre" style="max-width:none;margin-top:12px">Toca uno para verlo en su foto. «×2»: lo ha fallado dos veces. En total ha mandado ' + plural(fotos, 'foto', 'fotos') + '; lo último, el ' + esc(cuando(ult)) + '.</p></section>';
  }
  const idAbierta = () => ($('#adFo') || {dataset: {}}).dataset.id || '';
  /** El progreso llega con lo que ve la familia. Se pide una vez por alumno y se vuelve a pedir con «Actualizar». */
  async function pideProgreso(l){
    if (!l || !l.a || l.id in prog) return;
    const id = l.id, r = await api({accion: 'datos', como: id, familia: true});
    if (!d) return;
    prog[id] = r.ok ? r.progreso || [] : null;
    const x = $('#adProg'), y = L.find(z => z.id === id); if (sel === id && x && y) x.innerHTML = progreso(y);
  }

  const nuevo = () => (d.version || 0) >= 16;                 // el servidor ya da las fotos y la corrección de cada ejercicio
  const idFoto = u => (String(u || '').match(/\/d\/([\w-]{20,})/) || [])[1] || (/^[\w-]{20,}$/.test(u) ? u : '');
  /** Las hojas de un alumno: primero lo que está por corregir y luego, si ya ha llegado, lo corregido. */
  function hojas(l){ const x = det[l.id]; return l.ent.concat(x ? x.entregas.filter(e => e.corregido).reverse() : []); }
  const corrDe = (l, id) => { const x = det[l.id]; return x && id ? x.correcciones.find(c => c.foto === id) : null; };
  /** Los ejercicios de una foto. Si la academia ha cambiado uno, vale lo suyo: queda en e[1], y lo de la IA, en e[8]. */
  /** Cómo se lee un ejercicio: «6-62» en un dosier; en un examen («examen…» en la columna Dosier) el 5-2 es el 5b. */
  const nomEj = (c, id) => /^examen/.test(c.dosier) ? id.replace(/-(\d+)$/, (m, n) => String.fromCharCode(96 + +n)) : id;
  const limpiaEj = c => c.ejercicios.filter(e => Array.isArray(e) && /^\d{1,2}-\d{1,3}$/.test(e[0]) && /^[opxn]$/.test(e[1])).map(e => { const m = (c.mio || {})[e[0]], f = e.slice(0, 8); f[8] = e[1]; f[9] = m ? m.t || '' : ''; if (m && /^[opxn]$/.test(m.e)){ f[1] = m.e; if (m.e !== e[1]) f[6] = m.e === 'p' ? 'sin pasos' : ''; } return f; });
  /** Los círculos que dibuja la academia van dentro de su nota: «[izquierda,arriba,ancho,alto] texto», en milésimas de la foto ya derecha. */
  const sitios = t => [...String(t || '').matchAll(/\[(\d{1,4}),(\d{1,4}),(\d{1,4}),(\d{1,4})\]/g)].map(m => m.slice(1).map(Number));
  const sinSitio = t => String(t || '').replace(/\[\d{1,4},\d{1,4},\d{1,4},\d{1,4}\]\s*/g, '').trim();
  const junto = (c, t) => c.map(x => '[' + x.join(',') + ']').join('') + (c.length && t ? ' ' : '') + t;
  const RAPIDO = ['Ya lo ha fallado antes', 'Ponerle más como este', 'Verlo en clase'];
  let senala = false, trazo = null;                            // trazo: el círculo recién dibujado, {foto, caja, ej}
  /** El ejercicio que queda debajo del círculo, o «*» si no hay ninguno cerca. */
  function debajo(c, b){
    const x = b[0] + b[2] / 2, y = b[1] + b[3] / 2; let m = '*', d0 = 45;
    limpiaEj(c).forEach(e => { const h = +e[5] || 13, dx = Math.max(e[2] - x, 0, x - e[3] - 40), dy = Math.max(Math.abs(y - e[4]) - h, 0), q = dx / 3 + dy; if (q < d0){ d0 = q; m = e[0]; } });
    return m;
  }
  function cajaSenal(c){
    if (!senala || !c) return '';
    const mia = trazo && trazo.foto === c.foto;
    return '<div class="adSe">' + (!mia ? '<b>Dibuja un círculo sobre la foto.</b> Luego escribes qué pasa ahí.' :
      '<label><b>Sobre</b><select id="adSeEj">' + limpiaEj(c).map(e => '<option value="' + e[0] + '"' + (e[0] === trazo.ej ? ' selected' : '') + '>' + nomEj(c, e[0]) + '</option>').join('') + '<option value="*"' + (trazo.ej === '*' ? ' selected' : '') + '>toda la hoja</option></select></label>' +
      '<input id="adSeT" maxlength="200" aria-label="Qué pasa ahí" placeholder="Qué pasa ahí. Solo para la academia" data-borr="sen|' + c.foto + '" value="' + esc(borr['sen|' + c.foto] || '') + '">' +
      '<div class="adB">' + RAPIDO.map(t => '<button class="sec" data-rap="' + t + '">' + t + '</button>').join('') + '</div><div class="adB" style="margin-top:9px"><button id="adSeOk">Guardar</button><button class="sec" id="adSeNo">Borrar el círculo</button></div>') + '</div>';
  }
  const elipse = (b, H, n) => '<ellipse cx="' + (b[0] + b[2] / 2) + '" cy="' + (b[1] + b[3] / 2) * H / 1000 + '" rx="' + b[2] / 2 + '" ry="' + b[3] / 2 * H / 1000 + '" fill="none" stroke="#1557D6" stroke-width="5"' + (n ? ' stroke-dasharray="12 7"' : '') + '/>';
  /** Dibujar con el ratón, el dedo o el lápiz. Se guarda el óvalo que rodea el trazo. */
  function dibuja(pa, svg, c, H){
    pa.classList.add('dibuja'); let pts = null, lin = null;
    const en = ev => { const q = svg.getBoundingClientRect(), f = v => Math.max(0, Math.min(1000, Math.round(v))); return [f(1000 * (ev.clientX - q.left) / q.width), f(1000 * (ev.clientY - q.top) / q.height)]; };
    pa.onpointerdown = ev => { ev.preventDefault(); pa.setPointerCapture(ev.pointerId); pts = [en(ev)]; lin = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); ['fill:none', 'stroke:#1557D6', 'stroke-width:5', 'stroke-linecap:round', 'stroke-linejoin:round'].forEach(z => lin.style.setProperty(...z.split(':'))); svg.appendChild(lin); };
    pa.onpointermove = ev => { if (!pts) return; pts.push(en(ev)); lin.setAttribute('points', pts.map(z => z[0] + ',' + z[1] * H / 1000).join(' ')); };
    pa.onpointerup = pa.onpointercancel = ev => {
      if (!pts) return; const X = pts.map(z => z[0]), Y = pts.map(z => z[1]), b = [Math.min(...X), Math.min(...Y), Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y)]; pts = null; lin.remove();
      if (ev.type === 'pointercancel' || (b[2] < 12 && b[3] < 8)) return;          // un toque suelto no es un círculo
      trazo = {foto: c.foto, caja: b, ej: debajo(c, b)}; repasa(); const t = $('#adSeT'); if (t) t.focus({preventScroll: true});
    };
  }
  const tex = t => String(t == null ? '' : t).split('$').map((p, i) => { if (i % 2 && window.katex) try { return katex.renderToString(p, {throwOnError: false}); } catch(e){} return esc(p); }).join('');
  /** Los enunciados y las fórmulas se cargan una vez, al abrir el primer alumno que tenga corrección. */
  async function cargaDosier(){
    if (DOS) return; DOS = {};
    try { DOS = await (await fetch('material/dosieres.json')).json(); } catch(e){}
    const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'material/katex/katex.min.css'; document.head.appendChild(c);
    const k = document.createElement('script'); k.src = 'material/katex/katex.min.js'; k.onload = () => { if (d && sel) repasa(); }; document.head.appendChild(k);
    if (d && sel) repasa();
  }
  /** Vuelve a pintar la ficha sin perder el sitio. */
  function repasa(){ const M = $('#adM'), F = $('#adFo'), C = $('#adCd'), cd = C ? C.scrollTop : 0, a = M.scrollTop, b = F ? [F.scrollTop, F.scrollLeft] : null, q = document.activeElement && document.activeElement.dataset.borr, p = q ? document.activeElement.selectionStart : 0;
    ficha(); M.scrollTop = a; if ($('#adCd')) $('#adCd').scrollTop = cd; if (b && $('#adFo')){ $('#adFo').scrollTop = b[0]; $('#adFo').scrollLeft = b[1]; } if (q){ const t = [...P.querySelectorAll('[data-borr]')].find(x => x.dataset.borr === q); if (t){ t.focus(); t.setSelectionRange(p, p); } } }
  async function pideHojas(l){
    if (!l || l.id in det) return;
    const id = l.id, r = (det[id] = null, await api({accion: 'hojas', como: l.a ? id : (l.ent[0] || {}).id || id}));
    if (!d) return;
    if (!r.ok){ delete det[id]; prog[id] = null; if (sel === id){ repasa(); avisa(r.error || 'No se han podido abrir sus hojas.'); } return; }
    det[id] = {entregas: r.entregas, correcciones: r.correcciones}; prog[id] = r.progreso;
    if (r.correcciones.length || r.progreso.some(x => x.mapa)) cargaDosier();
    if (sel === id) repasa();
  }
  async function pideFoto(id){
    if (!id || id in fot) return;
    fot[id] = null; const r = await api({accion: 'foto', foto: id}, 60);
    if (!d) return;
    const k = Object.keys(fot); if (k.length > 30) delete fot[k[0]];     // no se guardan más de treinta
    fot[id] = r.ok && /^data:image\/(jpeg|png|webp);base64,/.test(r.foto) ? r.foto : 'mal';
    const F = $('#adFo'); if (F && F.dataset.id === id) pintaFoto();
  }
  const COL = {o: '#1D8A63', x: '#CF3526', n: '#D98B0C', p: '#D98B0C'}, NOM = {o: 'Bien', p: 'Resultado bien, sin pasos', x: 'Mal', n: 'A medias o no se lee'}, PESO = {o: 3, p: 2, n: 1, x: 1};
  /** Lo que hay que girar una foto para verla derecha. Va al principio de la nota de la hoja («↻90»); las marcas se cuentan con la foto ya derecha. */
  const giroDe = (c, id) => c ? +((String(c.nota || '').match(/^↻(90|180|270)\b/) || [])[1] || 0) : vuelta[id] || 0;
  const notaDe = c => String(c.nota || '').replace(/^↻\d+\s*/, '');
  function endereza(id, g, listo){
    const k = id + '|' + g; if (!g) return listo(fot[id]); if (giradas[k]) return listo(giradas[k]);
    const i = new Image(); i.onload = () => {
      const w = i.naturalWidth, h = i.naturalHeight, z = document.createElement('canvas'), x = z.getContext('2d'); z.width = g === 180 ? w : h; z.height = g === 180 ? h : w;
      x.translate(z.width / 2, z.height / 2); x.rotate(g * Math.PI / 180); x.drawImage(i, -w / 2, -h / 2);
      const q = Object.keys(giradas); if (q.length > 30) delete giradas[q[0]]; listo(giradas[k] = z.toDataURL('image/jpeg', .9));
    }; i.src = fot[id];
  }
  /** La foto con las marcas. Los sitios van en milésimas del ancho y del alto: [ejercicio, estado, izquierda, derecha, centro, medio alto, marca, nota]. */
  function pintaFoto(){
    const F = $('#adFo'); if (!F) return; const id = F.dataset.id, l = L.find(x => x.id === sel), c = corrDe(l, id);
    if (!fot[id]){ F.innerHTML = '<p>Abriendo la foto…</p>'; pideFoto(id); return; }
    if (fot[id] === 'mal'){ F.innerHTML = '<p>No se ha podido abrir la foto. Prueba con «Abrir en Drive».</p>'; return; }
    F.innerHTML = '<div class="adPa" style="width:' + zoom * 100 + '%"><img alt="Foto del ejercicio"></div>';
    const img = F.querySelector('img');
    img.onload = () => {
      if (c && marcas && !F.querySelector('svg')){
        const W = 1000, H = 1000 * img.naturalHeight / img.naturalWidth, n = v => Math.max(0, Math.min(1000, +v || 0));
        img.insertAdjacentHTML('afterend', '<svg viewBox="0 0 ' + W + ' ' + H + '">' + limpiaEj(c).map(e => {
          const a = n(e[2]), b = n(e[3]), y = n(e[4]) * H / 1000, h = (n(e[5]) || 13) * H / 1000, k = COL[e[1]], s = e[0] === ejer, q = Math.min(b + 21, 982), t = String(e[6] || ''), cabe = b + 38 + t.length * 10.8 < 996;
          return '<g data-ej="' + e[0] + '"><rect x="' + (a - 7) + '" y="' + (y - h) + '" width="' + (b - a + 14) + '" height="' + 2 * h + '" rx="6" fill="' + k + '" fill-opacity="' + (e[1] === 'o' ? .1 : .17) + '" stroke="' + (s ? '#FFD23F' : k) + '" stroke-width="' + (s ? 7 : e[1] === 'o' ? 0 : 3) + '"/><circle cx="' + q + '" cy="' + y + '" r="12" fill="' + k + '"/><path d="' +
            (e[1] === 'o' || e[1] === 'p' ? 'M' + (q - 6) + ' ' + y + 'l4 5l9 -10' : e[1] === 'x' ? 'M' + (q - 5) + ' ' + (y - 5) + 'l10 10m0 -10l-10 10' : 'M' + (q - 7) + ' ' + (y + 2) + 'q4 -7 7 -2t7 -2') + '" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' +
            (t ? '<text x="' + (cabe ? b + 38 : 994) + '" y="' + (cabe ? y + 7 : y + h + 19) + '" font-size="20" stroke-width="6" text-anchor="' + (cabe ? 'start' : 'end') + '" fill="' + k + '">' + esc(t) + '</text>' : '') + '</g>';
        }).join('') + '</svg>');
      }
      if (c && !F.querySelector('svg')) img.insertAdjacentHTML('afterend', '<svg viewBox="0 0 1000 ' + 1000 * img.naturalHeight / img.naturalWidth + '"></svg>');
      if (c){
        const v = F.querySelector('svg'), H = 1000 * img.naturalHeight / img.naturalWidth;
        v.insertAdjacentHTML('beforeend', '<g class="adCi">' + Object.values(c.mio || {}).map(m => sitios(m.t).map(b => elipse(b, H)).join('')).join('') + (trazo && trazo.foto === id ? elipse(trazo.caja, H, true) : '') + '</g>');
        if (senala) dibuja(F.querySelector('.adPa'), v, c, H);
      }
      letras(); if (ejer) centra();
    };
    endereza(id, giroDe(c, id), u => { img.src = u; });
  }
  function centra(){ const F = $('#adFo'), g = F && F.querySelector('g[data-ej="' + ejer + '"]'); if (!g) return; const a = g.getBoundingClientRect(), b = F.getBoundingClientRect(); F.scrollTop += a.top - b.top - (b.height - a.height) / 2; F.scrollLeft += a.left - b.left - 30; }
  /** La corrección, ejercicio a ejercicio: primero lo que está mal. */
  function porEjercicios(c){
    const t = limpiaEj(c), de = s => t.filter(e => e[1] === s), ok = de('o'), E = (DOS && DOS[MADRE[c.dosier] || c.dosier] || {}).E || {}, hoja = (c.mio || {})['*'] || {};
    const enun = id => base(c, id).map(b => E[b]).filter(Boolean).join(' $\\;\\text{y}\\;$ ');
    const mio = e => '<div class="adMio"><b>¿Cómo lo ves tú?</b><div class="adB" style="margin-top:7px">' + [['o', 'Bien'], ['p', 'Bien, sin pasos'], ['n', 'A medias'], ['x', 'Mal']].map(x => '<button data-mio="' + x[0] + '" class="' + (e[1] === x[0] ? 'ya' : 'sec') + '" aria-pressed="' + (e[1] === x[0]) + '">' + x[1] + '</button>').join('') + '</div>' +
      '<input id="adNota" maxlength="300" aria-label="Nota sobre el ejercicio" placeholder="Nota para la academia" data-borr="mio|' + c.foto + '|' + e[0] + '" value="' + esc('mio|' + c.foto + '|' + e[0] in borr ? borr['mio|' + c.foto + '|' + e[0]] : sinSitio(e[9])) + '"><div class="adB"><button data-nota>Guardar nota</button>' + RAPIDO.map(t => '<button class="sec" data-rap="' + t + '">' + t + '</button>').join('') + (sitios(e[9]).length ? '<button class="sec" data-sincirculo>Quitar el círculo</button>' : '') + ((c.mio || {})[e[0]] ? '<button class="sec" data-mio="">Volver a lo de la IA</button>' : '') + '</div></div>';
    const uno = e => '<button class="adIt' + (e[0] === ejer ? ' sel' : '') + '" data-ej="' + e[0] + '"><b class="f-' + e[1] + '">' + nomEj(c, e[0]) + '</b>' + NOM[e[1]] + (e[1] !== e[8] ? ' (la IA decía: ' + NOM[e[8]].toLowerCase() + ')' : '') + (enun(e[0]) ? '<span class="en">' + tex(enun(e[0])) + '</span>' : '<br>') + esc(e[7] || '') + (e[6] && (e[1] === 'x' || e[1] === 'n') ? ' <strong>' + esc(e[6]) + '</strong>' : '') + (e[9] ? '<span class="adSuyo">' + (sitios(e[9]).length ? '◯ ' : '') + 'Tu nota: ' + esc(sinSitio(e[9]) || 'señalado, sin texto') + '</span>' : '') + '</button>' + (e[0] === ejer ? mio(e) : '');
    const fichas = (l, cl) => '<div class="adOk">' + l.map(e => '<button data-ej="' + e[0] + '" class="' + cl + (e[0] === ejer ? ' sel' : '') + '"' + (e[7] ? ' title="' + esc(e[7]) + '"' : '') + '>' + nomEj(c, e[0]) + (e[9] ? ' ✎' : e[7] && e[1] === 'o' ? ' *' : '') + '</button>').join('') + '</div>' + l.filter(e => e[0] === ejer).map(uno).join('');
    return '<h4>Corrección de la IA: <span class="c-ok">' + ok.length + ' bien</span>, ' + (de('p').length ? '<span class="c-med">' + de('p').length + ' sin pasos</span>, ' : '') + '<span class="c-med">' + de('n').length + ' a medias</span>, <span class="c-mal">' + de('x').length + ' mal</span></h4><p class="adOjo">Solo la ve la academia. ' + esc(notaDe(c)) + ' Toca un ejercicio para cambiarlo.</p>' +
      de('x').concat(de('n')).map(uno).join('') + (de('p').length ? '<h4>Resultado bien, pero sin pasos</h4>' + fichas(de('p'), 'sinp') : '') + (ok.length ? '<h4>Bien</h4>' + fichas(ok, '') : '') +
      '<h4><label for="adHoja">Tu nota de toda la hoja</label></h4><textarea id="adHoja" style="min-height:70px" maxlength="300" placeholder="Solo para la academia" data-borr="mio|' + c.foto + '|*">' + esc('mio|' + c.foto + '|*' in borr ? borr['mio|' + c.foto + '|*'] : sinSitio(hoja.t)) + '</textarea><button class="sec" data-notahoja style="margin-top:8px">Guardar nota</button>';
  }
  /** Guarda en la hoja lo que dice la academia de un ejercicio, o de toda la foto. */
  async function anota(l, ej, estado, nota){
    const id = idAbierta(), c = corrDe(l, id); if (!c) return;
    const k = 'mio|' + id + '|' + ej, antes = c.mio || {}, escrito = borr[k], n = c.van = (c.van || 0) + 1;
    c.mio = Object.assign({}, antes); if (estado || nota) c.mio[ej] = {e: estado, t: nota}; else delete c.mio[ej];
    delete borr[k]; repasa(); avisa(nota && (d.version || 0) >= 20 ? '✔ Apuntado para el próximo día. Lo que escribes solo lo ve la academia.' : '✔ Apuntado. Solo lo ve la academia.');
    porDetras({accion: 'anotar', foto: id, ejercicio: ej, estado: estado, nota: nota},
      r => { if (c.van === n) c.mio = r.mio; },
      () => { if ((c.mio[ej] || {}).t !== (estado || nota ? nota : undefined)) return; c.mio = Object.assign({}, c.mio); if (antes[ej]) c.mio[ej] = antes[ej]; else delete c.mio[ej]; if (nota && !(k in borr)) borr[k] = escrito || sinSitio(nota); }, 'lo ' + (ej === '*' ? 'de toda la hoja' : 'del ' + nomEj(c, ej)) + ' de ' + l.nombre.split(' ')[0]);
    return true;
  }
  /** Pone o quita el vale en la pantalla sin esperar a la hoja: lo que tiene el vale sale de «Por corregir» y queda en lo corregido, y al revés. */
  function ponVale(l, lista, si, comentario){
    const es = (x, e) => x.fila === e.fila && x.recibida === e.recibida, D = det[l.id] || (det[l.id] = {entregas: [], correcciones: []});
    lista.forEach(e => {
      const t = comentario === undefined ? e.comentario || '' : comentario, x = D.entregas.find(y => es(y, e)) || D.entregas[D.entregas.push(Object.assign({}, e)) - 1];
      x.corregido = si; x.comentario = t; d.entregas = d.entregas.filter(y => !es(y, e));
      if (!si) d.entregas.push(Object.assign({}, e, {id: e.id || l.id, corregido: false}));
    });
    junta(); if (!L.some(x => x.id === sel)) return repinta();
    const s = $('#adLista').scrollTop; pintaFiltros(); pintaLista(); $('#adLista').scrollTop = s;
  }
  /** Visor: la foto a un lado y, al otro, la corrección y el comentario. */
  /** El vale: con él, la familia ve en sus fotos qué está bien, a medias o mal. De una vez, para todo lo que ya tiene sus marcas. */
  const conVale = () => (d.version || 0) >= 19;
  const listas = l => det[l.id] ? l.ent.filter(e => { const f = e.fotos.map(idFoto).filter(Boolean); return f.length && f.every(x => corrDe(l, x)); }) : [];
  function barraVale(l){
    if (!conVale() || !det[l.id]) return '';
    const L = listas(l), ya = det[l.id].entregas.filter(e => e.corregido).length, sin = l.ent.length - L.length;
    return '<div class="adVa">' + (L.length ? '<div><b>' + (L.length === 1 ? '1 entrega espera tu vale' : L.length + ' entregas esperan tu vale') + '</b><p>Su familia verá en cada foto qué está bien, a medias o mal. Ni los resultados ni las explicaciones' + (d.version >= 20 ? '. De tus notas y círculos, solo que tienes algo que contarle el próximo día, sin decir qué' : ', ni tus notas') + '.</p></div><button data-vale>' + (L.length === 1 ? 'Dar el vale' : 'Dar el vale a las ' + L.length) + '</button>' :
      '<div><b>' + (ya ? '✔ Su familia ya ve lo que tiene tu vale' : 'Nada pendiente de tu vale') + '</b></div>') + '</div>' + (sin ? '<p class="adLibre" style="margin:0 0 12px">' + (sin === 1 ? 'Hay 1 entrega' : 'Hay ' + sin + ' entregas') + ' sin marcas todavía.</p>' : '');
  }
  /** En grande: pasar de una foto a otra, también de otra entrega, sin salir. */
  const todasF = H => H.reduce((t, e, i) => t.concat(e.fotos.map(idFoto).filter(Boolean).map((x, k) => [i, k])), []);
  function pasaF(H, ids){
    const t = todasF(H), k = t.findIndex(x => x[0] === ent && x[1] === foto), e = H[ent];
    return '<button id="adGra">✕ Cerrar</button><button class="sec" data-pasa="-1"' + (k > 0 ? '' : ' disabled') + ' aria-label="Foto anterior">‹</button><button class="sec" data-pasa="1"' + (k < t.length - 1 ? '' : ' disabled') + ' aria-label="Foto siguiente">›</button><span class="adQue">' + esc(tituloCorto(e.deber)) + '<small>' + (k + 1) + ' de ' + t.length + ' · ' + esc(cuando(e.recibida)) + (e.corregido && conVale() ? ' · con tu vale' : '') + '</small></span>';
  }
  function pasa(n){ const l = L.find(x => x.id === sel), H = hojas(l), t = todasF(H), k = t.findIndex(x => x[0] === ent && x[1] === foto) + n; if (!t[k]) return; ent = t[k][0]; foto = t[k][1]; ejer = ''; trazo = null; repasa(); $('#adCd').scrollTop = 0; $('#adFo').scrollTop = $('#adFo').scrollLeft = 0; }
  function agranda(si){ grande = si; if (!si) zoom = Math.min(zoom, 3); repasa(); if (!si && $('.adV')) $('.adV').scrollIntoView({block: 'start'}); }
  /** Cambia el aumento sin perder el punto que se está mirando. */
  function aumenta(z){ const F = $('#adFo'); if (!F) return; const a = zoom, x = F.scrollLeft + F.clientWidth / 2, y = F.scrollTop + F.clientHeight / 2; zoom = Math.max(1, Math.min(grande ? 5 : 3, z)); const A = F.querySelector('.adPa'); if (!A || a === zoom) return; A.style.width = zoom * 100 + '%'; letras(); F.scrollLeft = x * zoom / a - F.clientWidth / 2; F.scrollTop = y * zoom / a - F.clientHeight / 2; }
  addEventListener('keydown', ev => {
    if (!grande || !d || !$('.adV.gra') || /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) return;
    if (ev.key === 'Escape') agranda(false); else if (ev.key === 'ArrowRight') pasa(1); else if (ev.key === 'ArrowLeft') pasa(-1); else if (ev.key === '+') aumenta(zoom + .4); else if (ev.key === '-') aumenta(zoom - .4); else return;
    ev.preventDefault();
  });
  P.addEventListener('wheel', ev => { if (ev.ctrlKey && ev.target.closest('#adFo')){ ev.preventDefault(); aumenta(zoom * (ev.deltaY < 0 ? 1.15 : 1 / 1.15)); } }, {passive: false});
  /** Al ampliar, los letreros de las marcas crecen menos que la hoja, para que no tapen lo escrito. */
  function letras(){ const k = Math.pow(zoom, -.65); document.querySelectorAll('#adFo svg text').forEach(t => { t.setAttribute('font-size', 20 * k); t.setAttribute('stroke-width', 6 * k); }); }
  function visor(l){
    const H = hojas(l); if (!H.length) return '';
    ent = Math.min(ent, H.length - 1);
    const e = H[ent], k = claveDe(e), ids = e.fotos.map(idFoto).filter(Boolean); foto = Math.min(foto, Math.max(0, ids.length - 1));
    const id = ids[foto] || '', c = corrDe(l, id), espera = nuevo() && !det[l.id];
    const texto = k in borr ? borr[k] : e.comentario;
    return '<section class="adX"><h3>' + (l.ent.length ? 'Por corregir' : 'Lo que ha mandado') + '</h3>' + barraVale(l) +
      (H.length > 1 ? '<div class="adE">' + H.map((x, i) => '<button data-ent="' + i + '" aria-pressed="' + (i === ent) + '">' + (x.corregido ? '✔ ' : '') + esc(tituloCorto(x.deber)) + '<small>' + esc(cuando(x.recibida)) + (x.corregido ? conVale() ? ', con tu vale' : ', corregido' : '') + '</small></button>').join('') + '</div>' : '') +
      '<p class="adLibre" style="max-width:none;margin:4px 0 14px"><b>Lo que tenía que hacer:</b> ' + esc(e.deber) + ' <br>' + (deFamilia(e.nombre) ? 'Lo mandó su familia' : 'Lo mandó con la clave del alumno') + ' el ' + esc(cuando(e.recibida)) + '.</p>' +
      '<div class="adV' + (grande && id ? ' gra' : '') + '"><div><div class="adB">' + (grande && id ? pasaF(H, ids) : id && nuevo() ? '<button id="adGra">⛶ Ver en grande</button>' : '') + (!grande && ids.length > 1 ? ids.map((x, i) => '<button class="' + (i === foto ? '' : 'sec') + '" data-foto="' + i + '" aria-pressed="' + (i === foto) + '">Foto ' + (i + 1) + '</button>').join('') : '') +
      (nuevo() && id ? (c ? '<button class="' + (marcas ? '' : 'sec') + '" id="adMar" aria-pressed="' + marcas + '">Marcas</button><button class="' + (senala ? '' : 'sec') + '" id="adSena" aria-pressed="' + senala + '">✎ Señalar</button>' : '<button class="sec" id="adGira">Girar</button>') + '<button class="sec" data-zoom="-1" aria-label="Alejar">−</button><button class="sec" data-zoom="1" aria-label="Acercar">+</button>' : '') +
      (id ? '<a class="btn sec" href="https://drive.google.com/file/d/' + id + '/view" target="_blank" rel="noopener">Abrir en Drive</a>' : 'No hay ninguna foto.') + '</div>' + cajaSenal(c) +
      (!id ? '' : nuevo() ? '<div class="adFo" id="adFo" data-id="' + id + '" tabindex="0" aria-label="Foto de la hoja"></div>' : '<iframe title="Foto del ejercicio" src="https://drive.google.com/file/d/' + id + '/preview" allow="fullscreen"></iframe><p class="adOjo">Si no se ve, hay que tener abierta la cuenta de Google de la academia en este navegador.</p>') + '</div>' +
      '<div id="adCd">' + (c ? porEjercicios(c) + (e.revision ? '<details><summary>El resumen de la noche</summary><div class="adCo">' + correccion(e.revision) + '</div></details>' : '') : '<div class="adCo">' + (e.revision ? correccion(e.revision) : '<h4>Corrección de la IA</h4><p>' + (espera ? 'Mirando…' : 'Todavía no está hecha.') + '</p>') + '</div>') +
      (e.corregido ? '<h4>Lo que se le contestó</h4><p>' + esc(e.comentario || 'Sin comentario.') + '</p>' + (conVale() ? '<button class="sec" data-quitavale>Quitar el vale</button><p class="adOjo">Su familia dejará de ver los colores de esta entrega.</p>' : '') :
      '<h4><label for="adCom">Comentario para el alumno y su familia</label></h4><textarea id="adCom" maxlength="600" data-borr="' + esc(k) + '">' + esc(texto) + '</textarea>' +
      (conVale() ? '<p class="adOjo">Con tu vale, su familia ve los colores de esta entrega y este comentario, si lo escribes.</p><button data-corregir>Dar el vale a esta</button>' : '<p class="adOjo">Al marcarlo como corregido, lo ven el alumno y su familia.</p><button data-corregir>Marcar como corregido</button>')) + '</div></div></section>';
  }
  function peticion(p, i){
    const clase = p.pide === 'Reservar clase', k = 'pet|' + p.ref;
    return '<div class="adP"><b>' + esc(p.pide.replace(/^Familia: /, 'La familia ')) + '</b><p>' + esc([p.fecha ? fechaLarga(p.fecha) : '', p.asig, p.detalle].filter(Boolean).join(' · ')) + '</p><p class="adLibre">Recibida el ' + esc(cuando(p.recibida)) + (p.pago ? '. Contestada con «falta pago»' : '') + '.</p>' +
      '<input maxlength="300" aria-label="Respuesta" placeholder="Respuesta, si hace falta" data-borr="' + esc(k) + '" value="' + esc(borr[k] || '') + '">' +
      '<div class="adB"><button data-pet="' + i + '" data-vale="sí">Sí</button>' + (clase && !p.pago ? '<button class="sec" data-pet="' + i + '" data-vale="falta pago">Hay hueco, falta el pago</button>' : '') + '<button class="sec" data-pet="' + i + '" data-vale="no">No</button></div></div>';
  }
  function deberes(l){
    const a = l.a, hoyI = iso(hoy()), igual = (x, y) => recorta(x) === recorta(y) || recorta(tituloCorto(x)) === recorta(tituloCorto(y));
    const filas = porFecha(a.deberes).map(x => {
      const e = l.ent.some(y => igual(y.deber, x.que)) ? ['co', 'Por corregir'] : mandada(a, x) ? ['si', 'Corregido'] : x.para && x.para < hoyI ? ['no', 'Sin mandar'] : x.para === hoyI ? ['', 'Para hoy'] : ['', 'Pendiente'];
      return '<tr><td>' + esc(tituloCorto(x.que)) + '</td><td>' + esc(x.para ? deIso(x.para).toLocaleDateString('es-ES', {day: 'numeric', month: 'short'}).replace('.', '') : '—') + '</td><td><b class="' + e[0] + '">' + e[1] + '</b></td></tr>';
    });
    return '<section class="adX"><details class="adPu"><summary>Tareas puestas (' + filas.length + ')</summary>' + (filas.length ? '<table class="adDe"><thead><tr><th>Tarea</th><th>Para el</th><th>Cómo va</th></tr></thead><tbody>' + filas.join('') + '</tbody></table>' : '<p class="adLibre">No tiene ninguna tarea puesta.</p>') + '</details></section>';
  }
  function ficha(){
    const l = L.find(x => x.id === sel), M = $('#adM');
    if (!l){ M.innerHTML = '<p class="adLibre">Elige un alumno de la lista.</p>'; return; }
    const a = l.a, nom = esc(l.nombre.split(' ')[0]); let h = '<button class="sec" id="adVolver">‹ Alumnos</button><div class="adH"><div><h2 tabindex="-1" id="adNom">' + esc(l.nombre) + '</h2><p>' + esc(a ? (a.curso || 'Sin curso') + (a.activo ? '' : ' · no puede entrar') + ' · ' + (l.pr ? 'Próxima clase: ' + dia(l.pr.fecha) + deA(l.pr) : 'Sin próxima clase') : 'No está en la lista de alumnos del campus') + '</p></div>';
    if (a) h += '<div class="adB"><button class="sec" data-ver>Ver como ' + nom + '</button><button class="sec" data-ver="fam">Ver como su familia</button></div>';
    h += '</div>' + (a ? '<section class="adPr" id="adProg">' + progreso(l) + '</section>' : '') +
      (l.pet.length ? '<section class="adX"><h3>Por contestar</h3>' + l.pet.map(peticion).join('') + '</section>' : '') + fallos(l) + visor(l) + (a ? deberes(l) : '');
    if (a){
      const ex = a.examenes.slice().sort((x, y) => (x.fecha || '9') < (y.fecha || '9') ? -1 : 1)[0], dt = (t, v) => '<div><dt>' + t + '</dt><dd>' + esc(v) + '</dd></div>';
      h += '<section class="adX"><h3>Sus datos</h3>' + (l.falta.length ? '<div class="adF">' + l.falta.map(x => '<span>' + esc(x) + '</span>').join('') + '</div>' : '') + '<dl class="adD">' + dt('Próxima clase', l.pr ? dia(l.pr.fecha) + deA(l.pr) : 'Sin apuntar') +
        dt('Examen', ex ? [ex.asig, ex.fecha ? dia(ex.fecha) : ex.cuando || 'sin día', ex.tema].filter(Boolean).join(' · ') : 'Ninguno apuntado') + dt('Entró el alumno', entro(a.alumno)) + dt('Entró la familia', entro(a.familia)) + '</dl></section>';
    }
    M.innerHTML = h; if (nuevo()){ pideHojas(l); pintaFoto(); } else pideProgreso(l);
  }
  function pinta(){
    junta();
    if (!L.some(l => l.id === sel)){ sel = L.length ? L[0].id : ''; ent = foto = 0; }
    P.innerHTML = '<aside class="adS"><div class="adT"><h1>Panel de la academia</h1><p>' + plural(d.alumnos.length, 'alumno', 'alumnos') + ' en el campus</p><input id="adBusca" type="search" placeholder="Buscar por nombre o curso" aria-label="Buscar por nombre o curso" value="' + esc(busca) + '"><div class="adFi" id="adFi"></div></div>' +
      '<div class="adLi" id="adLista"></div><div class="adPie"><button id="adOtra">Actualizar</button><button id="adSale">Salir</button></div></aside><main class="adM" id="adM"></main>';
    pintaFiltros(); pintaLista(); ficha();
  }
  /** Cambia los datos sin mover la lista ni perder lo que se estaba escribiendo. */
  function repinta(){ const s = $('#adLista').scrollTop; pinta(); $('#adLista').scrollTop = s; }
  /** Guarda por detrás, de una en una y en orden, mientras se sigue trabajando: la pantalla ya ha cambiado. Si algo falla, se deshace, se dice y se vuelve a leer lo que hay en la hoja. */
  let cola = Promise.resolve(), quedan = 0;
  function porDetras(params, bien, deshaz, que){
    quedan++; $('#adGu').hidden = false;
    cola = cola.then(async () => {
      const r = await api(params); quedan--; $('#adGu').hidden = !quedan;
      if (!d) return;
      if (r.ok) return bien && bien(r);
      deshaz(); repasa(); avisa('No se ha guardado ' + que + '. ' + (r.error || 'Prueba otra vez.'), 12000);
      if (!quedan && r.red){ const v = await api({accion: 'datos'}); if (v.ok && d && !quedan){ d = v; Object.keys(det).forEach(k => delete det[k]); repinta(); } }
    }).catch(() => {});
  }
  addEventListener('beforeunload', ev => { if (quedan){ ev.preventDefault(); ev.returnValue = ''; } });
  async function trae(params, texto){
    cargando(texto); await cola; const r = await api(params); cargando('');
    if (!r.ok){ avisa(r.error || 'No ha funcionado. Prueba otra vez.'); return null; }
    return r;
  }
  function avisa(t, ms){ const x = $('#toast'); x.textContent = t; x.style.display = 'block'; clearTimeout(avisa.t); avisa.t = setTimeout(() => x.style.display = 'none', ms || 4000); }
  async function mira(id, fam){
    const a = d.alumnos.find(x => x.id === id), r = await trae({accion: 'datos', como: id, familia: fam}, 'Abriendo lo que ve…'); if (!r) return;
    alto = [$('#adLista').scrollTop, $('#adM').scrollTop]; mirando = {id: id, familia: fam, nombre: a.nombre};
    try { sessionStorage.removeItem('campusZona'); } catch(e){}
    abreCampus(r);
  }
  let alto = [0, 0];
  P.addEventListener('input', ev => {
    if (ev.target.id === 'adBusca'){ busca = ev.target.value; return pintaLista(); }
    if (ev.target.dataset.borr) borr[ev.target.dataset.borr] = ev.target.value;
  });
  P.addEventListener('click', async ev => {
    const g = ev.target.closest('[data-ej]');
    if (g){                                                   // un ejercicio: en la foto, en la lista o en el dosier
      const l = L.find(x => x.id === sel), h = g.dataset.hoja; ejer = g.dataset.ej;
      if (h){ const H = hojas(l), i = H.findIndex(e => e.fotos.some(u => idFoto(u) === h)); if (i >= 0){ ent = i; foto = H[i].fotos.map(idFoto).filter(Boolean).indexOf(h); } }
      repasa(); if (h) $('.adV').scrollIntoView({block: 'start'});
      const it = P.querySelector('.adV .adIt.sel'); if (it && !h && window.innerWidth > 1180){ const r = it.getBoundingClientRect(); if (r.top < 0 || r.bottom > window.innerHeight) it.scrollIntoView({block: 'center'}); }
      return;
    }
    const b = ev.target.closest('button'); if (!b) return;
    const l = L.find(x => x.id === sel);
    if (b.id === 'adSale'){ if (quedan){ cargando('Guardando…'); await cola; cargando(''); } guardaClave(''); clave = ''; d = null; L = []; sel = busca = ''; filtro = 'todos'; [borr, prog, det, fot, vuelta, giradas].forEach(o => Object.keys(o).forEach(k => delete o[k])); P.innerHTML = ''; P.classList.remove('ficha'); return ver('pEntrar'); }
    if (b.id === 'adOtra'){ const r = await trae({accion: 'datos'}, 'Actualizando…'); if (r){ d = r; [prog, det].forEach(o => Object.keys(o).forEach(k => delete o[k])); repinta(); } return; }
    if (b.id === 'adVolver') return P.classList.remove('ficha');
    if (b.dataset.filtro){ filtro = b.dataset.filtro; pintaFiltros(); return pintaLista(); }
    if (b.dataset.al){ sel = b.dataset.al; ent = foto = 0; ejer = ''; zoom = 1; grande = false; P.classList.add('ficha'); document.querySelectorAll('#adLista [data-al]').forEach(x => x.setAttribute('aria-current', x.dataset.al === sel)); ficha(); $('#adM').scrollTop = 0; if (window.innerWidth <= 760) window.scrollTo(0, 0); return; }
    if (!l) return;
    if (b.dataset.ent){ ent = +b.dataset.ent; foto = 0; ejer = ''; const x = b.parentNode.scrollLeft; ficha(); $('.adE').scrollLeft = x; return; }
    if (b.dataset.foto){ foto = +b.dataset.foto; ejer = ''; trazo = null; return repasa(); }
    if ('mio' in b.dataset){ const c = corrDe(l, idAbierta()), m = c && (c.mio || {})[ejer] || {}; return anota(l, ejer, b.dataset.mio, b.dataset.mio ? junto(sitios(m.t), ($('#adNota') || {}).value || '') : ''); }
    if ('nota' in b.dataset){ const c = corrDe(l, idAbierta()), m = c && (c.mio || {})[ejer] || {}; return anota(l, ejer, m.e || '', junto(sitios(m.t), $('#adNota').value.trim())); }
    if ('sincirculo' in b.dataset){ const c = corrDe(l, idAbierta()), m = c && (c.mio || {})[ejer] || {}; return anota(l, ejer, m.e || '', sinSitio(m.t)); }
    if (b.dataset.rap){ const x = $(b.closest('.adSe') ? '#adSeT' : '#adNota'); if (x.value.indexOf(b.dataset.rap) < 0) x.value = (x.value.trim() ? x.value.trim().replace(/\.?$/, '. ') : '') + b.dataset.rap; borr[x.dataset.borr] = x.value; return x.focus({preventScroll: true}); }
    if (b.id === 'adSena'){ senala = !senala; trazo = null; return repasa(); }
    if (b.id === 'adSeNo'){ trazo = null; return repasa(); }
    if (b.id === 'adSeOk'){
      const c = corrDe(l, idAbierta()), ej = $('#adSeEj').value, m = (c.mio || {})[ej] || {}, a = sinSitio(m.t), n = $('#adSeT').value.trim(), t = junto(sitios(m.t).concat([trazo.caja]), a && n ? a + ' / ' + n : a || n);
      if (t.length > 300) return avisa('En ese ejercicio ya no cabe más. Acorta la nota o apúntalo en toda la hoja.');
      if (await anota(l, ej, m.e || '', t)){ trazo = null; delete borr['sen|' + c.foto]; if (ej !== '*') ejer = ej; repasa(); }
      return;
    }
    if ('notahoja' in b.dataset){ const c = corrDe(l, idAbierta()), m = c && (c.mio || {})['*'] || {}; return anota(l, '*', '', junto(sitios(m.t), $('#adHoja').value.trim())); }
    if (b.id === 'adGira'){ const i = idAbierta(); vuelta[i] = ((vuelta[i] || 0) + 90) % 360; return pintaFoto(); }
    if (b.id === 'adMar'){ marcas = !marcas; return repasa(); }
    if (b.dataset.zoom) return aumenta(zoom + .4 * b.dataset.zoom);
    if (b.id === 'adGra') return agranda(!grande);
    if (b.dataset.pasa) return pasa(+b.dataset.pasa);
    if ('ver' in b.dataset) return mira(l.id, b.dataset.ver === 'fam');
    if ('vale' in b.dataset || 'quitavale' in b.dataset){
      const quita = 'quitavale' in b.dataset, V = quita ? [hojas(l)[ent]] : listas(l); if (!V.length || !V[0]) return;
      const esta = claveDe(V[0]); ponVale(l, V, !quita); foto = 0; ejer = '';
      ent = quita ? Math.max(0, hojas(L.find(x => x.id === l.id) || l).findIndex(x => claveDe(x) === esta)) : 0; repasa();
      avisa(quita ? '✔ Vale quitado.' : V.length === 1 ? '✔ Vale dado.' : '✔ Vale dado a las ' + V.length + '.');
      return porDetras({accion: 'vale', id: l.id, lista: V.map(e => ({fila: e.fila, recibida: e.recibida})), quitar: quita}, null, () => { ponVale(l, V, quita); }, 'el vale de ' + l.nombre.split(' ')[0]);
    }
    if ('corregir' in b.dataset){
      const e = hojas(l)[ent]; if (!e || e.corregido) return;
      const t = $('#adCom').value.trim(), k = claveDe(e), antes = e.comentario || ''; delete borr[k]; ponVale(l, [e], true, t); foto = 0; ejer = ''; repasa(); avisa(conVale() ? '✔ Vale dado.' : '✔ Corregido.');
      return porDetras({accion: 'corregir', fila: e.fila, recibida: e.recibida, id: e.id, comentario: t}, null, () => { ponVale(l, [e], false, antes); if (t) borr[k] = t; }, 'el vale de ' + l.nombre.split(' ')[0]);
    }
    if (b.dataset.vale){
      const p = l.pet[+b.dataset.pet], r = await trae({accion: 'contestar', ref: p.ref, vale: b.dataset.vale, respuesta: b.closest('.adP').querySelector('input').value.trim()}, 'Guardando…');
      if (r){ delete borr['pet|' + p.ref]; d = r; repinta(); avisa('✔ Contestado: ' + b.dataset.vale); }
    }
  });
  window.ADMIN = {
    abre(r){ mirando = null; datos = null; real = false; d = r; pinta(); ver('pAdmin'); },
    /** De mirar a un alumno, otra vez al panel, por donde iba. */
    vuelve(){ mirando = null; datos = null; real = false; document.body.classList.remove('mirando', 'fam'); $('#mira').hidden = true; ver('pAdmin'); $('#adLista').scrollTop = alto[0]; $('#adM').scrollTop = alto[1]; }
  };
})();
