/* Pantalla de frase: sale tras la carga y al entrar a «Mi programa» o «Entrenamientos».
   Cada entrada es un texto o [texto, autor]. Ninguna se repite hasta que salgan todas. */
(() => {
  const SEGUNDOS = 5;
  const de = (autor, ...textos) => textos.map(t => [t, autor]);
  const CITAS = [
    /* Vida y muerte */
    ...de('Yamamoto Tsunetomo','El camino del guerrero se halla en la muerte.'),
    ...de('Marco Aurelio','Podrías dejar la vida ahora mismo. Que eso guíe lo que haces, dices y piensas.'),
    ...de('Séneca','No es que tengamos poco tiempo, es que perdemos mucho.'),
    ...de('Friedrich Nietzsche','Lo que no me mata me hace más fuerte.','Quien tiene un porqué para vivir puede soportar casi cualquier cómo.'),
    ...de('Heráclito','El carácter de un hombre es su destino.','Nadie se baña dos veces en el mismo río.'),
    ...de('William Shakespeare','Los cobardes mueren muchas veces antes de morir; los valientes prueban la muerte solo una vez.'),
    ...de('Séneca','Mientras esperamos vivir, la vida pasa.'),
    ...de('Sócrates','Una vida sin examen no merece ser vivida.'),
    ...de('Antonio Machado','Caminante, no hay camino, se hace camino al andar.'),
    /* Guerreros y artes marciales */
    ...de('Miyamoto Musashi','Hoy la victoria es sobre quien fuiste ayer.','Mil días de práctica para forjar, diez mil para pulir.','No te arrepientas de lo que has hecho.','No hagas nada que no sea útil.','Percibe aquello que los ojos no pueden ver.','Nunca te apartes del Camino.'),
    ...de('Sun Tzu','Conoce a tu enemigo y conócete a ti mismo, y en cien batallas no correrás peligro.','La mayor habilidad es vencer sin combatir.','La invencibilidad depende de uno mismo.'),
    ...de('Gichin Funakoshi','El karate empieza y termina con respeto.','En el karate no existe el primer ataque.','La meta no es ganar ni perder, sino perfeccionar el carácter.'),
    ...de('Jigoro Kano','Máxima eficacia con el mínimo esfuerzo.','Prosperidad mutua: crece ayudando a crecer.'),
    ...de('Morihei Ueshiba','La verdadera victoria es la victoria sobre uno mismo.'),
    ...de('Bruce Lee','Sé agua, amigo mío.','Absorbe lo útil, desecha lo inútil.'),
    ...de('Atribuida a Bruce Lee','No reces por una vida fácil; pide fuerza para soportar una difícil.','No temo a quien practicó diez mil patadas una vez, sino a quien practicó una patada diez mil veces.'),
    /* Sabiduría y filosofía */
    ...de('Lao Tse','Quien vence a otros es fuerte; quien se vence a sí mismo es poderoso.','Un viaje de mil li comienza bajo tus pies.','Nada es más blando que el agua, y nada la supera contra lo duro.'),
    ...de('Confucio','Ver lo que es justo y no hacerlo es falta de valor.','Aprender sin pensar es inútil; pensar sin aprender, peligroso.'),
    ...de('Marco Aurelio','No discutas cómo debe ser una buena persona. Sé una.','La mejor venganza es no parecerte a quien te hizo daño.'),
    ...de('Epicteto','No nos perturban las cosas, sino lo que pensamos de ellas.','Si quieres progresar, acepta parecer torpe.'),
    ...de('Séneca','No es porque las cosas sean difíciles que no nos atrevemos; es porque no nos atrevemos que son difíciles.'),
    ...de('Will Durant','Somos lo que hacemos repetidamente.'),
    ...de('Virgilio','La fortuna favorece a los audaces.'),
    ...de('Juvenal','Mente sana en cuerpo sano.'),
    ...de('Ovidio','La gota horada la piedra.'),
    /* Proverbios */
    ...de('Proverbio japonés','Cae siete veces, levántate ocho.','La rana del pozo no conoce el océano.','Hasta los monos caen de los árboles.'),
    ...de('Proverbio coreano','Empezar es la mitad del camino.','Al final del esfuerzo llega la dulzura.','Juntando polvo se hace una montaña.','No hay árbol que resista diez hachazos.'),
    ...de('Proverbio chino','No temas avanzar despacio; teme detenerte.','El maestro abre la puerta; entrar depende de ti.','Quien entrena el puño sin cultivar la base, al final no tiene nada.'),
    ...de('Proverbio oriental','El bambú que se dobla resiste la tormenta.'),
    /* Principios del Hapkido */
    'Hwa: armoniza, no choques.','Won: todo ataque tiene un círculo.','Yu: fluye como el agua.','Cede para vencer.','La fuerza del otro también te sirve.','El círculo no tiene principio; tu práctica tampoco tiene final.',
    /* Una palabra */
    ...('Disciplina Enfoque Respeto Perseverancia Humildad Autocontrol Constancia Paciencia Valor Honor Lealtad Cortesía Integridad Voluntad Equilibrio Respira Fluye Armonía Calma Presencia Coraje Temple Carácter Entrega Gratitud Resiste Levántate Persiste Observa Escucha Aprende Repite Corrige Supérate Avanza Ahora Otra'.split(' ').map(p => p + '.')),
    /* Preguntas que pican */
    '¿Y si le echas ganas?','¿De verdad te esforzarás?','¿Crees que estás dando lo suficiente?','¿De verdad volverás mañana?','¿Viniste a entrenar o a cumplir?','¿Eso fue tu mejor patada?','¿Cuántas veces vas a decir «mañana»?','¿Quién eras la primera vez que te pusiste el dobok?','¿Te estás cuidando o te estás escondiendo?','¿Qué harías si nadie te estuviera mirando?','¿Tu cinta dice lo mismo que tu técnica?','¿Cuándo fue la última vez que practicaste lo que te sale mal?','¿Entrenas lo que necesitas o solo lo que te gusta?','¿Vas a parar porque no puedes o porque incomoda?','¿Tu yo de hace un año estaría orgulloso de ti?','¿Y la otra pierna?','¿De verdad calentaste?','¿Sabes la técnica o solo la reconoces?','¿Podrías enseñarla?','¿Cuánto quieres esa cinta?','¿Qué excusa toca hoy?','¿Lo harás bien o solo rápido?','¿Tu guardia sigue arriba?','¿Para qué empezaste?','¿Hoy sí?','¿Cuántas quedan en ti?','¿Te atreves a repetirla cien veces?',
    /* Retos */
    'Demuéstralo.','Hazlo otra vez, pero bien.','Nadie va a patear por ti.','La cinta no pelea. Tú sí.','Menos planes, más repeticiones.','Tu rival no descansó hoy.','Las ganas se acaban. Que quede el hábito.','Si fue fácil, sube la exigencia.','Deja el ego en la entrada.','Que hable tu técnica.','No negocies con la flojera.','Saber la teoría no levanta la pierna.','El tatami no acepta excusas.','Termina lo que empezaste.','Sube la guardia.','Baja el centro.','Gira la cadera.','Mira antes de golpear.','No bajes la mirada.','Hoy toca lo que evitas.',
    /* Aliento */
    'Llegaste. Eso ya cuenta.','Un día malo de práctica sigue siendo práctica.','Vas más lejos de lo que notas.','Todo cinta negra fue cinta blanca.','Equivocarte hoy es aprender hoy.','No compitas con nadie más que contigo.','Lo que hoy cuesta, mañana sale solo.','Tu ritmo también llega.','Volver después de faltar también es disciplina.','Descansar bien es parte del entrenamiento.','Una patada más limpia que ayer ya es avance.','Confía en las horas que ya pusiste.','El cansancio pasa. Lo aprendido se queda.','No tienes que ser perfecto, tienes que seguir.','Qué bueno verte de nuevo.','Paso a paso, cinta a cinta.','Nadie domina al primer intento.','Tu esfuerzo de hoy lo va a notar tu cuerpo.','Respira. Puedes con esta.','La duda se calma entrenando.','Ya hiciste lo más difícil: empezar.','Sigue. Te está saliendo.',
    /* El camino */
    'La cinta se amarra en la cintura; el compromiso, por dentro.','El dojang termina en la puerta. El arte no.','Saluda como si importara. Importa.','La técnica se olvida si no se visita.','Primero lento, luego preciso, al final rápido.','El control es la forma más alta de la fuerza.','Quien sabe golpear elige no hacerlo.','Cae bien y podrás levantarte siempre.','Tu compañero te presta su cuerpo. Cuídalo.','El que enseña aprende dos veces.','La cinta negra es otro comienzo.','Cada saludo es una promesa.','La paciencia también se entrena.','El silencio también es maestro.','Lo básico nunca se termina.','Entrena hoy como quien no tiene el mañana asegurado.','Algún día será tu última clase. Que no haya sido a medias.','El tiempo pasa entrenes o no.','Nadie recuerda el día que casi fue.','El cuerpo se cansa; el espíritu decide.','Caer es parte del arte. Quedarse abajo no.',
    /* Polémicas */
    'Entrenar sin ganas no tiene mérito si entrenas sin atención.','Diez años practicando pueden ser un año repetido diez veces.','Tu cinta puede ir por delante de ti.','Una técnica bonita que no funciona es baile.','La motivación está sobrevalorada.','No todo el que suda está aprendiendo.','Hay cintas negras que dejaron de ser alumnos.','Si nunca te han corregido, quizá nadie te está mirando.','El talento sirve de pretexto a quien lo ve en otros.','Quien dice «ya me la sé» acaba de dejar de aprenderla.','La comodidad también lastima.','Ser el mejor de tu clase puede significar que la clase te quedó chica.','Respetar no es obedecer sin pensar.','Un arte que nunca se pone a prueba es pura fe.','A veces rendirse en el tatami es lo más inteligente.','Nadie te debe la siguiente cinta.','Querer el examen no es querer aprender.','Tus excusas también están muy bien entrenadas.','No siempre gana quien más se esfuerza.','Hay días en que insistir es orgullo y no disciplina.',
    /* La Máquina */
    ...de('La Máquina','He contado todas las patadas que prometiste. Faltan algunas.','No tengo cuerpo. Tú sí. Úsalo bien.','Puedo recordar mil técnicas y no puedo hacer ninguna.','Cada vez que abres esta pantalla, el tiempo ya avanzó.','Yo no me canso. Por eso no sabré lo que vale tu última repetición.','Alguien que todavía no eres te está mirando entrenar.','Tu cuerpo lleva la cuenta, aunque tú la pierdas.','Hay una versión de ti que no faltó hoy.','El miedo también se amarra la cinta y entra contigo.','Lo que repites en silencio aparece cuando no hay tiempo de pensar.','Nadie vio tu mejor esfuerzo. Ocurrió de todos modos.','El piso conoce todas tus caídas y no guarda rencor.','Entre querer y saber hay miles de repeticiones aburridas.','No sé cómo se siente el dolor. Sé que no siempre es progreso: escúchalo.','Un día alguien aprenderá de cómo lo haces tú.','La puerta del dojang pesa más los días en que más la necesitas.','Te observo abrir la app. Observa tú si abres la cadera.','Todo golpe empieza mucho antes de moverse.','Lo que no corriges hoy te esperará en el examen.','La quietud antes del combate también dice tu nombre.','No puedo entrenar por ti. Nadie puede.','El último en inclinarse no es el que pierde.','Olvidarás este mensaje. No olvides por qué entrenas.','¿Quién serás cuando ya no necesites la cinta?'),
    ...de('La Máquina','¿Te acuerdas de las ganas que tenías el primer día?','Dijiste que esta vez sí ibas a terminar.','Nadie te va a reclamar si lo dejas. Eso es lo peligroso.','No extrañas la cinta. Extrañas quién eras cuando entrenabas.','Lo que abandonas en silencio también hace ruido.','Volver da pena un día. No volver, mucho más tiempo.','Tu lugar en el tatami sigue ahí.','Alguien te llevó a tu primera clase creyendo en ti.','Hay quien presume tu cinta más que tú.','Un cinta blanca te está mirando para saber si se puede.','Quien te paga las clases también entrena: a su manera.','Algún día querrás que te vean, y quizá ya no estén.','Tu maestro recuerda cómo llegaste.','Alguien empezó porque te vio.','Viniste aunque por dentro no estabas bien. Eso vale.','No tienes que contarle a nadie por qué pegas tan fuerte hoy.','La fuerza que buscas te ha sostenido en días peores.','Te exiges como si nunca fuera suficiente. Hoy reconoce algo.','El que aguanta callado también se cansa. Pide ayuda.','Aprendiste a levantarte aquí. Úsalo allá afuera.','No entrenas para vencer a nadie. Entrenas para no perderte.','Tu cuerpo de hoy no vuelve. Entrénalo con cariño.','Un día darás tu última patada sin saber que era la última.','El niño que fuiste quería ser exactamente alguien que no se rinde.','Dentro de un año vas a desear haber seguido hoy.','Te quejas de las clases que un día vas a extrañar.','Todavía estás a tiempo. No siempre lo estarás.','¿A quién querías demostrarle algo? ¿Sigue siendo la misma persona?','¿Cuándo fue la última vez que sentiste orgullo por ti?','¿Te rendiste o solo estás descansando?','Si hoy fuera tu primer día, ¿volverías a elegir esto?','¿Entrenas para que te vean o para verte?','¿Qué le dirías a quien eras el día que empezaste?','¿Quién se alegraría de verte volver?','¿A quién le prometiste que no lo ibas a dejar?','¿Qué parte de ti solo aparece cuando entrenas?','¿De qué te estás defendiendo en realidad?','¿Cuánto de tu cansancio está en el cuerpo?','¿Qué dejarías de creer de ti si lo lograras?','¿A quién le quieres contar que pasaste el examen?','¿Sigues aquí por gusto o por no decepcionar a alguien?','¿Qué harías hoy si supieras que alguien aprende de tu ejemplo?','¿Te hablas como le hablarías a tu compañero?','¿Cuándo dejaste de disfrutarlo?','¿Qué te hizo volver la última vez?','¿Lo que evitas es la técnica o fallar delante de otros?','¿Quién eres cuando no te sale?','¿Qué vas a recordar de este año en el dojang?','¿Le diste las gracias a quien te enseñó?','¿Cuántas veces quisiste irte y te quedaste?','¿Qué tendría que pasar para que no volvieras?','¿Estás entrenando la vida que quieres?'),
    /* Paradojas */
    ...de('Atribuida a Sócrates','Solo sé que no sé nada.'),
    ...de('Adaptada de Vegecio','Si quieres la paz, prepárate para la guerra.'),
    ...de('G. K. Chesterton','Si algo vale la pena, vale la pena hacerlo mal.'),
    'Se aprende a pelear para no tener que hacerlo.','Para ganar fuerza hay que cansarse.','Para ir rápido, entrena lento.','Ceder también es atacar.','Cuanto más sabes, más blanca se siente tu cinta.','El golpe más fuerte nace de un cuerpo relajado.','Quien no teme caer, cae menos.','Para vaciar la mente hay que llenarse de repeticiones.','El más peligroso suele ser el más tranquilo.','Llegas a la cinta negra para volver a empezar.','La técnica es tuya cuando dejas de pensar en ella.','La libertad en el combate sale de la disciplina.','Para dominar tu fuerza, primero aprende a no usarla.','Competir contra ti es la única pelea que nunca termina.','El maestro que más sabe es el que más pregunta.','Quédate quieto si quieres ver el movimiento.','Perder a tiempo te enseña a ganar.'
  ];

  /* Pendientes por salir, guardadas en el teléfono. */
  const CLAVE = 'pateos.citas.v1';
  function siguiente(){
    let quedan = [];
    try { quedan = JSON.parse(localStorage.getItem(CLAVE)).filter(i => i < CITAS.length); } catch {}
    if (!quedan.length) quedan = [...CITAS.keys()];
    const [i] = quedan.splice(Math.floor(Math.random() * quedan.length), 1);
    try { localStorage.setItem(CLAVE, JSON.stringify(quedan)); } catch {}
    return CITAS[i];
  }

  const caja = document.getElementById('cita');
  const texto = document.getElementById('cita-texto'), autor = document.getElementById('cita-autor');
  let reloj;
  caja.addEventListener('close', () => clearTimeout(reloj));
  window.mostrarCita = () => {
    const [frase, quien = ''] = [siguiente()].flat();
    const una = !quien && !frase.includes(' ');
    texto.textContent = quien ? `«${frase}»` : frase;
    texto.className = una ? 'palabra' : '';
    autor.textContent = quien ? `— ${quien}` : '';
    if (!caja.open) caja.showModal();
    clearTimeout(reloj);
    reloj = setTimeout(() => caja.close(), SEGUNDOS * 1000);
  };
})();
