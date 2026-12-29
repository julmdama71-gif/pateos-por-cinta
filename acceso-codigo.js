/* Entrada con código ligado al nombre, sin servidor. El teléfono del maestro firma «cinta + nombre»
   con una llave que nunca sale de él; la app solo trae la llave pública para comprobar la firma.
   Mientras LLAVE_PUBLICA esté vacía, la app entra como siempre (certificado). */
const LLAVE_PUBLICA = 'BOTavHUuunLQMLBBqhiFHKbzFT8_L5GRzVo9-K06HutQ40UhrVMVpNzmTYUKZBc5zVjV2_aepK5j6QTOgcaBVKE';

const CODIGOS = (() => {
  const CINTAS_C = [['blanca','Blanca'],['amarilla','Amarilla'],['naranja','Naranja'],['naranja-av','Naranja Av.'],['verde','Verde'],
    ['verde-av','Verde Av.'],['azul','Azul'],['azul-av','Azul Av.'],['roja','Roja'],['roja-av','Roja Av.'],['maestro','Maestro (cinta negra)']];
  const CURVA = {name: 'ECDSA', namedCurve: 'P-256'}, FIRMA = {name: 'ECDSA', hash: 'SHA-256'};
  const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const bytes = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  /* Sin acentos, mayúsculas ni espacios de más: «José  Pérez» y «jose perez» son la misma persona. */
  const mensaje = (cinta, nombre) => new TextEncoder().encode(['pateos1', cinta,
    nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/\s+/g, ' ')].join('|'));

  async function firmar(privada, cinta, nombre){
    const llave = await crypto.subtle.importKey('jwk', privada, CURVA, false, ['sign']);
    return `${cinta}.${b64(await crypto.subtle.sign(FIRMA, llave, mensaje(cinta, nombre)))}`;
  }
  /* Devuelve {cinta, rol} o falla con el motivo. «actual» es la cinta que ya tiene quien sube. */
  async function canjear(codigo, nombre, actual, publica = LLAVE_PUBLICA){
    const [, cinta, firma] = String(codigo).replace(/\s+/g, '').match(/([a-z-]+)\.([\w-]{86})/) || [];
    const orden = CINTAS_C.findIndex(c => c[0] === cinta);
    let vale = false;
    if (orden >= 0){
      const llave = await crypto.subtle.importKey('raw', bytes(publica), CURVA, false, ['verify']);
      vale = await crypto.subtle.verify(FIRMA, llave, bytes(firma), mensaje(cinta, nombre));
    }
    if (!vale) throw new Error('Ese código no es para ese nombre. Pégalo completo y escribe tu nombre como lo puso tu maestro.');
    if (cinta === 'maestro') return {rol: 'maestro', cinta: 'roja-av'};
    if (actual && orden <= CINTAS_C.findIndex(c => c[0] === actual)) throw new Error('Ese código no es de una cinta superior a la tuya.');
    return {rol: 'alumno', cinta};
  }
  async function crearLlave(){
    const par = await crypto.subtle.generateKey(CURVA, true, ['sign', 'verify']);
    return {privada: await crypto.subtle.exportKey('jwk', par.privateKey), publica: b64(await crypto.subtle.exportKey('raw', par.publicKey))};
  }
  return {activo: LLAVE_PUBLICA !== '', CINTAS_C, firmar, canjear, crearLlave};
})();

/* Pantalla de entrada y menú de maestro. */
(() => {
  const $id = id => document.getElementById(id);
  if (CODIGOS.activo){
    document.body.classList.add('con-codigo');
    $id('f-codigo').required = true;
    $id('form-acceso').querySelector('.entrar').textContent = 'Entrar';
    $id('f-nombre').placeholder = 'Como lo escribió tu maestro';
  }

  const GUARDADA = 'pateos.llave.v1';
  const panel = $id('maestro'), aviso = t => $id('m-aviso').textContent = t;
  const llave = () => { try { return JSON.parse(localStorage.getItem(GUARDADA)); } catch { return null; } };
  $id('m-cinta').innerHTML = CODIGOS.CINTAS_C.map(([v, n]) => `<option value="${v}">${n}</option>`).join('');

  /* El botón de códigos solo se ve en el teléfono que tiene la llave de esta app. Si no la tiene
     (para crearla o reponerla), se entra tocando 5 veces seguidas el logo de arriba. */
  const botones = () => { const mio = !!LLAVE_PUBLICA && llave()?.publica === LLAVE_PUBLICA;
    document.querySelectorAll('.abrir-maestro').forEach(b => b.hidden = !mio); };
  botones();

  function pintar(){
    const l = llave();
    $id('m-sin-llave').hidden = !!l;
    $id('m-con-llave').hidden = !l;
    $id('m-publica').textContent = l && l.publica !== LLAVE_PUBLICA ? l.publica : '';
    $id('m-activar').hidden = !$id('m-publica').textContent;
    $id('m-codigo').textContent = '';
    $id('m-copiar').hidden = true;
  }
  async function copiar(texto){
    try { await navigator.clipboard.writeText(texto); aviso('Copiado. Pégalo en el chat.'); }
    catch { aviso('No se pudo copiar solo: mantén el dedo sobre el texto y cópialo.'); }
  }
  $id('m-llave').addEventListener('click', async () => {
    if (llave()) return;
    try {
      localStorage.setItem(GUARDADA, JSON.stringify(await CODIGOS.crearLlave()));
      pintar(); botones(); aviso('Llave creada en este teléfono.');
    } catch { aviso('Este teléfono no pudo crear la llave.'); }
  });
  $id('m-crear').addEventListener('click', async () => {
    const para = $id('m-para').value.trim();
    if (para.split(/\s+/).length < 2) return aviso('Escribe nombre y al menos un apellido.');
    $id('m-codigo').textContent = await CODIGOS.firmar(llave().privada, $id('m-cinta').value, para);
    $id('m-copiar').hidden = false;
    aviso(`Código para «${para}». Mándaselo junto con el nombre escrito así.`);
  });
  $id('m-copiar').addEventListener('click', () => copiar($id('m-codigo').textContent));
  $id('m-copiar-publica').addEventListener('click', () => copiar($id('m-publica').textContent));
  $id('m-volver').addEventListener('click', () => panel.close());
  const abrir = () => { $id('miperfil').close(); aviso(''); pintar(); panel.showModal(); };
  document.querySelectorAll('.abrir-maestro').forEach(b => b.addEventListener('click', abrir));
  let toques = [];
  document.querySelector('.marca img').addEventListener('click', () => {
    toques = [...toques.filter(t => Date.now() - t < 3000), Date.now()];
    if (toques.length >= 5){ toques = []; abrir(); }
  });
})();
