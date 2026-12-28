/* Entrenamientos: clase dictada.
   Encuesta (salud, condición y material) → plan de tres días (A potencia, B músculo, C resistencia) en bloques
   de 4 semanas (tres suben, una descarga) → clase de 30, 60 o 90 minutos que termina en «Mi programa»
   (5, 10 o 15). El instructor explica, dice series y cantidad, cuenta y marca con campana de box.

   Criterios de diseño (propuesta, pendiente de validar por el maestro):
   - Cada día tiene un objetivo y cada bloque una zona del cuerpo. No hay ejercicios de relleno.
   - Pocos ejercicios: el tiempo se llena con series, no con más nombres. Se repiten las 4 semanas del bloque.
   - Calentamiento tipo RAMP. Nada de estiramiento sostenido antes de entrenar: se ofrece al terminar.
   - La progresión sube repeticiones, saltos y variantes; la semana fuerte pide menos descanso. El número de series lo limita el tiempo.
   - Saltos contados, al principio y en fresco. Isométricos para tendones con etapas de 4 semanas. */
(() => {

/* ---------- Ejercicios ----------
   t = segundos de trabajo · r = repeticiones · ritmo = segundos por repetición
   lados = derecha e izquierda · salto = fuera para menores de 12, desde los 60 y en modo suave
   otros = otros nombres con los que se conoce */
const T = (n, t, como, extra) => ({n, t, como, ...extra});
const R = (n, r, ritmo, como, extra) => ({n, r, ritmo, como, ...extra});
const L = {lados:true}, S = {salto:true};

const SALUDO = [T('Saludo y respiración', 30, 'De pie, saluda. Toma aire por la nariz hasta el vientre y sácalo lento por la boca.')];

const ELEVAR = [
  T('Trote en tu lugar', 40, 'Trota suave, cayendo en la punta del pie.', {otros:'trote estacionario'}),
  T('Pasos de lado a lado', 40, 'Da pasos a los lados, flexiona un poco las rodillas y mueve los brazos.', {otros:'desplazamiento lateral'}),
  T('Saltos de tijera', 30, 'Salta abriendo piernas y brazos, y salta otra vez para cerrarlos.', {otros:'águilas o jumping jacks', salto:true}),
  T('Talones al glúteo', 30, 'Trota llevando los talones hacia atrás.', {otros:'patada a la pompa'}),
  T('Rodillas arriba', 30, 'Trota subiendo las rodillas a la altura de la cadera.', {otros:'skipping'}),
  T('Boxeo de sombra suave', 40, 'Lanza golpes al aire sin fuerza y muévete en tu guardia.', {otros:'hacer sombra'})
];

const MOVILIDAD = [
  T('Cuello', 20, 'Mira a un lado y al otro, arriba y abajo, despacio.'),
  T('Hombros y brazos', 20, 'Círculos con los brazos, adelante y atrás.', {otros:'molinos'}),
  T('Codos y muñecas', 20, 'Dobla y estira los codos y gira las muñecas.'),
  T('Cintura y espalda', 20, 'Gira el tronco a un lado y al otro, sin mover los pies.', {otros:'torsiones'}),
  T('Cadera', 20, 'Manos en la cintura, haz círculos amplios.', {otros:'hula hula'}),
  T('Rodillas', 20, 'Pies juntos, manos en las rodillas, círculos suaves.'),
  T('Tobillos', 20, 'Apoya la punta del pie y gira el tobillo; después cambia.'),
  T('Cadera abierta y cerrada', 25, 'Sube la rodilla, ábrela hacia fuera y bájala. Alterna las piernas.', {otros:'abrir y cerrar la puerta'})
];

const DINAMICO = [
  T('Balanceo de pierna al frente', 30, 'Sube la pierna estirada y bájala, cada vez un poco más, sin tirón.', {otros:'péndulo al frente', lados:true}),
  T('Balanceo de pierna al lado', 30, 'Sube la pierna hacia un lado con el tronco quieto.', {otros:'péndulo lateral', lados:true}),
  T('Paso largo con giro', 40, 'Da un paso largo, baja y gira el tronco hacia la pierna de adelante. Alterna.', {otros:'desplante con rotación'}),
  T('Oruga', 40, 'Toca el suelo, camina con las manos hasta quedar en plancha y regresa.', {otros:'gusanito'}),
  T('Sentadilla lateral', 40, 'Piernas abiertas, carga la cadera a un lado y luego al otro.', {otros:'sentadilla cosaca'}),
  T('Toque de pie cruzado', 40, 'Sube una pierna al frente y tócala con la mano contraria. Alterna.', {otros:'marcha de soldado'})
];

const ACTIVAR = [
  T('Puente de glúteo', 30, 'Acostado boca arriba, sube la cadera y aprieta arriba.', {otros:'elevación de cadera'}),
  T('Sentadillas lentas', 30, 'Baja como para sentarte, talones en el suelo, y sube.', {otros:'squats'}),
  T('Plancha corta', 20, 'Apoya antebrazos y puntas de los pies, cuerpo recto.', {otros:'tabla'}),
  T('Equilibrio en un pie', 20, 'Rodilla arriba y mirada en un punto fijo.', {lados:true})
];

const POTENCIAR = [
  T('Carrera que acelera', 20, 'Empieza trotando y termina lo más rápido que puedas.', {otros:'sprint en tu lugar'}),
  T('Piernas de menos a más', 30, 'Elevaciones suaves, luego medianas y al final casi a tu máxima velocidad.', {lados:true}),
  T('Golpes en ráfaga', 15, 'Golpes rectos muy rápidos desde la guardia.', {otros:'metralleta'}),
  T('Brincos cortos', 20, 'Rebota en las puntas de los pies, rápido y suave.', {otros:'saltar la cuerda sin cuerda', salto:true})
];

const REACCION = [
  T('Reacción a los colores', 30, 'Rojo: patada. Azul: golpe. Verde: paso atrás y cúbrete.', {reac:'color', descansa:30}),
  T('Reacción a los sonidos', 30, 'Un pitido agudo: patada rápida. Un pitido grave: dos golpes. Doble pitido: rodilla arriba con fuerza.', {reac:'tono', descansa:30}),
  T('Reacción derecha o izquierda', 30, 'Cuando oigas el lado, patea o golpea con ese lado.', {reac:'voz', descansa:30}),
  T('Reacción de arranque', 30, 'Espera en guardia. Al ver ¡Ya!, lanza tu patada más rápida.', {reac:'salida', descansa:30})
];

/* ---------- Material ---------- */
const MATERIAL = {
  tapete:'Tapete o tatami', liga:'Ligas', pesas:'Pesas o mancuernas', barra:'Barra de dominadas', mochila:'Mochila con peso',
  silla:'Silla firme', cajon:'Cajón o banco firme', cuerda:'Cuerda para saltar', paleta:'Paleta o costal para patear'
};

/* ---------- Fuerza y músculo ----------
   Cada patrón va de la variante más fácil (d:0) a la más difícil (d:2). usa = material que necesita. */
const V = (d, n, como, extra) => ({d, n, como, ...extra});
const FUERZA = {
  sentadilla: [
    V(0,'Sentadillas','Baja como para sentarte, espalda recta y talones en el suelo.',{r:12, ritmo:3, otros:'squats'}),
    V(0,'Sentadillas con liga','Liga arriba de las rodillas y ábrelas al bajar.',{r:14, ritmo:3, usa:'liga'}),
    V(0,'Sentarte y levantarte de la silla','Toca la silla sin dejarte caer y levántate.',{r:12, ritmo:3, usa:'silla', soloBasico:true}),
    V(1,'Sentadillas con pausa','Baja, aguanta dos tiempos abajo y sube.',{r:12, ritmo:4}),
    V(0,'Sentadilla abrazando la mochila','Abraza la mochila contra el pecho y baja.',{r:12, ritmo:3, usa:'mochila'}),
    V(0,'Sentadilla con pesa al pecho','Sostén la pesa junto al pecho, codos abajo.',{r:10, ritmo:4, usa:'pesas', otros:'sentadilla copa o goblet'}),
    V(2,'Sentadillas lentas de tres tiempos','Tres tiempos para bajar y uno para subir.',{r:12, ritmo:5}),
    V(2,'Sentadilla con dos pesas','Pesas a la altura de los hombros, tronco firme.',{r:10, ritmo:4, usa:'pesas'})
  ],
  unaPierna: [
    V(0,'Desplantes hacia atrás','Paso atrás y baja la rodilla casi al suelo.',{r:8, ritmo:3, lados:true, otros:'zancadas'}),
    V(1,'Desplantes laterales','Paso al lado, carga la cadera y regresa.',{r:8, ritmo:3, lados:true}),
    V(0,'Subidas al cajón','Empieza con uno bajo. Sube apoyando todo el pie y baja lento.',{r:10, ritmo:3, lados:true, usa:'cajon', otros:'step ups'}),
    V(1,'Sentadilla búlgara','Empeine de atrás sobre la silla y baja recto.',{r:8, ritmo:4, lados:true, usa:'silla'}),
    V(2,'Desplantes con pausa larga','Baja, aguanta tres tiempos y sube sin impulso.',{r:8, ritmo:5, lados:true}),
    V(2,'Sentadilla búlgara con pesas','Igual que la búlgara, con una pesa en cada mano.',{r:8, ritmo:4, lados:true, usa:'pesas', pide:'silla'})
  ],
  bisagra: [
    V(0,'Buenos días','Manos en la nuca, inclina el tronco con la espalda recta.',{r:12, ritmo:3, otros:'bisagra de cadera'}),
    V(0,'Peso muerto con liga','Pisa la liga y sube empujando la cadera al frente.',{r:14, ritmo:3, usa:'liga'}),
    V(0,'Peso muerto con mochila','Mochila en las manos, espalda recta, baja hasta la espinilla.',{r:12, ritmo:3, usa:'mochila'}),
    V(1,'Puente de glúteo a una pierna','Sube la cadera con una sola pierna.',{r:10, ritmo:3, lados:true}),
    V(0,'Peso muerto rumano con pesas','Rodillas poco flexionadas, pesas pegadas a las piernas.',{r:10, ritmo:4, usa:'pesas'}),
    V(2,'Peso muerto a una pierna','Una pierna atrás y el tronco al frente, sin girar la cadera.',{r:8, ritmo:4, lados:true}),
    V(2,'Peso muerto a una pierna con pesa','Pesa en la mano contraria a la pierna de apoyo.',{r:8, ritmo:4, lados:true, usa:'pesas'})
  ],
  femoral: [
    V(0,'Puente caminando con los talones','Cadera arriba, aleja los talones paso a paso y regresa.',{r:6, ritmo:5}),
    V(1,'Curl de pierna deslizando los talones','Talones sobre una toalla, estira y recoge con la cadera arriba.',{r:8, ritmo:4, otros:'curl femoral'}),
    V(1,'Curl de pierna con liga','Liga en el tobillo, dobla la rodilla contra la resistencia.',{r:12, ritmo:3, lados:true, usa:'liga'}),
    V(2,'Curl nórdico con compañero','Tu compañero sujeta tus tobillos; baja lento y ayúdate con las manos.',{r:5, ritmo:6, pide:'companero', otros:'nórdicos'})
  ],
  aductor: [
    V(0,'Apretar toalla entre las rodillas','Boca arriba, aprieta fuerte la toalla enrollada.',{t:30, otros:'aductores'}),
    V(1,'Plancha de aductor con la rodilla','De lado, rodilla de arriba sobre la silla, sube la cadera.',{t:15, lados:true, usa:'silla', otros:'Copenhague corto'}),
    V(2,'Plancha de aductor completa','De lado, pie de arriba sobre la silla y cuerpo recto.',{t:20, lados:true, usa:'silla', otros:'plancha Copenhague'})
  ],
  pantorrilla: [
    V(0,'Talones arriba','Sube en las puntas y baja lento.',{r:20, ritmo:2, otros:'pantorrillas'}),
    V(1,'Talones arriba a una pierna','Con apoyo, sube en una punta y baja en tres tiempos.',{r:12, ritmo:3, lados:true}),
    V(2,'Talones a una pierna con pesa','Pesa en la mano del mismo lado; rango completo.',{r:10, ritmo:3, lados:true, usa:'pesas'})
  ],
  empuje: [
    V(0,'Lagartijas en la pared','Manos en la pared, cuerpo recto, baja el pecho.',{r:15, ritmo:2.5}),
    V(0,'Lagartijas de rodillas','Rodillas apoyadas, baja el pecho y sube.',{r:10, ritmo:3}),
    V(1,'Lagartijas','Manos bajo los hombros, baja el pecho y sube.',{r:10, ritmo:3, otros:'flexiones o push ups'}),
    V(0,'Press de pecho en el suelo','Boca arriba, empuja las pesas hacia el techo.',{r:12, ritmo:3, usa:'pesas'}),
    V(2,'Lagartijas con manos juntas','Manos cerca y codos pegados.',{r:10, ritmo:3, otros:'lagartijas de diamante'}),
    V(2,'Lagartijas con pies en la silla','Pies arriba, cuerpo recto, baja el pecho.',{r:10, ritmo:3, usa:'silla', otros:'declinadas'})
  ],
  empujeArriba: [
    V(0,'Toques de hombro de rodillas','En cuatro apoyos, toca un hombro y luego el otro.',{r:16, ritmo:1.5}),
    V(0,'Press de hombro con liga','Pisa la liga y empuja sobre la cabeza.',{r:12, ritmo:3, usa:'liga'}),
    V(0,'Press de hombro con mochila','Sube la mochila sobre la cabeza sin arquear la espalda.',{r:12, ritmo:3, usa:'mochila'}),
    V(0,'Press de hombro con pesas','Pesas a los hombros y empuja hacia arriba.',{r:10, ritmo:3, usa:'pesas'}),
    V(1,'Lagartija en V','Cadera arriba, baja la cabeza entre las manos.',{r:8, ritmo:3, otros:'pike push up'}),
    V(2,'Lagartija en V con pies en la silla','Pies arriba y cadera sobre los hombros.',{r:6, ritmo:4, usa:'silla'})
  ],
  biceps: [
    V(0,'Curl aguantando con toalla','Pisa la toalla, jala hacia arriba muy fuerte y aguanta.',{t:20, otros:'bíceps isométrico'}),
    V(0,'Curl de brazo con liga','Pisa la liga y dobla los codos pegados al cuerpo.',{r:15, ritmo:3, usa:'liga', otros:'bíceps'}),
    V(0,'Curl de brazo con pesas','Codos quietos, sube las pesas y baja lento.',{r:12, ritmo:3, usa:'pesas', otros:'bíceps'}),
    V(0,'Curl de brazo con mochila','Toma la mochila con las dos manos y dobla los codos.',{r:12, ritmo:3, usa:'mochila', otros:'bíceps'}),
    V(1,'Dominadas supinas bajando lento','Palmas hacia ti, salta arriba y baja en cinco tiempos.',{r:4, ritmo:6, usa:'barra'})
  ],
  triceps: [
    V(0,'Extensión de codos en la pared','Manos a la altura de la frente, dobla los codos y empuja.',{r:12, ritmo:3, otros:'tríceps'}),
    V(0,'Extensión de codos con liga','Liga por detrás de la espalda, estira los brazos sobre la cabeza.',{r:15, ritmo:3, usa:'liga', otros:'tríceps'}),
    V(0,'Extensión de codos con pesa','Pesa sobre la cabeza con dos manos, dobla y estira.',{r:12, ritmo:3, usa:'pesas', otros:'tríceps'}),
    V(1,'Fondos en la silla','Silla contra la pared, manos en el asiento, baja doblando los codos.',{r:10, ritmo:3, usa:'silla', otros:'tríceps'}),
    V(2,'Extensión de codos en el suelo','Desde los antebrazos, empuja hasta estirar los brazos.',{r:8, ritmo:4, otros:'tríceps'})
  ],
  remo: [
    V(0,'Remo aguantando con toalla','Sentado, toalla en los pies, jala muy fuerte y aguanta.',{t:25, otros:'remo isométrico'}),
    V(0,'Remo con liga','Liga en los pies, lleva los codos atrás.',{r:15, ritmo:3, usa:'liga'}),
    V(0,'Remo con mochila','Tronco inclinado, sube la mochila al abdomen.',{r:12, ritmo:3, usa:'mochila'}),
    V(0,'Remo con una pesa','Apoya una mano y lleva la pesa a la cadera.',{r:10, ritmo:3, lados:true, usa:'pesas'})
  ],
  jalon: [
    V(0,'Ángeles boca abajo','Boca abajo, lleva los brazos de la cabeza a la cadera sin tocar el suelo.',{r:10, ritmo:3}),
    V(0,'Separar la liga','Brazos al frente, abre la liga hasta el pecho.',{r:15, ritmo:3, usa:'liga', otros:'pull apart'}),
    V(0,'Colgarte de la barra','Cuélgate con los hombros activos.',{t:20, usa:'barra'}),
    V(1,'Dominadas bajando lento','Salta arriba y baja en cinco tiempos.',{r:4, ritmo:6, usa:'barra', otros:'negativas'}),
    V(2,'Dominadas','Sube hasta pasar la barbilla y baja completo.',{r:6, ritmo:4, usa:'barra'})
  ],
  abdomen: [
    V(0,'Bicho muerto','Boca arriba, estira brazo y pierna contrarios sin despegar la espalda.',{t:30, otros:'dead bug'}),
    V(0,'Plancha','Antebrazos y puntas de los pies, cuerpo recto.',{t:30, otros:'tabla'}),
    V(1,'Elevación de piernas','Boca arriba, sube las piernas y baja lento.',{r:10, ritmo:3}),
    V(2,'Rodillas al pecho colgado','Colgado de la barra, sube las rodillas sin balancearte.',{r:8, ritmo:3, usa:'barra'}),
    V(2,'Plancha con brazo al frente','En plancha, estira un brazo y luego el otro.',{t:30})
  ],
  costado: [
    V(0,'Plancha de lado de rodillas','Antebrazo y rodillas, sube la cadera.',{t:20, lados:true}),
    V(1,'Plancha de lado','Antebrazo y pies, cadera arriba.',{t:25, lados:true, otros:'tabla lateral'}),
    V(1,'Empujar la liga sin girar','Liga fija a un lado, estira los brazos al frente sin girar.',{r:10, ritmo:4, lados:true, usa:'liga', otros:'press Pallof'}),
    V(2,'Plancha de lado con pierna arriba','Plancha de lado y levanta la pierna de arriba.',{t:20, lados:true})
  ],
  flexor: [
    V(0,'Rodilla arriba sostenida','Sube la rodilla lo más alto que puedas y aguanta.',{t:20, lados:true}),
    V(1,'Marcha con liga en los pies','Liga en los empeines, sube una rodilla y luego la otra.',{r:10, ritmo:2.5, lados:true, usa:'liga'}),
    V(1,'Pierna estirada sostenida al frente','Con apoyo, sube la pierna estirada y aguanta arriba.',{t:12, lados:true}),
    V(2,'Elevaciones de pierna sin apoyo','Sube la pierna estirada y baja lento, sin sostenerte.',{r:8, ritmo:4, lados:true})
  ]
};
const MUSCULO = {sentadilla:'muslo', unaPierna:'muslo', bisagra:'glúteo y femoral', femoral:'femoral', aductor:'aductor', pantorrilla:'pantorrilla',
  empuje:'pecho', empujeArriba:'hombro', biceps:'bíceps', triceps:'tríceps', remo:'espalda', jalon:'espalda', abdomen:'abdomen', costado:'abdomen', flexor:'cadera'};
/* ---------- Saltos (pliometría) ---------- r = contactos por serie */
const SALTOS = [
  V(0,'Rebotes de tobillo','Brincos cortos con las rodillas casi rectas.',{r:15, ritmo:1, otros:'pogos'}),
  V(0,'Saltar la cuerda','Saltos bajos y rápidos con la cuerda.',{r:30, ritmo:.7, usa:'cuerda'}),
  V(0,'Salto chico y caída firme','Salta poco, cae en silencio y congélate un tiempo.',{r:6, ritmo:3}),
  V(1,'Sentadilla con salto','Baja, salta y cae suave sin juntar las rodillas.',{r:8, ritmo:3, otros:'squat jump'}),
  V(1,'Salto largo y caída firme','Salta al frente y aterriza estable.',{r:5, ritmo:4}),
  V(1,'Saltos de lado a lado','Brinca de un pie al otro hacia los lados.',{r:10, ritmo:1.5, otros:'patinador'}),
  V(1,'Salto al cajón','Salta al cajón, cae suave y baja caminando.',{r:6, ritmo:4, usa:'cajon'}),
  V(2,'Saltos con rodillas al pecho','Salta alto llevando las rodillas arriba.',{r:6, ritmo:3}),
  V(2,'Desplantes con salto','Salta cambiando de pierna y cae en desplante.',{r:8, ritmo:2}),
  V(2,'Brincos a una pierna','Saltos cortos en una pierna, caída estable.',{r:6, ritmo:2, lados:true}),
  V(2,'Caer del cajón y rebotar','Déjate caer del cajón y salta apenas toques.',{r:5, ritmo:5, usa:'cajon', otros:'drop jump'})
];
/* Para quien no debe saltar. */
const SIN_IMPACTO = [
  T('Pies rápidos sin saltar', 10, 'Pasos muy cortos y veloces en tu lugar.', {descansa:40}),
  T('Subir en puntas con fuerza', 15, 'Sube rápido en las puntas y baja despacio.', {descansa:40}),
  T('Rodilla rápida al frente', 10, 'Sube la rodilla con fuerza de cadera y regresa.', {lados:true, descansa:30}),
  T('Golpes rápidos desde la guardia', 10, 'Golpes rectos a máxima velocidad.', {descansa:40})
];

/* ---------- Velocidad, precisión y resistencia ---------- */
const VELOCIDAD = [
  T('Elevaciones rápidas de pierna al frente', 10, 'Sube la pierna explosiva y bájala controlando.', {lados:true, descansa:40}),
  T('Toques rápidos a la paleta', 10, 'Toca la paleta con el pie lo más rápido que puedas.', {lados:true, usa:'paleta', descansa:40}),
  T('Rodilla arriba y estira rápido', 10, 'Sube la rodilla, estira la pierna como látigo y recoge.', {lados:true, descansa:40}),
  T('Paso y rodilla explosiva', 12, 'Avanza un paso y sube la rodilla de atrás con fuerza.', {lados:true, descansa:40}),
  T('Rodilla contra la liga', 10, 'Liga en los tobillos, sube la rodilla explosiva.', {lados:true, usa:'liga', descansa:40}),
  T('Sombra de golpes rápidos', 15, 'Puños rectos y hombros sueltos, muy rápido.', {otros:'boxeo de sombra', descansa:40})
];
const PRECISION = [
  R('Tocar la marca con el pie', 8, 3, 'Elige una marca y llega justo ahí sin pasarte.', {lados:true, descansa:25}),
  R('Elevación lateral con pausa', 6, 5, 'Sube la pierna al lado, sostén dos tiempos y baja.', {lados:true, descansa:25}),
  R('Elevación de pierna a dos alturas', 6, 4, 'Una baja y otra media sin apoyar el pie.', {lados:true, descansa:25}),
  T('Alcances a un pie', 25, 'En un pie, lleva el otro al frente, al lado y atrás sin apoyarlo.', {otros:'estrella de equilibrio', lados:true, descansa:15}),
  T('Equilibrio con rodilla arriba', 20, 'Mira un punto fijo y aprieta abdomen y glúteo.', {lados:true, descansa:15})
];
const RESISTENCIA = [
  T('Elevaciones de pierna sin parar', 30, 'Alterna las piernas al frente, con ritmo y soltando el aire.', {descansa:30}),
  T('Rondas al costal', 45, 'Pega al costal sin parar.', {usa:'paleta', descansa:30}),
  T('Sombra sin parar', 45, 'Golpea al aire y muévete sin detenerte.', {otros:'hacer sombra', descansa:30}),
  T('Cuerda a buen ritmo', 45, 'Salta la cuerda sin parar.', {usa:'cuerda', salto:true, descansa:30}),
  T('Escaladores', 30, 'En lagartija, lleva las rodillas al pecho una y otra.', {otros:'montañistas', descansa:30}),
  T('Rodillas al pecho corriendo', 30, 'Trota subiendo las rodillas.', {otros:'skipping', descansa:30, salto:true}),
  T('Burpees', 30, 'Manos al suelo, estira las piernas, regresa y salta.', {salto:true, descansa:40})
];

/* ---------- Isométricos para tendones ---------- tres etapas de 4 semanas, cada vez más carga */
const APRIETA = 'Aprieta fuerte, sin aguantar la respiración. ';
const TENDONES = [
  [ /* rodilla */
    [T('Sentadilla en la pared', 30, APRIETA + 'Muslos como sentado en una silla.', {otros:'la silla'})],
    [T('Sentadilla española con liga', 40, APRIETA + 'Liga detrás de las rodillas y fija al frente.', {usa:'liga'}),
     T('Sentadilla en la pared larga', 40, APRIETA + 'Baja un poco más que antes.')],
    [T('Sentadilla en la pared con peso', 45, APRIETA + 'Igual, con la mochila o una pesa en las piernas.', {usa:'mochila'}),
     T('Sentadilla en la pared a una pierna', 25, APRIETA + 'Un pie ligeramente al aire.', {lados:true})]
  ],
  [ /* talón de Aquiles */
    [T('Sostener de puntas', 30, APRIETA + 'Arriba en las puntas, con apoyo.')],
    [T('Sostener en una punta', 30, APRIETA + 'Una sola pierna, talón arriba.', {lados:true})],
    [T('Sostener en una punta con peso', 40, APRIETA + 'Con la mochila o una pesa.', {lados:true, usa:'mochila'}),
     T('Sostener en una punta largo', 45, APRIETA + 'Talón a media altura.', {lados:true})]
  ],
  [ /* cadera */
    [T('Empujar la pared con el pie de lado', 15, APRIETA + 'De lado, levanta poco la pierna y empuja la pared.', {lados:true})],
    [T('Pierna al lado contra la pared', 20, APRIETA + 'Un poco más alta que antes.', {lados:true})],
    [T('Pierna al lado sostenida sin apoyo', 12, APRIETA + 'Sostén la pierna extendida al lado.', {lados:true})]
  ]
];
const CALMA = [
  T('Estiramiento de la parte de atrás de la pierna', 30, 'Talón adelante, baja desde la cadera con la espalda larga. Sin rebotes.', {otros:'femorales o isquios', lados:true}),
  T('Estiramiento de muslo', 30, 'De pie, lleva el talón al glúteo con las rodillas juntas.', {otros:'cuádriceps', lados:true}),
  T('Mariposa', 30, 'Sentado, junta las plantas de los pies y deja caer las rodillas.'),
  T('Estiramiento de pompa', 30, 'Acostado, cruza un tobillo sobre la otra rodilla y abraza la pierna.', {otros:'glúteo', lados:true}),
  T('Pantorrilla en la pared', 30, 'Manos en la pared, talón de atrás pegado al suelo.', {otros:'gemelos', lados:true}),
  T('Pecho y hombros', 30, 'Entrelaza las manos atrás y abre el pecho.'),
  T('Respiración de cierre', 45, 'Cierra los ojos y saca el aire más lento de lo que entra.', {otros:'relajación'})
];

/* Zonas que se pueden cuidar: se quitan los ejercicios que las cargan. */
const ZONAS = {
  rodillas: ['Cuidar rodillas', /salt|brinc|rebot|burpee|sentadilla|desplante|búlgara|subidas al cajón|rodillas al pecho|carrera|escalador|zancada|rodilla explosiva|nórdico|drop/i],
  munecas: ['Cuidar muñecas', /fondos|codos en el suelo|lagartija|oruga|escalador|burpee|toques de hombro|plancha con brazo/i],
  espalda: ['Cuidar espalda', /burpee|buenos días|peso muerto|oruga|ángeles|elevación de piernas|colgado|remo con mochila/i]
};

/* ---------- Duraciones y días ---------- segundos por bloque; con «Mi programa» suman 30, 60 y 90 minutos exactos */
const PROGRAMA = {30:300, 60:600, 90:900};
/* Cuántas técnicas lleva «Mi programa» y en cuántas vueltas. */
const TECNICAS = {30:[3,1], 60:[5,2], 90:[6,2]};

/* Calentamiento: siempre el mismo para cada día y pensado para lo que viene. Se toman en orden
   los primeros que se puedan hacer; los últimos de cada lista son reemplazos. */
const CALENTAMIENTO = [
  ['Elevar la temperatura', {30:120, 60:200, 90:270}, {30:2, 60:2, 90:2}],
  ['Lubricar articulaciones', {30:180, 60:270, 90:350}, {30:3, 60:4, 90:4}],
  ['Activar los músculos', {30:150, 60:250, 90:280}, {30:2, 60:3, 90:3}]
];
/* Cada bloque: nombre, para qué sirve, segundos según la duración y qué lleva. */
const B = (nombre, para, t, tipo, que) => ({nombre, para, t:{30:t[0], 60:t[1], 90:t[2]}, tipo, que});
const n = (a, b, c) => ({30:a, 60:b, 90:c});
const DIAS = {
  A: {nombre:'Piernas explosivas', icono:'⚡', objetivo:'Patear y moverte más rápido y con más fuerza de salida.',
    calienta: [['Saludo y respiración','Trote en tu lugar','Rodillas arriba'],
      ['Tobillos','Rodillas','Cadera','Hombros y brazos'],
      ['Balanceo de pierna al frente','Sentadillas lentas','Brincos cortos','Puente de glúteo']],
    bloques: [
      B('Potencia de piernas', 'Saltos contados y en fresco, para despegar más fuerte.', [270,480,720], 'saltos', n(2,2,3)),
      B('Velocidad de patada', 'Subir y recoger la pierna lo más rápido posible.', [210,420,600], 'velocidad', n(1,2,3)),
      B('Reacción', 'Responder al instante a un sonido o a un color.', [120,300,480], 'reaccion', n(1,2,2)),
      B('Torso', 'El tronco firme que sostiene tus golpes y patadas.', [450,1080,1800], 'fuerza',
        {30:[['empuje','remo']], 60:[['empuje','remo'],['abdomen','flexor']], 90:[['empuje','remo'],['empujeArriba','jalon'],['abdomen','flexor']]})
    ]},
  B: {nombre:'Fuerza completa', icono:'💪', objetivo:'Ganar músculo y fuerza, zona por zona, y cuidar los tendones.',
    calienta: [['Saludo y respiración','Pasos de lado a lado','Trote en tu lugar'],
      ['Cadera','Rodillas','Hombros y brazos','Codos y muñecas'],
      ['Sentadillas lentas','Puente de glúteo','Oruga','Plancha corta']],
    bloques: [
      B('Tendones', 'Aguantar sin moverte, para proteger rodillas, talones y cadera.', [210,360,540], 'tendones', n(1,1,1)),
      B('Piernas y glúteo', 'La base de todas tus posturas y patadas.', [420,960,1380], 'fuerza',
        {30:[['sentadilla','bisagra']], 60:[['sentadilla','bisagra'],['unaPierna','femoral']], 90:[['sentadilla','bisagra'],['unaPierna','femoral']]}),
      B('Pecho y espalda', 'Empujar y jalar en la misma medida.', [420,480,1140], 'fuerza',
        {30:[['empuje','remo']], 60:[['empuje','remo']], 90:[['empuje','remo'],['empujeArriba','jalon']]}),
      B('Brazos', 'Bíceps y tríceps, para agarres y golpes.', [0,480,540], 'fuerza', {60:[['biceps','triceps']], 90:[['biceps','triceps']]})
    ]},
  C: {nombre:'Aguante y equilibrio', icono:'🎯', objetivo:'Sostener la patada con equilibrio y no quedarte sin aire.',
    calienta: [['Saludo y respiración','Pasos de lado a lado','Boxeo de sombra suave'],
      ['Tobillos','Rodillas','Cadera','Cintura y espalda'],
      ['Balanceo de pierna al lado','Equilibrio en un pie','Plancha corta','Puente de glúteo']],
    bloques: [
      B('Equilibrio y precisión', 'Controlar la pierna de apoyo y llegar justo donde quieres.', [180,420,600], 'precision', n(1,2,2)),
      B('Aguante', 'Trabajar seguido sin perder la forma.', [240,540,900], 'resistencia', n(1,2,3)),
      B('Piernas y abdomen', 'Piernas para aguantar la clase y un centro firme para no caerte al patear.', [420,1020,1700], 'fuerza',
        {30:[['sentadilla','abdomen']], 60:[['sentadilla','unaPierna'],['abdomen','costado']], 90:[['sentadilla','unaPierna'],['femoral','aductor'],['abdomen','costado']]}),
      B('Tendones', 'Aguantar sin moverte, para proteger rodillas, talones y cadera.', [210,300,400], 'tendones', n(1,1,1))
    ]}
};
const PARA = Object.fromEntries([
  ['Elevar la temperatura', 'Entrar en calor antes de exigirle al cuerpo.'],
  ['Lubricar articulaciones', 'Preparar las articulaciones que hoy van a trabajar.'],
  ['Activar los músculos', 'Despertar los músculos del entrenamiento de hoy.'],
  ['Mi programa', 'Las técnicas de tu cinta, ya con el cuerpo listo.'],
  ...Object.values(DIAS).flatMap(d => d.bloques.map(b => [b.nombre, b.para]))
]);
const SEMANAS = ['Base','Sube repeticiones','Semana fuerte','Descarga'];

const NIVELES = ['basico','intermedio','avanzado'];
const NOMBRE_NIVEL = {basico:'Básico', intermedio:'Intermedio', avanzado:'Avanzado'};

/* ---------- Datos guardados en el teléfono ---------- */
const AJUSTES = 'pateos.entreno.v1';
const op = {nivel:'', dur:'30', voz:true, sonido:true, coreano:false, companero:false, mando:false, rodillas:false, munecas:false, espalda:false, ...leer(AJUSTES, {})};
op.dia = '';  /* vacío = el que toca */
const guardarOp = () => escribir(AJUSTES, op);
const quien = () => norm(perfil?.nombre || '');
const HISTORIAL = () => `pateos.clases.v1:${quien()}`;
const CONDICION = () => `pateos.condicion.v1:${quien()}`;
const condicion = () => leer(CONDICION(), null);
const edad = () => perfil?.edad ?? 18;
const cuidado = () => edad() < 12 || edad() >= 60 || !!condicion()?.suave;
const nivelTope = () => condicion()?.suave ? 0 : edad() < 12 ? 1 : 2;
const duraciones = () => edad() < 6 ? ['30'] : edad() < 12 ? ['30','60'] : ['30','60','90'];

/* Lo que se ve y se oye durante la clase: qué hay que hacer en cada fase. */
const HAZ = {
  'Elevar la temperatura':'Muévete suave y sube el ritmo poco a poco, hasta entrar en calor.',
  'Lubricar articulaciones':'Círculos lentos y amplios en cada articulación, sin forzar.',
  'Activar los músculos':'Movimientos controlados para despertar lo que vas a usar hoy.',
  'Potencia de piernas':'Pocas repeticiones, con toda la fuerza y caída suave. Usa bien el descanso.',
  'Velocidad de patada':'Sube la pierna lo más rápido posible y recógela con control.',
  'Reacción':'Espera en guardia y responde en cuanto oigas o veas la señal.',
  'Torso':'Pecho, espalda y abdomen: baja lento y mantén el cuerpo firme.',
  'Tendones':'Quédate quieto en la posición, aprieta fuerte y respira.',
  'Piernas y glúteo':'Baja despacio, sube con fuerza y cuida la postura.',
  'Pecho y espalda':'Empuja y jala con el recorrido completo, sin prisa.',
  'Brazos':'Codos quietos y pegados; sube y baja con control.',
  'Equilibrio y precisión':'Mira un punto fijo y ve despacio: lo que importa es llegar bien.',
  'Aguante':'Mantén el ritmo sin parar y suelta el aire en cada movimiento.',
  'Piernas y abdomen':'Baja despacio, aprieta el abdomen y no pierdas la forma.',
  'Mi programa':'Las técnicas de tu cinta: primero la forma y después el ritmo.',
  'Estiramiento final':'Estira sin rebotes y respira lento en cada posición.'
};
const etapaDe = f => CALENTAMIENTO.some(c => c[0] === f) ? 'Calentamiento' : f === 'Mi programa' || f === 'Estiramiento final' ? '' : 'Entrenamiento';
const entrada = f => `Ahora, ${etapaDe(f) ? `${etapaDe(f)}: ` : ''}${f}. ${HAZ[f]} `;

/* ---------- Armado de la clase ---------- */
const NO_APTAS = /aire|salto|360|180|tornado|tijera|mortal/i;
function nombrePatada(es){
  if (/patada|rodillazo/i.test(es)) return es;
  return 'Patada ' + es.charAt(0).toLowerCase() + es.slice(1);
}
/* Para el acondicionamiento: patadas de las cintas de quien entrena, sin saltos ni giros. */
const cintaPrograma = () => perfil?.rol === 'maestro' ? actual : limite();

/* «Mi programa»: las técnicas de la cinta actual, rotando en cada clase. */
function temario(giro){
  const i = cintaPrograma(), c = CINTAS[i], suave = cuidado();
  const sirve = n => !suave || !NO_APTAS.test(n);
  const lento = 'Primero lento para cuidar la forma y después con ritmo.';
  const grupos = [
    c.patadas.filter(p => sirve(p[0])).map(([es, ko]) => T(nombrePatada(es), 40, `En coreano, ${ko}. ${lento} Hazla con las dos piernas.`)),
    c.combos.filter(x => x.pasos && x.pasos.every(sirve)).map((x, k) => T(x.titulo || `Combinación de patadas ${k + 1}`, 50, `${x.pasos.join('. Luego, ')}.`)),
    (MAPA.golpes[i] || []).map(x => x.pasos ? T('Combinación de golpes', 45, `${x.pasos.join('. Luego, ')}.`) : T(x.es, 35, `En coreano, ${x.ko}. ${lento}`)),
    (MAPA.formas[i] || []).map(x => T(x.es, 90, `Haz tu forma completa, con calma. Son ${x.pasos.length} pasos.`)),
    op.companero ? (MAPA.caidas[i] || []).filter(x => sirve(x.es)).map(x => T(x.es, 40, `Caída en coreano, ${x.ko}. Solo sobre tatami y con tu instructor.`)) : [],
    op.companero ? (MAPA.defensa[i] || []).map(x => T(`Defensa personal ${x.num}`, 50, `${x.es}. ${x.desc || ''} Con control, junto a tu compañero.`)) : [],
    (MAPA.respiracion[i] || []).slice(0, 1).map(x => T(x.es, 40, x.intro || 'Sigue los pasos de tu respiración.'))
  ].filter(g => g.length);
  /* Intercala los grupos para que cada bloque tenga de todo. */
  const lista = [];
  for (let k = 0; lista.length < grupos.reduce((s, g) => s + g.length, 0); k++) grupos.forEach(g => { if (g[k]) lista.push(g[k]); });
  if (!lista.length) lista.push(T('Repaso libre', 60, 'Practica las técnicas de tu cinta que más te cuesten.'));
  return Array.from({length: lista.length}, (_, k) => lista[(giro + k) % lista.length]);
}

const mayuscula = s => s.charAt(0).toUpperCase() + s.slice(1);
const cuanto = (e, series) => `${series > 1 ? `${series} series de ` : ''}${e.t ? `${e.t} segundos` : `${e.r} repeticiones`}${e.lados ? ' por lado' : ''}`;
const explicacion = (e, series, corta) => corta ? `${e.n}. ${mayuscula(cuanto(e, series))}.`
  : `${e.n}${e.otros ? `, también llamado ${e.otros}` : ''}. ${e.musculo ? `Trabaja: ${e.musculo}. ` : ''}${e.como} ${mayuscula(cuanto(e, series))}.`;
const CUENTA_DESDE = 5;  /* segundos finales que se cuentan en voz alta */
/* Lo que ya se entrenó antes se anuncia corto: menos espera y más actividad. */
const VISTOS = () => `pateos.vistos.v1:${quien()}`;
const tiempoHablar = texto => Math.max(7, Math.ceil(texto.split(/\s+/).length / 2.7) + CUENTA_DESDE + 1);

const suma = l => l.reduce((s, p) => s + p.dur, 0);
function prep(e, fase, series, corta){
  return {fase, e, series, corta, tipo:'prep', serie:1, dur: tiempoHablar(explicacion(e, series, corta))};
}
/* Ni la voz ni quien entrena alcanzan un conteo de menos de 1.2 segundos por repetición. */
const ritmoDe = e => Math.max(e.ritmo, 1.2);
function trabajo(e, fase, serie, series){
  return (e.lados ? ['Derecha','Izquierda'] : ['']).flatMap((lado, k) => {
    const w = {fase, e, series, serie, lado, tipo:'trabajo', dur: e.t || Math.ceil(e.r * ritmoDe(e)) + 2};
    return k ? [{fase, e, series, serie, lado, tipo:'cambio', dur:6}, w] : [w];
  });
}
const descanso = (e, fase, serie, series, dur) => ({fase, e, series, serie, tipo:'descanso', dur});
/* Un bloque es un ejercicio o una superserie de dos que se alternan. */
function pasosDe(items, fase, series, pausa, vistos){
  const lista = items.map(e => prep(e, fase, series, vistos.has(e.n)));
  for (let s = 1; s <= series; s++){
    items.forEach((e, k) => {
      lista.push(...trabajo(e, fase, s, series));
      const ultimo = s === series && k === items.length - 1;
      const entre = k < items.length - 1;
      lista.push(descanso(e, fase, s, series, entre ? 10 : ultimo ? Math.max(15, Math.round(pausa / 2)) : pausa));
    });
  }
  return lista;
}

/* Ajusta los segundos para que la fase dure lo que debe: con descansos y explicaciones.
   El trabajo solo se toca en las fases de tiempo corrido; las series nunca se quitan aquí. */
function cuadrar(lista, meta, flexTrabajo, masDescanso = 25){
  let falta = meta - suma(lista);
  /* La explicación nunca se acorta: se quita primero de los descansos y después del trabajo. */
  const grupos = [[p => p.tipo === 'descanso', 8, masDescanso], [p => p.tipo === 'prep' && !p.intro, Infinity, 6]];
  if (flexTrabajo) grupos.push([p => p.tipo === 'trabajo' && p.e.t, 10, 30]);
  for (const [es, minimo, mas] of grupos){
    const l = lista.filter(es).map(p => ({p, tope: p.dur + mas}));
    let movio = true;
    while (falta && movio){
      movio = false;
      for (const {p, tope} of l){
        if (falta > 0 && p.dur < tope){ p.dur++; falta--; movio = true; }
        else if (falta < 0 && p.dur > minimo){ p.dur--; falta++; movio = true; }
      }
    }
  }
  const ultimo = lista.at(-1);
  if (falta > 8) lista.push({...ultimo, tipo:'descanso', dur: falta, libre:true});
  else if (falta > 0) ultimo.dur += falta;
  while (falta < 0){
    const p = lista.reduce((m, q) => q.tipo !== 'prep' && (m.tipo === 'prep' || q.dur > m.dur) ? q : m);
    p.dur--; falta++;
  }
  return lista;
}

/* En qué punto del plan va: día, semana del bloque y etapa. */
function momento(){
  const n = leer(HISTORIAL(), []).filter(h => h.completa).length;
  return {n, dia: 'ABC'[n % 3], semana: Math.floor(n / 3) % 4, bloque: Math.floor(n / 12), etapa: Math.min(2, Math.floor(n / 12))};
}

function armarClase(){
  const dur = duraciones().includes(op.dur) ? op.dur : '30';
  const c = condicion(), tope = Math.max(0, NIVELES.indexOf(c?.nivel || 'basico'));
  const iNivel = Math.min(tope, nivelTope(), op.nivel ? NIVELES.indexOf(op.nivel) : 2), nivel = NIVELES[iNivel];
  const m = momento(), dia = op.dia || m.dia, suave = cuidado(), paso = c?.paso || 0, chico = edad() < 12;
  const descarga = m.semana === 3;
  /* Máximo de series: menos en básico, en descarga y en modo suave. */
  const topeSeries = base => edad() < 6 ? 2 : Math.max(2, Math.min(base - (iNivel ? 0 : 1) - (descarga ? 1 : 0), suave ? 3 : base));
  const dif = suave ? 0 : Math.min(chico ? 1 : 2, iNivel + (paso >= 6 ? 1 : 0));
  const extraR = descarga ? 0 : m.semana, factor = 1 + (paso >= 6 ? paso - 6 : paso) * .05;
  const tiene = new Set(c?.material || []);
  const zonas = Object.keys(ZONAS).filter(z => op[z]);
  const saltar = !suave && !op.rodillas;
  const hay = u => !u || tiene.has(u) || u === 'mochila' && tiene.has('pesas');
  const sirve = e => hay(e.usa) && (!e.pide || (e.pide === 'companero' ? op.companero : hay(e.pide)))
    && !(e.salto && !saltar) && !(chico && (e.usa === 'pesas' || e.n === 'Dominadas')) && !zonas.some(z => ZONAS[z][1].test(e.n));
  const vistos = new Set(leer(VISTOS(), [])), usados = new Set();
  /* Los ejercicios se mantienen las 4 semanas del bloque y cambian en el siguiente. */
  const rotar = lista => {
    const l = lista.filter(sirve);
    if (!l.length) return l;
    const desde = m.bloque % l.length;
    return l.map((_, i) => l[(desde + i) % l.length]);
  };
  const reps = e => e.reac ? e : e.t ? {...e, t: Math.round(e.t * factor / 5) * 5 + (extraR ? 5 : 0)}
    : {...e, r: Math.max(4, Math.round(e.r * factor) + extraR)};
  /* La mejor variante de un patrón: la más difícil permitida y, si hay, con material. Cambia cada 4 semanas. */
  const variante = patron => {
    const l = FUERZA[patron].filter(e => e.d <= dif && sirve(e) && !usados.has(e.n));
    if (!l.length) return null;
    const max = Math.max(...l.map(e => e.d));
    /* Si tienes material, se usa aunque la variante sea un escalón más sencilla. */
    const conMaterial = l.filter(e => e.usa && e.d >= max - 1 && !(e.soloBasico && dif));
    const mejores = conMaterial.length ? conMaterial : l.filter(e => e.d === max);
    /* Cada patrón empieza en una distinta, para repartir tu material. */
    const e = mejores[(m.bloque + Object.keys(FUERZA).indexOf(patron)) % mejores.length];
    usados.add(e.n);
    return reps({...e, musculo: MUSCULO[patron]});
  };

  /* Anuncia el bloque: su primera explicación dice también para qué sirve. */
  const anunciar = lista => {
    const p = lista[0];
    if (p) lista[0] = {...p, intro:true, dur: tiempoHablar(entrada(p.fase) + explicacion(p.e, p.series, p.corta))};
    return lista;
  };

  /* Calentamiento: el tiempo del bloque se reparte entre sus ejercicios. */
  const catalogo = [...SALUDO, ...ELEVAR, ...MOVILIDAD, ...DINAMICO, ...ACTIVAR, ...POTENCIAR];
  const calentar = CALENTAMIENTO.flatMap(([fase, tiempos, cuantos], i) => {
    const meta = tiempos[dur];
    const elegidos = DIAS[dia].calienta[i].map(x => catalogo.find(e => e.n === x)).filter(sirve).slice(0, cuantos[dur]);
    elegidos.forEach(e => usados.add(e.n));
    const turnos = elegidos.reduce((s, e) => s + (e.lados ? 2 : 1), 0);
    const fijo = elegidos.reduce((s, e) => s + tiempoHablar(explicacion(e, 1, vistos.has(e.n))) + (e.lados ? 6 : 0), 0);
    const t = Math.max(12, Math.min(90, Math.round((meta - fijo) / turnos / 5) * 5));
    return cuadrar(anunciar(elegidos.flatMap(e => [prep({...e, t}, fase, 1, vistos.has(e.n)), ...trabajo({...e, t}, fase, 1, 1)])), meta, true);
  });

  /* Un bloque de entrenamiento: pocos ejercicios, y el tiempo se llena con series y descanso.
     grupos = cada uno es un ejercicio o dos que se alternan. maxSeries puede ser una función (saltos). */
  const llenar = (fase, meta, grupos, maxSeries, pausaBase) => {
    const l = grupos.filter(g => g.length);
    if (!l.length) return [];
    const series = l.map(() => 1);
    const pausa = items => Math.round((pausaBase || items.at(-1).descansa || 45) * (suave ? 1.25 : 1));
    const armar = () => anunciar(l.flatMap((items, j) => pasosDe(items, fase, series[j], pausa(items), vistos)));
    while (l.length > 1 && suma(armar()) > meta + 60){ l.pop(); series.pop(); }
    let subio = true;
    while (subio){
      subio = false;
      l.forEach((_, j) => {
        series[j]++;
        const cabe = typeof maxSeries === 'function' ? maxSeries(series, j) : series[j] <= maxSeries;
        if (cabe && suma(armar()) <= meta + 20) subio = true; else series[j]--;
      });
    }
    const lista = armar();
    l.flat().forEach(e => { vistos.add(e.n); usados.add(e.n); });
    const cabe = suma(lista) + lista.filter(p => p.tipo === 'descanso').length * 30;
    return cuadrar(lista, Math.min(meta, cabe), false, 60);
  };

  /* Lo que usa tu material va primero, para que no se quede guardado. */
  const conLoTuyo = l => { const k = l.findIndex(e => e.usa); if (k > 0) l.unshift(...l.splice(k, 1)); return l; };
  const sueltos = (lista, cuantos) => conLoTuyo(rotar(lista).filter(e => !usados.has(e.n))).slice(0, cuantos).map(e => [reps(e)]);

  const saltos = (fase, meta, cuantos) => {
    if (!saltar) return llenar(fase, meta, sueltos(SIN_IMPACTO, cuantos), topeSeries(5));
    const objetivo = Math.round([40,60,80][iNivel] * ({30:.6, 60:1, 90:1.25})[dur] * (descarga ? .5 : 1 + m.semana * .1));
    const l = SALTOS.filter(e => e.d <= dif && sirve(e));
    const altos = conLoTuyo(rotar(l.filter(e => e.d === dif))), bajos = conLoTuyo(rotar(l.filter(e => e.d < dif)));
    const elegidos = [...bajos.slice(0, 1), ...altos, ...bajos.slice(1)].slice(0, cuantos)
      .map(e => ({...e, salto:true, r: e.r + (descarga ? 0 : m.semana), contactos: (e.r + (descarga ? 0 : m.semana)) * (e.lados ? 2 : 1)}));
    /* El tope de series lo marcan los saltos totales del día. */
    return llenar(fase, meta, elegidos.map(e => [e]),
      (series, j) => series[j] <= 5 && elegidos.reduce((t, e, k) => t + e.contactos * series[k], 0) - elegidos[j].contactos / 2 <= objetivo, 40);
  };
  /* Tendones: rodilla y talón se alternan (mientras una trabaja, la otra descansa); en clases largas, cadera. */
  const tendon = z => {
    for (let etapa = suave ? 0 : m.etapa; etapa >= 0; etapa--){
      const l = TENDONES[z][etapa].filter(e => sirve(e) && !usados.has(e.n));
      if (l.length) return {...l[0], t: l[0].t + (extraR ? 5 : 0), tendon: z};
    }
    return null;
  };
  /* Alterna oído y vista; el doble pitido pide salto solo a quien puede saltar. */
  const reaccion = cuantos => ['tono','color','salida'].map(r => REACCION.find(e => e.reac === r)).slice(0, cuantos)
    .map(e => [e.reac === 'tono' && saltar ? {...e, salta:true, como: e.como.replace('rodilla arriba con fuerza', 'salto fuerte hacia arriba y cae suave')} : e]);

  const armarBloque = (b, meta) => {
    const c = b.que[dur];
    if (b.tipo === 'saltos') return saltos(b.nombre, meta, c);
    if (b.tipo === 'velocidad') return llenar(b.nombre, meta, sueltos(VELOCIDAD, c), topeSeries(6));
    if (b.tipo === 'reaccion') return llenar(b.nombre, meta, reaccion(c), topeSeries(5), 30);
    if (b.tipo === 'precision') return llenar(b.nombre, meta, sueltos(PRECISION, c), topeSeries(4));
    if (b.tipo === 'resistencia') return llenar(b.nombre, meta, sueltos(RESISTENCIA, c), topeSeries(5));
    if (b.tipo === 'tendones') return llenar(b.nombre, meta, (dur === '90' ? [[0,1],[2]] : [[0,1]]).map(g => g.map(tendon).filter(Boolean)), topeSeries(5), 30);
    /* En las 4 semanas la fuerza pide menos descanso; la cuarta es de descarga. */
    return llenar(b.nombre, meta, c.map(g => g.map(variante).filter(Boolean)), topeSeries(5), [36,30,24,32][m.semana]);
  };
  /* Si un bloque se queda sin ejercicios (material o zonas), su tiempo pasa al siguiente. */
  let pendiente = 0;
  const cuerpo = [];
  DIAS[dia].bloques.filter(b => b.t[dur]).forEach(b => {
    const meta = b.t[dur] + pendiente, lista = armarBloque(b, meta);
    pendiente = meta - suma(lista);
    cuerpo.push(...lista);
  });
  /* Lo que sobre al final se reparte parejo entre todos los descansos del entrenamiento. */
  if (pendiente > 0 && cuerpo.length){
    const cuantos = cuerpo.filter(p => p.tipo === 'descanso').length || 1;
    cuadrar(cuerpo, suma(cuerpo) + pendiente, false, Math.ceil(pendiente / cuantos));
  }

  const programa = (() => {
    const [cuantos, vueltas] = TECNICAS[dur], total = PROGRAMA[dur];
    const elegidos = temario(leer(HISTORIAL(), []).length * cuantos).slice(0, cuantos);
    const fijo = elegidos.reduce((s, e) => s + tiempoHablar(explicacion(e, vueltas, vistos.has(e.n))), 0);
    const t = Math.max(20, Math.round((total - fijo - cuantos * vueltas * 20) / (cuantos * vueltas) / 5) * 5);
    return cuadrar(anunciar(elegidos.flatMap(e => pasosDe([{...e, t}], 'Mi programa', vueltas, 20, vistos))), total, true);
  })();
  return {dur, nivel, dia, semana: m.semana, bloque: m.bloque, pasos: [...calentar, ...cuerpo, ...programa]};
}
/* Estiramiento sostenido: fuera del tiempo de clase, para después. */
function armarEstiramiento(){
  const vistos = new Set();
  return CALMA.filter(e => !(op.rodillas && /muslo/i.test(e.n))).slice(0, 7).flatMap(e => {
    const x = {...e, t: Math.min(e.t, 30)};
    return [prep(x, 'Estiramiento final', 1, false), ...trabajo(x, 'Estiramiento final', 1, 1)];
  });
}

/* ---------- Sonido y voz ---------- */
let audio = null, vozEspera = 0, finHabla = 0;
function prepararAudio(){
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!audio && Ctx) audio = new Ctx();
  audio?.resume?.();
  cargarCampana();
}
function tono(frec, inicio, dur, tipo, vol){
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = tipo; o.frequency.setValueAtTime(frec * .94, inicio);
  o.frequency.linearRampToValueAtTime(frec, inicio + .05);
  g.gain.setValueAtTime(0, inicio);
  g.gain.linearRampToValueAtTime(vol, inicio + .02);
  g.gain.setValueAtTime(vol, inicio + dur - .04);
  g.gain.linearRampToValueAtTime(0, inicio + dur);
  o.connect(g).connect(audio.destination);
  o.start(inicio); o.stop(inicio + dur);
}
/* Campana de box: el archivo trae tres golpes, uno cada cuarto de segundo. Empezando más adelante
   suenan dos o uno. «espera» es lo que aguarda la clase antes de seguir, en milisegundos. */
const CAMPANA = {clase:{desde:0, espera:1300}, inicio:{desde:.5, espera:700}, final:{desde:.25, espera:900}, cierre:{desde:0, espera:2000}};
let campanaBuf = null, campanaCarga = null;
function cargarCampana(){
  if (!audio || campanaCarga) return;
  campanaCarga = fetch('sonidos/campana.mp3')
    .then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then(datos => new Promise((bien, mal) => audio.decodeAudioData(datos, bien, mal)))
    .then(buf => { campanaBuf = buf; })
    .catch(() => { campanaCarga = null; });  /* se vuelve a intentar en la siguiente clase */
}
function campana(tipo){
  if (!op.sonido || !audio) return 0;
  const {desde, espera} = CAMPANA[tipo];
  /* Si el audio aún no carga, al menos se oye un pitido. */
  if (!campanaBuf){ pitido(880, .3); return 300; }
  const fuente = audio.createBufferSource();
  fuente.buffer = campanaBuf;
  fuente.connect(audio.destination);
  fuente.start(audio.currentTime + .01, desde);
  return espera;
}
const pitido = (frec = 880, dur = .12) => { if (op.sonido && audio) tono(frec, audio.currentTime + .01, dur, 'square', .14); };

/* Voz de IA: serena, femenina y nítida, a la manera de una inteligencia artificial de videojuego.
   El navegador solo deja elegir entre las voces que trae el aparato; se escoge la mejor disponible.
   Las voces «Natural» (Edge/Windows) y las de Google (Android/Chrome) son las que mejor suenan. */
let vozElegida = null;
function elegirVoz(){
  const voces = (window.speechSynthesis?.getVoices() || []).filter(v => /^es\b|^es[-_]/i.test(v.lang));
  const puntos = v => {
    let p = 0;
    if (/MX/i.test(v.lang)) p += 4; else if (/US|419/i.test(v.lang)) p += 3; else if (/ES/i.test(v.lang)) p += 1;
    if (/natural|neural|online/i.test(v.name)) p += 8;
    if (/google/i.test(v.name)) p += 4;
    if (/dalia|paulina|sabina|elena|helena|monica|mónica|female|mujer|paloma|salome|salomé|marina|lucia|lucía|esperanza/i.test(v.name)) p += 3;
    if (/jorge|raul|raúl|pablo|diego|carlos|juan|alvaro|álvaro|male\b|hombre|enrique|pedro/i.test(v.name)) p -= 5;
    if (v.localService === false && !/natural|neural|online|google/i.test(v.name)) p -= 1;
    return p;
  };
  vozElegida = voces.sort((a, b) => puntos(b) - puntos(a))[0] || null;
  return vozElegida;
}
/* Las voces llegan después de abrir la página; sin esto la primera frase sale con la voz por omisión. */
if (window.speechSynthesis){
  elegirVoz();
  speechSynthesis.addEventListener?.('voiceschanged', elegirVoz);
}

function decir(texto, demora = 0, alEmpezar = null, rapidez = 1.05){
  if (!op.voz || !window.speechSynthesis) return;
  clearTimeout(vozEspera); speechSynthesis.cancel();
  vozEspera = setTimeout(() => {
    vozEspera = 0;
    const u = new SpeechSynthesisUtterance(texto);
    const v = vozElegida || elegirVoz();
    if (v) u.voice = v;
    u.lang = v?.lang || 'es-MX';
    /* Un poco más aguda y pausada que una voz normal: tono de IA tranquila y segura. */
    u.rate = Math.min(rapidez, 1.25) * .96;
    u.pitch = 1.12;
    u.volume = 1;
    u.onstart = alEmpezar;
    u.onend = u.onerror = () => finHabla = performance.now() + 700;
    speechSynthesis.speak(u);
  }, demora);
}
function callar(){ clearTimeout(vozEspera); vozEspera = 0; window.speechSynthesis?.cancel(); }
const hablando = () => !!vozEspera || !!window.speechSynthesis?.speaking || performance.now() < finHabla;
const CUENTA = ['cero','uno','dos','tres','cuatro','cinco'];
/* Conteo en coreano: [lo que se ve, cómo lo pronuncia una voz en español]. */
const KO = [['Hana','jana'],['Dul','dul'],['Set','set'],['Net','net'],['Daseot','dasot'],['Yeoseot','yosot'],['Ilgop','ilgop'],['Yeodeol','yodol'],['Ahop','ajop'],['Yeol','yol']];
const contar = (n, v) => !op.coreano ? String(n) : n <= 10 ? KO[n-1][v] : n <= 20 ? KO[9][v] + ' ' + KO[n-11][v] : String(n);

/* ---------- Pantalla de preparación ---------- */
const caja = $('entreno-cuerpo'), hoja = $('entreno');
let clase = null;
const boton = (grupo, id, texto, icono, apagado) =>
  `<button type="button" data-g="${grupo}" data-v="${id}" aria-pressed="${String(op[grupo]) === id}"${apagado ? ' disabled' : ''}>${icono ? `<span aria-hidden="true">${icono}</span>` : ''}${texto}</button>`;
const interruptor = (id, texto) => `<label class="en-int"><input type="checkbox" data-int="${id}"${op[id] ? ' checked' : ''}>${texto}</label>`;

const casillas = (nombre, marcadas, clase) => Object.entries(MATERIAL).map(([id, t]) =>
  `<label><input type="checkbox" name="${nombre}" value="${id}"${clase ? ` data-mat="${id}"` : ''}${marcadas.includes(id) ? ' checked' : ''}><span>${t}</span></label>`).join('');

function pintarInicio(){
  const c = condicion();
  if (!c) return pintarEncuesta();
  if (!duraciones().includes(op.dur)) op.dur = '30';
  clase = armarClase();
  const todas = leer(HISTORIAL(), []), m = momento(), tope = Math.min(NIVELES.indexOf(c.nivel), nivelTope());
  const hoy = new Date().toISOString().slice(0,10), yaHoy = todas.some(h => h.fecha === hoy && h.completa);
  const redondo = v => v < 10 ? Math.round(v * 2) / 2 : Math.round(v);
  const fases = [...new Set(clase.pasos.map(p => p.fase))].map(f => {
    const l = clase.pasos.filter(p => p.fase === f);
    const ejercicios = [...new Map(l.filter(p => p.tipo === 'trabajo').map(p => [p.e.n, p])).values()];
    return {f, min: suma(l) / 60, ejercicios};
  });
  const total = fases.reduce((s, f) => s + (f.f === 'Mi programa' ? 0 : f.ejercicios.length), 0);
  const saltos = clase.pasos.filter(p => p.tipo === 'trabajo' && p.e.contactos).reduce((s, p) => s + p.e.r, 0);
  const material = c.material || [];
  caja.innerHTML = `<div class="wrap en-inicio">
    <div class="en-estado"><p><b>Tu nivel: ${NOMBRE_NIVEL[c.nivel]}</b>${c.suave ? ' · modo suave' : ''}<br>
      Bloque ${m.bloque + 1} · semana ${m.semana + 1} de 4: ${SEMANAS[m.semana]}<br>
      ${todas.length ? `${todas.length} ${todas.length === 1 ? 'clase' : 'clases'} · ${todas.reduce((s, h) => s + h.min, 0)} minutos entrenados` : 'Tu primera clase te espera'}</p>
      <button type="button" id="en-encuesta">Repetir encuesta</button></div>
    ${yaHoy ? '<p class="en-aviso">Ya entrenaste hoy. Los músculos y tendones crecen al descansar: lo ideal es dejar un día entre clases.</p>' : ''}
    <h3>1. ¿Qué toca hoy?</h3><div class="en-chips tres">${Object.entries(DIAS).map(([id, d]) => `<button type="button" data-g="dia" data-v="${id}" aria-pressed="${id === clase.dia}"><span aria-hidden="true">${d.icono}</span>Día ${id}<small>${d.nombre}${id === m.dia ? ' · te toca' : ''}</small></button>`).join('')}</div>
    <p class="en-mini">Tres clases por semana (A, B y C), con un día de descanso entre ellas.</p>
    <h3>2. ¿Cuánto tiempo tienes?</h3><div class="en-chips tres">${['30','60','90'].map(d => boton('dur', d, `${d} min<small>últimos ${d / 6} de Mi programa</small>`, '', !duraciones().includes(d))).join('')}</div>
    <h3>3. ¿Qué tienes hoy?</h3><p class="en-mini">Marca tu material; los ejercicios se arman con eso.</p><div class="en-op material">${casillas('hoy', material, true)}</div>
    <h3>4. Intensidad</h3><div class="en-chips tres">${NIVELES.map((n, i) => `<button type="button" data-g="nivel" data-v="${n}" aria-pressed="${n === clase.nivel}"${i > tope ? ' disabled' : ''}>${NOMBRE_NIVEL[n]}</button>`).join('')}</div>
    <h3>5. Instructor y cuidados</h3>
    <div class="en-ints">${interruptor('sonido','Campana y pitidos')}${interruptor('voz','Voz del instructor')}${interruptor('coreano','Contar en coreano')}${interruptor('companero','Tengo instructor o compañero (suma caídas y defensa)')}</div>
    <div class="en-ints">${Object.entries(ZONAS).map(([id, z]) => interruptor(id, z[0])).join('')}</div>
    <h3>Tu clase de hoy <small>${clase.dur} min · Día ${clase.dia}${saltos ? ` · ${saltos} saltos` : ''}</small></h3>
    <p class="en-objetivo"><b>Objetivo de hoy:</b> ${DIAS[clase.dia].objetivo}</p>
    <p class="en-mini">${total} ejercicios y al final Mi programa. Toca un bloque para ver qué lleva.</p>
    <ol class="en-plan">${fases.map(f => `<li${f.f === 'Mi programa' ? ' class="mio"' : ''}><details><summary><b>${f.f === 'Mi programa' ? `Mi programa · cinta ${nombre(CINTAS[cintaPrograma()])}` : f.f}<small>${PARA[f.f]}</small></b><i>${redondo(f.min)} min</i></summary>
      <ul>${f.ejercicios.map(p => `<li><strong>${p.e.n}</strong> <em>${p.series > 1 ? `${p.series} × ` : ''}${medida(p.e)}</em>${f.f === 'Mi programa' ? '' : `<span>${p.e.como}</span>`}</li>`).join('')}</ul></details></li>`).join('')}</ol>
    <button type="button" class="entrar" id="en-empezar">▶ Empezar clase</button>
    <p class="privado">Si sientes dolor, mareo o falta de aire fuera de lo normal, para. Los menores entrenan con un adulto presente. Plan pendiente de revisión por tu maestro. Tus datos se quedan en este teléfono.</p>
  </div>`;
}

/* ---------- Encuesta de condición ---------- */
const SALUD = [
  '¿Te han dicho que tienes un problema del corazón o la presión alta?',
  '¿Sientes dolor en el pecho, en reposo o al hacer esfuerzo?',
  '¿Te has mareado o desmayado en el último año?',
  '¿Tienes una enfermedad crónica o tomas medicamento para una?',
  '¿Tienes una lesión o dolor de hueso, músculo o articulación que empeore con el ejercicio?',
  '¿Un médico te ha dicho que solo hagas ejercicio con supervisión?',
  '¿Estás en embarazo, parto reciente o te operaron hace poco?'
];
const PRUEBA = [
  ['dias','¿Cuántos días a la semana haces ejercicio ahora?', ['Ninguno','1 o 2','3 o más']],
  ['lagartijas','¿Cuántas lagartijas seguidas haces bien?', ['0 a 5','6 a 15','16 a 30','Más de 30']],
  ['sentadillas','¿Cuántas sentadillas haces en 1 minuto?', ['Menos de 20','20 a 35','36 a 50','Más de 50']],
  ['plancha','¿Cuánto aguantas en plancha (tabla)?', ['Menos de 20 s','20 a 45 s','45 a 90 s','Más de 90 s']],
  ['aire','Después de 1 minuto de saltos o trote rápido, ¿cómo quedas?', ['Sin aliento','Agitado, pero puedo hablar','Casi como si nada']]
];
const opciones = (nom, lista) => lista.map((t, i) => `<label><input type="radio" name="${nom}" value="${i}" required><span>${t}</span></label>`).join('');
function pintarEncuesta(){
  caja.innerHTML = `<form class="wrap en-inicio" id="en-form">
    <h3>Antes de empezar: tu salud</h3>
    <p class="en-mini">Preguntas de seguridad. Tus respuestas no se guardan. No sustituyen una revisión médica.</p>
    ${SALUD.map((q, i) => `<fieldset class="en-preg"><legend>${q}</legend><div class="en-op">${opciones('s' + i, ['No','Sí'])}</div></fieldset>`).join('')}
    <div id="en-medico" class="en-aviso" hidden><b>Consulta a un médico antes de entrenar.</b><label class="en-int"><input type="checkbox" id="en-visto">Un médico ya me autorizó a hacer ejercicio</label><p>Tus clases irán en modo suave: sin saltos y con más descanso.</p></div>
    <h3>¿Cuánto aguantas hoy?</h3>
    <p class="en-mini">Responde con honestidad. Si no lo sabes, elige lo más bajo.</p>
    ${PRUEBA.map(([id, q, o]) => `<fieldset class="en-preg"><legend>${q}</legend><div class="en-op">${opciones(id, o)}</div></fieldset>`).join('')}
    <h3>¿Qué tienes para entrenar?</h3>
    <p class="en-mini">Marca todo lo que tengas. Si no tienes nada, deja todo sin marcar.</p>
    <div class="en-op material">${casillas('material', condicion()?.material || [])}</div>
    <button type="submit" class="entrar">Calcular mi nivel</button>
    ${condicion() ? '<button type="button" id="en-cancelar">Cancelar</button>' : ''}
  </form>`;
}
function evaluar(form){
  const v = n => Number(new FormData(form).get(n));
  const suave = SALUD.some((_, i) => v('s' + i) === 1);
  if (suave && !$('en-visto').checked){ $('en-medico').scrollIntoView({block:'center'}); return $('en-visto').focus(); }
  const puntos = PRUEBA.reduce((s, [id]) => s + v(id), 0);
  let nivel = puntos >= 10 ? 2 : puntos >= 5 ? 1 : 0;
  if (v('dias') === 0) nivel = Math.min(nivel, 1) && (puntos >= 8 ? 1 : 0);
  if (suave) nivel = 0;
  if (edad() < 12) nivel = Math.min(nivel, 1);
  const material = new FormData(form).getAll('material');
  escribir(CONDICION(), {nivel: NIVELES[nivel], paso:0, suave, material, fecha: new Date().toISOString().slice(0,10)});
  op.nivel = ''; guardarOp();
  pintarInicio(); hoja.scrollTop = 0;
}

caja.addEventListener('submit', e => { e.preventDefault(); evaluar(e.target); });
caja.addEventListener('click', e => {
  const b = e.target.closest('[data-g]');
  if (b){ op[b.dataset.g] = b.dataset.v; guardarOp(); const y = hoja.scrollTop; pintarInicio(); hoja.scrollTop = y; return; }
  if (e.target.closest('#en-encuesta')){ pintarEncuesta(); hoja.scrollTop = 0; }
  if (e.target.closest('#en-cancelar')){ pintarInicio(); hoja.scrollTop = 0; }
  if (e.target.closest('#en-empezar')) empezar();
});
caja.addEventListener('change', e => {
  if (e.target.dataset.mat){
    escribir(CONDICION(), {...condicion(), material: [...caja.querySelectorAll('[data-mat]:checked')].map(x => x.value)});
    const y = hoja.scrollTop; pintarInicio(); hoja.scrollTop = y; return;
  }
  const i = e.target.dataset.int;
  if (i){ op[i] = e.target.checked; guardarOp(); if (i === 'companero' || ZONAS[i]){ const y = hoja.scrollTop; pintarInicio(); hoja.scrollTop = y; } }
  if (/^s\d$/.test(e.target.name)) $('en-medico').hidden = !SALUD.some((_, k) => e.target.form['s' + k].value === '1');
});
$('abrir-entreno').addEventListener('click', () => pintarInicio());

/* ---------- La clase ---------- */
const sala = $('clase');
let pasos = [], i = 0, resta = 0, fin = 0, reloj = 0, pausado = false, ultimo = {}, despierta = null, hechoSeg = 0;
let enGuia = false, porGirar = false, senalEn = 0, volviendo = false, estirando = false;

async function noApagar(){ try { despierta = await navigator.wakeLock?.request('screen'); } catch {} }
async function acostar(){
  try { await document.documentElement.requestFullscreen?.(); } catch {}
  try { await screen.orientation?.lock?.('landscape'); } catch {}
}
function soltar(){
  try { screen.orientation?.unlock?.(); } catch {}
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  despierta?.release?.().catch?.(() => {}); despierta = null;
}

/* Primero la explicación; la clase arranca con «Iniciar» o diciendo «inicia». */
function empezar(){
  prepararAudio();
  pasos = clase.pasos.map(p => ({...p})); i = 0; hechoSeg = 0; estirando = false;
  enGuia = true; porGirar = false; pausado = false;
  sala.className = 'guia'; sala.dataset.tipo = 'prep';
  $('cl-escucha').checked = op.mando;
  $('cl-sin-mando').hidden = !!Reconocer;
  $('cl-escucha').disabled = !Reconocer;
  sala.showModal();
  history.pushState({entreno:true, clase:true}, '');
  acostar(); noApagar();
  if (op.mando) oir(true);
}

function iniciar(){
  if (!enGuia) return;
  enGuia = false; sala.classList.remove('guia'); prepararAudio();
  pintarBarra();
  ir(0, campana('clase'));
  if (vertical() && !sala.classList.contains('vertical-ok')){ pausar(true); porGirar = true; }
}

const fasesDe = () => [...new Set(pasos.map(p => p.fase))];
function pintarBarra(){
  $('cl-fases').innerHTML = fasesDe().map(f => `<i style="flex:${suma(pasos.filter(p => p.fase === f))}" title="${f}"><b></b></i>`).join('');
}
function ir(n, demora = 0){
  /* El descanso extra es de una sola vez: al salir de él se quita de la lista. */
  if (pasos[i]?.extra && n !== i){ pasos.splice(i, 1); if (n > i) n--; }
  if (n >= pasos.length) return terminar();
  i = Math.max(0, n);
  const p = pasos[i], e = p.e;
  resta = p.dur * 1000; fin = performance.now() + resta; ultimo = {};
  pausado = false; sala.classList.remove('pausada'); apagarSenal();
  pintarPaso(); callar();
  if (p.tipo === 'prep') decir((p.intro ? entrada(p.fase) : '') + explicacion(e, p.series, p.corta), demora);
  if (p.tipo === 'descanso'){
    const v = viene(i);
    decir(`Descanso, ${p.dur} segundos. ${v ? (v.e === e || v.serie > 1 ? `Viene ${v.e.n}, serie ${v.serie} de ${v.series}.` : `Sigue ${v.e.n}.`) : ''}`, demora);
  }
  if (p.tipo === 'cambio') decir(`Cambia a la ${p.lado.toLowerCase()}.`, demora);
  if (p.tipo === 'trabajo'){
    const d = campana('inicio');
    ultimo.desde = performance.now() + d;
    ultimo.arranque = d;
    senalEn = ultimo.desde + 1500;
    if (!e.r && (p.lado || p.series > 1)) decir(`${p.lado}${p.series > 1 ? ` serie ${p.serie}` : ''}.`, d);
  }
  clearInterval(reloj); reloj = setInterval(latido, 100);
  latido();
}

/* El siguiente ejercicio que se va a hacer o explicar. */
const viene = k => pasos.slice(k + 1).find(q => q.tipo === 'trabajo' || q.tipo === 'prep');
const medida = e => (e.t ? `${e.t} s` : `${e.r} reps`) + (e.lados ? ' por lado' : '');
/* «Calentamiento 2 de 3 · Lubricar articulaciones» */
function rotulo(f){
  const etapa = etapaDe(f);
  if (!etapa) return f;
  const l = fasesDe().filter(x => etapaDe(x) === etapa);
  return `${etapa} ${l.indexOf(f) + 1} de ${l.length} · ${f}`;
}
/* En descanso la pantalla anuncia lo que sigue; cómo se hace se muestra al explicar y al trabajar. */
function pintarPaso(){
  const p = pasos[i], v = p.tipo === 'descanso' && viene(i), m = v || p, e = m.e;
  sala.dataset.tipo = p.tipo;
  $('cl-fase').textContent = rotulo(p.fase);
  $('cl-para').textContent = `Qué hacer: ${HAZ[p.fase]}`;
  $('cl-estado').textContent = {prep:'Escucha', trabajo: p.lado || '¡Trabaja!', descanso:'Descansa', cambio:'Cambia'}[p.tipo];
  $('cl-etiqueta').textContent = p.tipo === 'descanso' ? (v ? (v.fase !== p.fase ? `Sigue: ${v.fase}` : 'Sigue') : 'Último descanso') : p.tipo === 'prep' ? 'Vas a hacer' : '';
  $('cl-nombre').textContent = e.n;
  $('cl-otros').textContent = p.tipo === 'prep' ? [p.intro && `Para qué: ${PARA[p.fase]}`, e.musculo && `Trabaja: ${e.musculo}`, e.otros && `También: ${e.otros}`].filter(Boolean).join(' · ') : '';
  $('cl-como').textContent = p.tipo === 'prep' || p.tipo === 'trabajo' ? e.como : '';
  $('cl-serie').textContent = `Serie ${m.serie}/${m.series}`;
  $('cl-meta').textContent = medida(e);
  const s = viene(i);
  $('cl-sigue').textContent = p.tipo === 'trabajo' && s && s.e !== p.e ? `Después: ${s.e.n}` : '';
  $('cl-pausa').textContent = '⏸ Pausa';
  ajustar();
}
/* En pantallas chicas, encoge el texto hasta que quepa: desde lejos nadie puede deslizar. */
function ajustar(){
  const info = sala.querySelector('.cl-info');
  let k = 1;
  info.style.setProperty('--k', k);
  while (k > .5 && info.scrollHeight > info.clientHeight + 1) info.style.setProperty('--k', k -= .05);
}
addEventListener('resize', () => sala.open && pasos[i] && ajustar());

/* Señales al azar para entrenar la reacción: nunca más de una cada 1.6 segundos. */
const COLOR = [['#d81f26','PATADA'],['#1f5fd0','GOLPE'],['#14803c','ATRÁS']];
let senalT = 0;
function apagarSenal(){ clearTimeout(senalT); $('cl-senal').hidden = true; }
function senal(e){
  const n = Math.floor(Math.random() * 3), caja = $('cl-senal'), tipo = e.reac;
  const ver = (color, texto) => { caja.style.background = color; caja.textContent = texto; caja.hidden = false; senalT = setTimeout(apagarSenal, 700); };
  if (tipo === 'color') ver(...COLOR[n]);
  if (tipo === 'salida'){ ver('#14803c', '¡YA!'); pitido(1320, .2); }
  if (tipo === 'tono'){
    /* Primero suena; la palabra aparece un instante después, para que mande el oído. */
    if (n === 0) pitido(1500, .25);
    else if (n === 1) pitido(330, .35);
    else { pitido(900, .12); setTimeout(() => pitido(900, .12), 190); }
    const aviso = [['#d81f26','PATADA'], ['#1f5fd0','GOLPES'], ['#7a2cc4', e.salta ? '¡SALTA!' : 'RODILLA']][n];
    senalT = setTimeout(() => ver(...aviso), 400);
  }
  if (tipo === 'voz') decir(n % 2 ? '¡Derecha!' : '¡Izquierda!');
}

function latido(){
  const p = pasos[i];
  if (!pausado) resta = Math.max(0, fin - performance.now());
  const seg = Math.ceil(resta / 1000), pasado = p.dur * 1000 - resta;
  if (p.tipo === 'trabajo' && !p.e.t){
    /* El conteo arranca cuando termina la campana y avanza al ritmo del ejercicio. */
    const t = pasado - ultimo.arranque;
    const n = t < 0 ? 0 : Math.min(p.e.r, Math.floor(t / (ritmoDe(p.e) * 1000)) + 1);
    const mostrar = k => {
      $('cl-num').textContent = k;
      $('cl-sub').textContent = `${op.coreano && k ? contar(k, 0) + ' · ' : ''}de ${p.e.r} ${p.e.contactos ? 'saltos' : 'repeticiones'}`;
    };
    if (!ultimo.rep) mostrar(0);
    if (!pausado && n && ultimo.rep !== n){
      ultimo.rep = n;
      /* El número cambia cuando la voz empieza a decirlo; si la voz tarda, a los 0.4 s de todos modos. */
      const ver = () => { if (pasos[i] === p && ultimo.rep === n) mostrar(n); };
      if (op.voz && window.speechSynthesis){ decir(contar(n, 1), 0, ver, 1.2); setTimeout(ver, 400); }
      else { pitido(660); ver(); }
    }
  } else {
    $('cl-num').textContent = seg >= 100 ? `${Math.floor(seg/60)}:${String(seg % 60).padStart(2,'0')}` : seg;
    $('cl-sub').textContent = p.tipo === 'prep' ? 'para empezar' : 'segundos';
    if (!pausado && ultimo.seg !== seg){
      ultimo.seg = seg;
      if (seg > 0 && seg <= CUENTA_DESDE){ op.voz ? decir(CUENTA[seg]) : pitido(); }
      else if (p.tipo === 'trabajo' && seg === 10 && p.dur >= 25 && !p.e.reac) decir('Diez segundos.');
      else if (p.tipo === 'trabajo' && p.dur >= 45 && seg === Math.round(p.dur / 2)) decir('Vas a la mitad. Respira y cuida la forma.');
    }
  }
  if (!pausado && p.tipo === 'trabajo' && p.e.reac && seg > CUENTA_DESDE && performance.now() >= senalEn){
    apagarSenal(); senal(p.e); senalEn = performance.now() + (p.e.salta ? 2200 : 1600) + Math.random() * 2400;
  }
  $('cl-llena').style.width = `${100 * pasado / (p.dur * 1000)}%`;
  const antes = suma(pasos.slice(0, i)) + pasado / 1000;
  $('cl-queda').textContent = `Quedan ${Math.max(1, Math.ceil((suma(pasos) - antes) / 60))} min`;
  const nombres = fasesDe();
  [...$('cl-fases').children].forEach((el, f) => {
    let d = 0, h = 0;
    pasos.forEach((q, k) => { if (q.fase !== nombres[f]) return; d += q.dur; h += k < i ? q.dur : k === i ? pasado / 1000 : 0; });
    el.firstChild.style.width = `${d ? 100 * h / d : 0}%`;
  });
  if (!pausado && resta <= 0){
    let demora = 0;
    if (p.tipo === 'trabajo'){ hechoSeg += p.dur; if (i + 1 < pasos.length) demora = campana('final'); }
    else hechoSeg += p.dur;
    ir(i + 1, demora + (demora ? 100 : 0));
  }
}

function pausar(si = !pausado){
  if (enGuia || sala.classList.contains('terminada') || si === pausado) return;
  pausado = si; porGirar = false;
  if (si){ resta = Math.max(0, fin - performance.now()); callar(); apagarSenal(); }
  else { prepararAudio(); fin = performance.now() + resta; }
  sala.classList.toggle('pausada', si);
  $('cl-pausa').textContent = si ? '▶ Seguir' : '⏸ Pausa';
}

/* «Ya me cansé»: 30 segundos extra y luego se retoma lo que faltaba. */
function respiro(){
  if (enGuia || sala.classList.contains('terminada')) return;
  const p = pasos[i];
  if (p.extra) return;
  if (pausado) pausar(false);
  const faltaba = {...p};
  if (p.tipo === 'trabajo' && p.e.t) faltaba.dur = Math.max(10, Math.ceil(resta / 1000));
  pasos.splice(i, 1, {...p, tipo:'descanso', dur:30, extra:true}, faltaba);
  ir(i);
  decir('Está bien. Treinta segundos para respirar. Toma agua y después seguimos.');
}
const siguiente = () => { if (!enGuia && !sala.classList.contains('terminada')) ir(i + 1); };
const anterior = () => { if (!enGuia && !sala.classList.contains('terminada')) ir(i - 1); };

function terminar(){
  clearInterval(reloj); apagarSenal(); oir(false);
  escribir(VISTOS(), [...new Set([...leer(VISTOS(), []), ...pasos.slice(0, i + 1).map(p => p.e.n)])]);
  const min = Math.round(hechoSeg / 60);
  sala.classList.add('terminada'); sala.classList.remove('pausada');
  $('cl-titulo-fin').textContent = estirando ? '¡Listo!' : '¡Clase terminada!';
  $('cl-resumen').textContent = estirando ? 'Estiramiento completado. Toma agua.' : `${min} minutos de clase. Toma agua.`;
  $('cl-sentir').hidden = estirando; $('cl-estirar').hidden = estirando; $('cl-ajuste').textContent = '';
  if (estirando) hechoSeg = 0;
  campana('cierre');
  decir(estirando ? 'Listo. ¡Japki!' : 'Clase terminada. Muy buen trabajo. ¡Japki!', 2200);
  window.mostrarCita?.();
}
/* El estiramiento sostenido va aparte, con el cuerpo ya caliente y sin nada que hacer después. */
function estirar(){
  if (hechoSeg) registrar('');
  estirando = true; pasos = armarEstiramiento(); i = 0;
  sala.classList.remove('terminada'); prepararAudio(); pintarBarra(); ir(0);
  if (op.mando) oir(true);
}

/* Progresión: cada escalón son 5 % más repeticiones y segundos; a los 6 entran variantes más difíciles
   y a los 10 se sube de nivel (una serie más). */
const SENTIR = {facil:2, bien:1, pesado:-1, dolor:-3};
function registrar(sentir){
  const c = condicion(), min = Math.round(hechoSeg / 60), completa = hechoSeg >= suma(clase.pasos) * .6;
  if (min) escribir(HISTORIAL(), [...leer(HISTORIAL(), []), {fecha: new Date().toISOString().slice(0,10), dia: clase.dia, min, sentir, completa}]);
  let texto = 'Anotado.';
  if (c && sentir && (completa || SENTIR[sentir] < 0)){
    let paso = Math.min(10, Math.max(-4, (c.paso || 0) + SENTIR[sentir])), nivel = NIVELES.indexOf(c.nivel);
    texto = SENTIR[sentir] > 0 ? 'Las próximas clases suben un escalón.' : 'Las próximas clases bajan un escalón.';
    if (paso >= 10 && nivel < nivelTope()){ nivel++; paso = 0; texto = `¡Subes a nivel ${NOMBRE_NIVEL[NIVELES[nivel]]}!`; op.nivel = ''; }
    else if (paso <= -4 && nivel > 0){ nivel--; paso = 0; texto = `Volvemos a nivel ${NOMBRE_NIVEL[NIVELES[nivel]]} para construir base.`; op.nivel = ''; }
    escribir(CONDICION(), {...c, paso, nivel: NIVELES[nivel]});
    guardarOp();
  }
  if (sentir === 'dolor') texto += ' Descansa esa zona y, si el dolor sigue, consulta a un médico.';
  hechoSeg = 0; op.dia = '';
  $('cl-sentir').hidden = true; $('cl-ajuste').textContent = texto;
}

/* ---------- Comandos por voz ---------- */
const Reconocer = window.SpeechRecognition || window.webkitSpeechRecognition;
let oido = null, escuchando = false, atendidos = new Set();
const ORDENES = [
  [/\b(alto|detente|detener|pausa|espera)\b/, () => pausar(true)],
  [/\b(me canse|cansado|cansada|descanso)\b/, respiro],
  [/\b(inicia|iniciar|empieza|comienza|sigue|continua|continuar)\b/, () => enGuia ? iniciar() : pausar(false)],
  [/\b(salta|saltar|siguiente)\b/, siguiente],
  [/\b(anterior|regresa)\b/, anterior],
  [/\b(repite|repetir)\b/, () => { if (!enGuia) decir(explicacion(pasos[i].e, pasos[i].series)); }],
  [/\b(cuanto falta|tiempo)\b/, () => { if (enGuia) return; const m = parseInt($('cl-queda').textContent.replace(/\D/g, ''), 10); decir(m === 1 ? 'Queda un minuto.' : `Quedan ${m} minutos.`); }]
];
function escuchar(texto){
  const t = norm(texto).trim();
  if (!t || t.split(/\s+/).length > 4) return false;  /* órdenes cortas: así no responde a frases largas */
  const orden = ORDENES.find(([re]) => re.test(t));
  /* Mientras habla el instructor solo se atiende «alto» y «detente», para que no se oiga a sí mismo. */
  if (!orden || hablando() && !/\b(alto|detente)\b/.test(t)) return false;
  $('cl-mic').textContent = `🎤 «${texto.trim()}»`;
  orden[1]();
  return true;
}
function oir(si){
  escuchando = si && !!Reconocer;
  $('cl-mic').textContent = escuchando ? '🎤 Escuchando' : '';
  if (!escuchando){ const o = oido; oido = null; try { o?.abort(); } catch {} return; }
  if (oido) return;
  const r = oido = new Reconocer();
  r.lang = 'es-MX'; r.continuous = true; r.interimResults = true;
  r.onstart = () => atendidos = new Set();
  r.onresult = ev => {
    for (let k = ev.resultIndex; k < ev.results.length; k++)
      if (!atendidos.has(k) && escuchar(ev.results[k][0].transcript)) atendidos.add(k);
  };
  r.onerror = ev => {
    if (['not-allowed','service-not-allowed','audio-capture'].includes(ev.error)){ oir(false); $('cl-mic').textContent = '🎤 Sin permiso de micrófono'; }
    else if (ev.error === 'network') $('cl-mic').textContent = '🎤 La voz necesita internet';
  };
  /* El navegador corta la escucha cada cierto tiempo: se vuelve a abrir. */
  r.onend = () => { if (oido !== r) return; oido = null; if (escuchando) setTimeout(() => { if (escuchando) oir(true); }, 600); };
  try { r.start(); } catch { oido = null; }
}

function cerrar(){
  if (sala.classList.contains('terminada') && hechoSeg) registrar('');
  sala.close();
}
sala.addEventListener('close', () => {
  clearInterval(reloj); callar(); apagarSenal(); oir(false); soltar(); enGuia = false;
  /* Este «atrás» es nuestro: la app debe quedarse en Entrenamientos. */
  if (history.state?.clase){ volviendo = true; history.back(); }
  pintarInicio();
});
/* Escape o el botón «atrás» no tiran la clase: la pausan. */
sala.addEventListener('cancel', e => { e.preventDefault(); enGuia || sala.classList.contains('terminada') ? cerrar() : pausar(true); });
window.atrasEnClase = () => {
  if (volviendo){ volviendo = false; return true; }
  if (!sala.open) return false;
  if (history.state?.clase) return true;
  if (enGuia || sala.classList.contains('terminada')) cerrar();
  else { history.pushState({entreno:true, clase:true}, ''); pausar(true); }
  return true;
};
$('cl-iniciar').addEventListener('click', iniciar);
$('cl-escucha').addEventListener('change', e => { op.mando = e.target.checked; guardarOp(); oir(op.mando); });
$('cl-pausa').addEventListener('click', () => pausar());
$('cl-respiro').addEventListener('click', respiro);
$('cl-salta').addEventListener('click', siguiente);
$('cl-atras').addEventListener('click', anterior);
$('cl-salir').addEventListener('click', () => {
  if (enGuia || sala.classList.contains('terminada')) return cerrar();
  pausar(true);
  if (!confirm('¿Salir de la clase?')) return;
  if (hechoSeg >= 60 && !estirando) terminar(); else { hechoSeg = 0; cerrar(); }
});
$('cl-sentir').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) registrar(b.dataset.s); });
$('cl-fin').addEventListener('click', cerrar);
$('cl-estirar').addEventListener('click', estirar);

/* De pie, la clase espera a que se acueste el teléfono. */
const medio = matchMedia('(orientation: portrait)'), vertical = () => medio.matches;
medio.addEventListener('change', () => {
  if (!sala.open || enGuia || sala.classList.contains('vertical-ok')) return;
  if (vertical()){ if (!pausado){ pausar(true); porGirar = true; } }
  else if (porGirar) pausar(false);
});
$('cl-vertical').addEventListener('click', () => { sala.classList.add('vertical-ok'); pausar(false); });
/* Si la app queda de fondo, la clase espera. */
document.addEventListener('visibilitychange', () => {
  if (!sala.open) return;
  if (document.hidden){ pausar(true); oir(false); }
  else { noApagar(); if (op.mando && !sala.classList.contains('terminada')) oir(true); }
});
})();
