/* Reglas para leer un certificado de grado a partir del texto reconocido en la foto.
   Comprueban que el certificado PARECE correcto; no demuestran que sea auténtico. */
const CERTIFICADO = (() => {
  const plano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();

  /* Distancia de edición: tolera letras mal leídas. */
  function distancia(a, b) {
    let fila = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      let previo = fila[0]; fila[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const actual = fila[j];
        fila[j] = Math.min(fila[j] + 1, fila[j - 1] + 1, previo + (a[i - 1] === b[j - 1] ? 0 : 1));
        previo = actual;
      }
    }
    return fila[b.length];
  }
  const parecida = (palabra, leidas) =>
    leidas.some(l => distancia(palabra, l) <= (palabra.length >= 7 ? 2 : palabra.length >= 4 ? 1 : 0));

  /* Kup -> identificador de cinta de la app, con el color que debe decir el certificado. */
  const KUP = {10:['blanca','BLANCA'], 9:['amarilla','AMARILLA'], 8:['naranja','NARANJA'], 7:['naranja-av','NARANJA'],
    6:['verde','VERDE'], 5:['verde-av','VERDE'], 4:['azul','AZUL'], 3:['azul-av','AZUL'], 2:['roja','ROJA'], 1:['roja-av','ROJA']};

  /* Textos fijos impresos en todos los certificados de las muestras. */
  const FIJOS = ['CERTIFICADO', 'ASOCIACION', 'MEXICANA', 'HAPKIDO', 'GLOBAL', 'ASSOCIATION'];

  /* El nombre va en cursiva y se lee con errores: basta un apellido parecido y el nombre aproximado.
     textoNombre es SOLO el renglón del nombre: las firmas traen apellidos que están en todos los certificados. */
  function coincide(nombreEscrito, textoNombre) {
    const [primero, ...apellidos] = plano(nombreEscrito).split(' ').filter(p => p.length > 1);
    const leidas = plano(textoNombre).split(' ');
    const cerca = (p, max) => leidas.some(l => distancia(p, l) <= max);
    return apellidos.some(a => cerca(a, a.length >= 7 ? 2 : a.length >= 4 ? 1 : 0)) && cerca(primero, Math.floor(primero.length / 2));
  }

  /* Segunda vía cuando el nombre en cursiva no se lee: la fecha de nacimiento (aaaa-mm-dd) impresa,
     en números (15/03/2010, 15-03-10) o con el mes escrito (15 de marzo de 2010). */
  const MESES = ['ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO', 'JULIO', 'AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'];
  function coincideFecha(nacimiento, texto) {
    const partes = /^(\d{4})-(\d\d)-(\d\d)$/.exec(nacimiento || '');
    if (!partes) return false;
    const [, anio, mes, dia] = partes.map(Number), nombreMes = MESES[mes - 1];
    /* Dentro de un número el lector confunde O con 0 e I o L con 1. */
    const t = plano(texto).split(' ').map(p => /\d/.test(p) ? p.replace(/[OQ]/g, '0').replace(/[IL]/g, '1') : p).join(' ');
    if (new RegExp(`\\b0?${dia} 0?${mes} (${anio}|${String(anio).slice(2)})\\b`).test(t)) return true;
    /* JUNIO y JULIO se distinguen por una letra: en esos no se tolera error. */
    const margen = nombreMes.length > 5 ? 1 : 0;
    return [...t.matchAll(new RegExp(`\\b0?${dia} (?:DE )?([A-Z]{4,}) (?:DE |DEL )?(?:ANO )?${anio}\\b`, 'g'))]
      .some(m => distancia(m[1], nombreMes) <= margen);
  }

  const reconocido = texto => { const p = plano(texto).split(' '); return FIJOS.filter(f => parecida(f, p)).length >= 4; };

  function revisar(texto, nombreEscrito, textoNombre, nacimiento) {
    const t = plano(texto);
    const no = motivo => ({ok: false, motivo});

    if (!reconocido(texto))
      return no('No se reconoce como certificado de la Asociación Mexicana de Hapkido. Toma la foto de frente y con buena luz.');

    const nombre = plano(nombreEscrito).split(' ').filter(p => p.length > 1);
    if (nombre.length < 2) return no('Escribe tu nombre y al menos un apellido, como aparece en el certificado.');
    if (!coincide(nombreEscrito, textoNombre) && !coincideFecha(nacimiento, texto))
      return no('No coinciden el nombre ni la fecha de nacimiento con el certificado. Revisa cómo los escribiste.');

    const dan = t.match(/CINTA NEGRA\D{0,6}([1-9]) ?DAN\b/);
    if (dan) return {ok: true, rol: 'maestro', cinta: 'roja-av', grado: `${dan[1]} Dan`};

    const kup = t.match(/CINTA ?([A-Z]{4,})(?![A-Z])\D{0,6}(10|[1-9]) ?[KMR]UP\b/);
    if (!kup) return no('No se pudo leer el grado (kup o dan). Acerca más la cámara.');
    const [cinta, color] = KUP[kup[2]];
    if (distancia(kup[1], color) > 1) return no('El color de la cinta no coincide con el kup.');
    return {ok: true, rol: 'alumno', cinta, grado: `${kup[2]} Kup`};
  }
  let motor;
  const cargar = () => motor || (motor = new Promise((si, no) => {
    const s = document.createElement('script');
    s.src = 'ocr/tesseract.min.js'; s.onload = si;
    s.onerror = () => { motor = null; s.remove(); no(new Error('No se pudo cargar el lector. Conéctate a internet la primera vez.')); };
    document.head.appendChild(s);
  }));

  /* La foto girada "giro" grados, a un ancho cómodo para leer. */
  function lienzo(img, giro) {
    const k = Math.min(1, 2000 / Math.max(img.width, img.height));
    const w = Math.round(img.width * k), h = Math.round(img.height * k), c = document.createElement('canvas');
    c.width = giro % 180 ? h : w; c.height = giro % 180 ? w : h;
    const x = c.getContext('2d');
    x.translate(c.width / 2, c.height / 2); x.rotate(giro * Math.PI / 180);
    x.drawImage(img, -w / 2, -h / 2, w, h);
    return c;
  }

  /* Recorte en blanco y negro de una zona de la foto, a otra escala. */
  function recorte(c, x, y, ancho, alto, escala) {
    const r = document.createElement('canvas'); r.width = ancho * escala; r.height = alto * escala;
    const ctx = r.getContext('2d'); ctx.filter = 'grayscale(1) contrast(2)';
    ctx.drawImage(c, x, y, ancho, alto, 0, 0, r.width, r.height);
    return r;
  }
  const palabrasDe = data => (data.blocks || []).flatMap(b => b.paragraphs.flatMap(p => p.lines.flatMap(l => l.words)));

  /* El lector entiende texto aunque la foto esté girada: se exige que cada cosa esté en su sitio
     ("El presente certifica" en horizontal, a la derecha, y "Global Hapkido" debajo). */
  function derecha(data) {
    const palabras = palabrasDe(data);
    /* Sin exigir un lugar fijo en la foto: cada quien encuadra distinto. */
    return palabras.filter(p => /presente|certifica(?!do)/i.test(p.text)).some(({bbox: {x0, x1, y0, y1}}) =>
      x1 - x0 > (y1 - y0) * 2 &&
      palabras.some(p => /requerimiento|mexicana|coordinac|global|association/i.test(p.text) && p.bbox.y0 > y1));
  }

  /* El nombre está justo encima de "El presente certifica". Se lee a varios tamaños. */
  async function leerNombre(lector, c, data, nombre) {
    const ancla = palabrasDe(data).find(p => /presente/i.test(p.text)) || palabrasDe(data).find(p => /certifica(?!do)/i.test(p.text));
    if (!ancla) return '';
    const x = ancla.bbox.x0 - c.width * .035, base = ancla.bbox.y0 - c.height * .008;
    let leido = '';
    for (const [escala, modo, sube, alto] of [[.4,'6',0,.072], [.55,'6',0,.072], [.7,'6',0,.072], [.5,'6',.012,.055], [.65,'13',.012,.055], [.45,'13',.012,.055]]) {
      await lector.setParameters({tessedit_pageseg_mode: modo});
      const h = c.height * alto;
      leido += ' ' + (await lector.recognize(recorte(c, x, base - c.height * sube - h, c.width * .36, h, escala))).data.text;
      if (coincide(nombre, leido)) break;
    }
    return leido;
  }

  /* Si el grado salió mal, se relee ampliado solo ese renglón. Solo vale si color y kup coinciden. */
  async function releerGrado(lector, c, data, nombre, textoNombre, nacimiento) {
    const kup = palabrasDe(data).find(p => /[KMR]UP\b/i.test(p.text));
    if (!kup) return null;
    const {x0, x1, y0, y1} = kup.bbox, a = y1 - y0;
    const fijo = data.text.replace(/CINTA/gi, '');
    /* Renglón completo "CINTA COLOR - N KUP" y, si no basta, a otros tamaños. */
    for (const [ancho, escala, modo] of [[.24,2,'7'], [.24,1,'7'], [.24,3,'7'], [.2,1.5,'13'], [.2,.7,'13'], [.28,2.5,'6']]) {
      await lector.setParameters({tessedit_pageseg_mode: modo});
      const w = c.width * ancho;
      const {data: d} = await lector.recognize(recorte(c, x1 - w + 8, y0 - a * .35, w, a * 1.7, escala));
      const r = revisar(fijo + ' ' + d.text, nombre, textoNombre, nacimiento);
      if (r.ok) return r;
    }
    return null;
  }

  /* Lee la foto dentro del teléfono. No la guarda ni la envía. */
  async function leer(archivo, nombre, avisar = () => {}, nacimiento) {
    await cargar();
    const base = new URL('ocr/', location.href).href;
    const img = await createImageBitmap(archivo).catch(() => { throw new Error('Ese archivo no es una foto que se pueda abrir.'); });
    /* Sin internet la primera vez, el lector puede quedarse esperando: se pone un límite. */
    let reloj;
    const lector = await Promise.race([
      Tesseract.createWorker('spa', 1, {workerPath: base + 'worker.min.js', corePath: base + 'core',
        langPath: base.slice(0, -1), cacheMethod: 'none', workerBlobURL: false, errorHandler: () => {}}),
      new Promise((si, no) => reloj = setTimeout(() => no(new Error('No se pudo preparar el lector. Revisa tu internet e inténtalo de nuevo.')), 90000))
    ]).finally(() => clearTimeout(reloj));
    try {
      for (const [i, giro] of [0, 270, 180, 90].entries()) {
        avisar(`Leyendo el certificado… (${i + 1} de 4)`);
        const c = lienzo(img, giro);
        await lector.setParameters({tessedit_pageseg_mode: '3'});
        const {data} = await lector.recognize(c, {}, {blocks: true});
        if (!reconocido(data.text) || !derecha(data)) { c.width = c.height = 0; continue; }
        avisar('Comprobando nombre y grado…');
        const textoNombre = await leerNombre(lector, c, data, nombre);
        /* Si no salió el nombre ni la fecha, se relee toda la hoja con más contraste para buscar la fecha. */
        if (!coincide(nombre, textoNombre) && !coincideFecha(nacimiento, data.text)) {
          await lector.setParameters({tessedit_pageseg_mode: '3'});
          data.text += ' \n ' + (await lector.recognize(recorte(c, 0, 0, c.width, c.height, 1))).data.text;
        }
        let resultado = revisar(data.text, nombre, textoNombre, nacimiento);
        if (!resultado.ok && /grado|kup/.test(resultado.motivo))
          resultado = await releerGrado(lector, c, data, nombre, textoNombre, nacimiento) || resultado;
        c.width = c.height = 0;
        return resultado;
      }
      return {ok: false, motivo: 'No se reconoce como certificado de la Asociación Mexicana de Hapkido. Toma la foto de frente, completa y con buena luz.'};
    } finally { img.close(); await lector.terminate(); }
  }
  return {revisar, leer};
})();
if (typeof module !== 'undefined') module.exports = CERTIFICADO;
