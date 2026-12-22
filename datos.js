/* Tabla del mapa de cinturones GHA: una entrada por cinta (Blanca → Roja Av.). No reordenar: el progreso se guarda por posición. */
const MAPA = {
 "caidas": [
  [
   {
    "es": "Caída al frente",
    "ko": "Chong Bang Nak Bop"
   },
   {
    "es": "Caída hacia atrás",
    "ko": "Hu Bang Nak Bop"
   },
   {
    "es": "Rodada con dos manos",
    "ko": "Hae Yong Nak Bop"
   }
  ],
  [
   {
    "es": "De lado derecho",
    "ko": "Uh Shik Bang Nak Bop"
   },
   {
    "es": "De lado izquierdo",
    "ko": "Yhua Shik Bang Nak Bop"
   }
  ],
  [
   {
    "es": "Giro y caída atrás con una mano",
    "ko": "Pyong Shik Nak Bop"
   },
   {
    "es": "Giro al frente-1 Mano (Der.)",
    "ko": "Uh Hae Yeon Nak Bop"
   },
   {
    "es": "Giro al frente-1 Mano (Izq.)",
    "ko": "Yhua Hae Yeon Nak Bop"
   }
  ],
  [
   {
    "es": "Rueda de coche (Mano Der)",
    "ko": "Uh Pung Cha Nak Bop"
   },
   {
    "es": "Rueda de coche (Mano Izq)",
    "ko": "Yhua Pung Cha Nak Bop"
   }
  ],
  [
   {
    "es": "Giro con salto de longitud",
    "ko": "Wol Yang Nak Bop"
   },
   {
    "es": "Giro con salto de altura",
    "ko": "Go Yang Nak Bop"
   }
  ],
  [
   {
    "es": "Caída con giro en el aire (Der)",
    "ko": "Uh Kong Yang Nak Bop"
   },
   {
    "es": "Caída con giro en el aire (Izq)",
    "ko": "Yhua Kong Yang Nak Bop"
   }
  ],
  [
   {
    "es": "Rueda de coche, 1 Mano (Der)",
    "ko": "Uh Han Son Pung Cha Nak Bop"
   },
   {
    "es": "Rueda de coche, 1 Mano (Izq)",
    "ko": "Yhua Han Son Pung Cha Nak Bop"
   }
  ],
  [
   {
    "es": "Rueda de coche sin manos",
    "ko": "Kong Yung Pung Cha Nak Bop"
   }
  ],
  [
   {
    "es": "Redondilla Al Frente",
    "ko": "Sonyipko Ap Dolgi"
   }
  ],
  [
   {
    "es": "Mortal Al Frente",
    "ko": "Ap Kungyung Dolgi"
   }
  ]
 ],
 "golpes": [
  [
   {
    "es": "Golpe con el puño",
    "ko": "Chong Kwon"
   },
   {
    "es": "Golpe en línea",
    "ko": "Chu mok Chirigi"
   },
   {
    "es": "Golpe cruzado",
    "ko": "Pon Tay Chirigi"
   },
   {
    "titulo": "Combinación",
    "pasos": [
     "Golpe recto",
     "golpe cruzado"
    ]
   }
  ],
  [
   {
    "es": "Golpe con la palma",
    "ko": "Pyung Su Chirigi"
   },
   {
    "es": "Golpe con el martillo",
    "ko": "Yu Mok Chikgi"
   },
   {
    "titulo": "Combinación",
    "pasos": [
     "Golpe recto",
     "golpe cruzado",
     "golpe de palma",
     "golpe de martillo"
    ]
   }
  ],
  [
   {
    "es": "Golpe diagonal con el tajo",
    "ko": "An Sudo Chikgi"
   },
   {
    "es": "Golpe cruzado con el tajo",
    "ko": "Bakat Sudo Chikgi"
   },
   {
    "es": "Golpe de tajo hacia abajo",
    "ko": "Kamaterigi"
   },
   {
    "titulo": "Combinación",
    "pasos": [
     "Golpe recto",
     "golpe cruzado",
     "golpe diagonal con el tajo",
     "golpe cruzado con el tajo",
     "golpe de tajo abajo"
    ]
   }
  ],
  [
   {
    "es": "Golpe con el canto de la mano",
    "ko": "Yok Sudo Cho Negi"
   },
   {
    "es": "Golpe de revés",
    "ko": "Gak Kwon"
   },
   {
    "titulo": "Combinación",
    "pasos": [
     "Golpe recto",
     "golpe cruzado",
     "golpe con el canto de la mano",
     "golpe de revés"
    ]
   }
  ],
  [
   {
    "es": "Golpe de gancho",
    "ko": "Yuhk Kwon"
   },
   {
    "es": "Golpe con la muñeca",
    "ko": "Samagi Kwon"
   },
   {
    "titulo": "Combinación",
    "pasos": [
     "Golpes dobles a cada lado",
     "golpes cruzados",
     "golpe de gancho al hígado",
     "golpe de revés y gancho al rostro (izquierda)",
     "golpe de revés y gancho al rostro (derecha)"
    ]
   }
  ],
  [
   {
    "es": "Golpe con el nudillo",
    "ko": "In Yi Kwon"
   },
   {
    "es": "Golpe de lanza",
    "ko": "Kwan Su"
   },
   {
    "titulo": "Combinación 1",
    "pasos": [
     "Golpe recto",
     "golpe cruzado",
     "golpe de palma",
     "golpe de lanza"
    ]
   },
   {
    "titulo": "Combinación 2",
    "pasos": [
     "Golpe recto",
     "golpe cruzado",
     "golpe de martillo",
     "golpe de nudillo"
    ]
   }
  ],
  [
   {
    "es": "Golpe de revés girando",
    "ko": "Twi Tolia Chong Kwon"
   },
   {
    "es": "Golpe de tajo girando",
    "ko": "Twi Tolia Sudo"
   },
   {
    "titulo": "Combinación",
    "pasos": [
     "Golpe recto",
     "golpe cruzado",
     "golpe de canto de mano",
     "giro y golpe de revés",
     "giro y golpe de tajo horizontal"
    ]
   }
  ],
  [
   {
    "es": "Golpe con dos dedos",
    "ko": "Kawi Suki"
   },
   {
    "es": "Golpe a la garganta, Boca de tigre",
    "ko": "Ho Gu Chigi"
   },
   {
    "titulo": "Combinación",
    "pasos": [
     "Golpe recto",
     "golpe cruzado",
     "golpe de gancho al hígado",
     "golpe de gancho al rostro",
     "giro y golpe de revés",
     "golpe boca de tigre",
     "golpe con dos dedos"
    ]
   }
  ],
  [
   {
    "es": "Codazo al frente",
    "ko": "Ap Pal Kum Chigi"
   },
   {
    "es": "Codazo abajo",
    "ko": "Hadan Pal Kum Chigi"
   },
   {
    "es": "Codazo de lado",
    "ko": "Yop Pal kum Chigi"
   },
   {
    "titulo": "Combinación",
    "pasos": [
     "Golpe recto",
     "golpe cruzado",
     "codazo al frente",
     "codazo lateral",
     "codazo abajo"
    ]
   }
  ],
  [
   {
    "es": "Codazo circular",
    "ko": "Dolio Pal Kum Chikgi"
   },
   {
    "es": "Codazo atrás",
    "ko": "Dwi Pal Kum Chikgi"
   },
   {
    "es": "Codazo girando",
    "ko": "Dwi Dolio Pal Kum Chikgi"
   },
   {
    "titulo": "Combinación",
    "pasos": [
     "Golpe recto",
     "golpe cruzado",
     "codazo al frente",
     "codazo circular",
     "codazo atrás",
     "giro y codazo al esternón"
    ]
   }
  ]
 ],
 "rompimientos": [
  [
   {
    "es": "Golpe con el puño",
    "ko": "Chong Kwon"
   }
  ],
  [
   {
    "es": "Patada de frente",
    "ko": "Ap Chagi"
   }
  ],
  [
   {
    "es": "Patada descendente",
    "ko": "Dro Chikgi"
   }
  ],
  [
   {
    "es": "Giro y patada atrás",
    "ko": "Dwi Dora Chagi"
   }
  ],
  [
   {
    "es": "Patada de giro abajo",
    "ko": "Hadan Dolia Chagi"
   }
  ],
  [
   {
    "es": "Patada de frente en el aire",
    "ko": "I Dan Ap Chag"
   }
  ],
  [
   {
    "es": "Patada de 180°",
    "ko": "Dora Chagi"
   }
  ],
  [
   {
    "es": "Golpe con el filo de la mano abajo (Varias tablas)",
    "ko": "Kamaterigi"
   }
  ],
  [
   {
    "es": "Patada de lado en el aire",
    "ko": "I Dan Yop Chagi"
   }
  ],
  [
   {
    "es": "Golpe con el codo abajo (varias tablas)",
    "ko": "Hadan Pal Kum Chigi"
   }
  ]
 ],
 "defensa": [
  [
   {
    "num": 1,
    "grupo": "",
    "es": "AGARRE DE MUÑECA EN LÍNEA RECTA",
    "desc": "Golpe al punto de presión de la muñeca y golpe de tajo al cuello."
   },
   {
    "num": 2,
    "grupo": "",
    "es": "AGARRE DE LA MUÑECA EN FORMA CRUZADA",
    "desc": "Juntar las palmas y girarlo, patada al estomago y presión de cuchillo al codo, para inmovilizar con la rodilla en el omoplato."
   },
   {
    "num": 3,
    "grupo": "",
    "es": "AGARRE DE LOS CABELLOS",
    "desc": "Doble defensa alta, golpe a las orejas y agarramos del cuello para dar un rodillazo."
   },
   {
    "num": 4,
    "grupo": "",
    "es": "AGARRE DEL CUELLO",
    "desc": "Golpe de martillo a los antebrazos, empuje con las dos manos y dos patadas."
   },
   {
    "num": 5,
    "grupo": "",
    "es": "AGARRE DEL CINTO",
    "desc": "Golpe al dorso de la mano, patada abajo, rodillazo de frente y proyección."
   }
  ],
  [
   {
    "num": 6,
    "grupo": "",
    "es": "AGARRE DEL HOMBRO POR UN LADO",
    "desc": "Defensa alta con el brazo del lado que nos sujetan para liberarnos y agarramos el brazo del oponente, patada de lado a las costillas, giramos para golpear al hombro y finalizamos con una barrida."
   },
   {
    "num": 7,
    "grupo": "",
    "es": "AGARRANDO DE LA MANGA DE LA CHAQUETA",
    "desc": "Paso lateral y giramos la muñeca que nos agarra, para voltear al oponente y golpear a las costillas hacia arriba con el dorso y terminar con cuchillo al codo."
   },
   {
    "num": 8,
    "grupo": "",
    "es": "AGARRANDO DEL CUELLO DE LA CAMISA (CON UNA O DOS MANOS)",
    "desc": "Torcedura de la muñeca hacia afuera."
   },
   {
    "num": 9,
    "grupo": "",
    "es": "EMPUJE AL PECHO",
    "desc": "Defensa y desvío de la mano que empuja y para tomarla con mi mano libre y doblar los dedos hacia abajo y castigar e inmovilizar con la rodilla en el antebrazo."
   },
   {
    "num": 10,
    "grupo": "",
    "es": "EMPUJE ABAJO",
    "desc": "Defensa baja, golpe con el canto de la mano y luego torcer la muñeca adentro."
   }
  ],
  [
   {
    "num": 11,
    "grupo": "",
    "es": "AGARRANDO DE UNA MUÑECA CON DOS MANOS",
    "desc": "Golpe con el codo hacia arriba, golpe de martillo a la cara y torcer el cuello para tumbar."
   },
   {
    "num": 12,
    "grupo": "",
    "es": "AGARRE DE LAS DOS MUÑECAS CON LAS DOS MANOS",
    "desc": "Agarramos su muñeca y doblamos el codo hacia atrás."
   },
   {
    "num": 13,
    "grupo": "",
    "es": "TÉCNICAS CONTRA AGARRE DE LAS MUÑECAS POR LA ESPALDA",
    "desc": "Movimiento de respiración \"Dan Jon\" arriba y sujetamos la muñeca y lo lanzamos al frente."
   },
   {
    "num": 14,
    "grupo": "",
    "es": "TÉCNICAS CONTRA AGARRE DE LOS CODOS POR LA ESPALDA",
    "desc": "Atora el brazo en la coyuntura del codo y aplica presión con el filo del antebrazo al punto de presión del codo."
   },
   {
    "num": 15,
    "grupo": "",
    "es": "TÉCNICAS CONTRA AGARRE DE LOS HOMBROS POR LA ESPALDA",
    "desc": "Paso atrás y golpe con el codo al esternón, y luego con el puño a la barbilla, finaliza torciendo la muñeca afuera."
   }
  ],
  [
   {
    "num": 16,
    "grupo": "",
    "es": "LLAVE NELSON DEDOS ENCIMA",
    "desc": "Golpe con los tríceps a los bíceps del oponente dos codazos a la cara, patada atrás y patada de giro por abajo."
   },
   {
    "num": 17,
    "grupo": "",
    "es": "LLAVE NELSON DEDOS ENTRELAZADOS",
    "desc": "Golpe a la contra palma con el nudillo del dedo, agarramos el dedo medio y lo tumbamos doblando el brazo atrás."
   },
   {
    "num": 18,
    "grupo": "",
    "es": "ESTRANGULACION DE FRENTE",
    "desc": "Volteamos cuello para evitar la estrangulación, golpe a las costillas, escape del candado y tumbamos de la barbilla."
   },
   {
    "num": 19,
    "grupo": "",
    "es": "LLAVE CHINA - POR ATRÁS",
    "desc": "Encaja la barbilla, da un codazo al esternón, y sujetando del brazo y del hombro lo lanzamos con la cadera, finalizamos con palanca en figura 4."
   },
   {
    "num": 20,
    "grupo": "",
    "es": "CANDADO AL CUELLO POR UN LADO",
    "desc": "Punto de presión detrás de la rodilla y jalamos del cuello de la camisa dando un paso atrás, para tumbarlo boca arriba y finalizar con golpe de tajo al cuello."
   }
  ],
  [
   {
    "num": 21,
    "grupo": "TÉCNICAS DE DEFENSA PERSONAL CONTRA ATAQUES DE PUÑO",
    "es": "Defensa alta y barrida de pierna.",
    "desc": ""
   },
   {
    "num": 22,
    "grupo": "TÉCNICAS DE DEFENSA PERSONAL CONTRA ATAQUES DE PUÑO",
    "es": "Defensa alta y proyección en círculo interno.",
    "desc": ""
   },
   {
    "num": 23,
    "grupo": "TÉCNICAS DE DEFENSA PERSONAL CONTRA ATAQUES DE PUÑO",
    "es": "Defensa alta y cambio de defensa y proyección al frente.",
    "desc": ""
   },
   {
    "num": 24,
    "grupo": "TÉCNICAS DE DEFENSA PERSONAL CONTRA ATAQUES DE PIERNA (PATADA DE LADO)",
    "es": "Defensa en \"V\" y barrida de pierna de apoyo.",
    "desc": ""
   },
   {
    "num": 25,
    "grupo": "TÉCNICAS DE DEFENSA PERSONAL CONTRA ATAQUES DE PIERNA (PATADA DE LADO)",
    "es": "Defensa en cruz y enganche con tu pierna.",
    "desc": ""
   }
  ],
  [
   {
    "num": 26,
    "grupo": "ATAQUES CON CUCHILLO",
    "es": "EN LINEA RECTA",
    "desc": "torcedura de muñeca afuera."
   },
   {
    "num": 27,
    "grupo": "ATAQUES CON CUCHILLO",
    "es": "A LA CARA",
    "desc": "defensa alta, uppercut y figura 4."
   },
   {
    "num": 28,
    "grupo": "ATAQUES CON CUCHILLO",
    "es": "AL ESTOMAGO",
    "desc": "defensa abajo con las dos manos, patada de frente a las costillas, giro, encajar el cuchillo y tumbar."
   },
   {
    "num": 29,
    "grupo": "ATAQUES CON CUCHILLO",
    "es": "CUCHILLAZO VOLADO",
    "desc": "defensa alta, sujetar del cuello y proyectar."
   },
   {
    "num": 30,
    "grupo": "ATAQUES CON CUCHILLO",
    "es": "CUCHILLAZO DE REVÉS",
    "desc": "doble defensa, quebrar por el hombro y doblar el brazo atrás."
   }
  ],
  [
   {
    "num": 31,
    "grupo": "USANDO EL BASTÓN MEDIANO",
    "es": "TÉCNICAS DE IMPACTO",
    "desc": "golpe a las costillas y golpe detrás de la rodilla."
   },
   {
    "num": 32,
    "grupo": "USANDO EL BASTÓN MEDIANO",
    "es": "TÉCNICAS DE DEFENSA",
    "desc": "doble defensa alta y golpe con empuje."
   },
   {
    "num": 33,
    "grupo": "USANDO EL BASTÓN MEDIANO",
    "es": "TÉCNICAS DE IMPACTO CIRCULAR (SWING)",
    "desc": "golpe en \"X\" y patada en el aire de frente."
   },
   {
    "num": 34,
    "grupo": "USANDO EL BASTÓN MEDIANO",
    "es": "TÉCNICAS DE ENGANCHE",
    "desc": "defensa interna y candado al cuello."
   },
   {
    "num": 35,
    "grupo": "USANDO EL BASTÓN MEDIANO",
    "es": "TÉCNICAS DE PROYECCIÓN",
    "desc": "defensa alta y colocamos el bastón en la axila para proyectar."
   }
  ],
  [
   {
    "num": 36,
    "grupo": "TÉCNICAS SENTADO",
    "es": "AGARRE DE MUÑECA RECTA",
    "desc": "Golpe al p. p. de la rodilla, atrapa su pierna y tumba del talón y la espinilla."
   },
   {
    "num": 37,
    "grupo": "TÉCNICAS SENTADO",
    "es": "AGARRE DE MUÑECA RECTA",
    "desc": "Sujetamos del dorso de la palma y torcemos afuera."
   },
   {
    "num": 38,
    "grupo": "TÉCNICAS SENTADO",
    "es": "AGARRE DE MUÑECA CRUZADA",
    "desc": "Avanza al frente, giro y doblar el brazo atrás."
   },
   {
    "num": 39,
    "grupo": "TÉCNICAS SENTADO",
    "es": "AGARRE DEL CUELLO DE FRENTE",
    "desc": "Detiene el talón por fuera, y con el antebrazo castiga a la espinilla para tumbar."
   },
   {
    "num": 40,
    "grupo": "TÉCNICAS SENTADO",
    "es": "AGARRE DEL CUELLO DE LADO",
    "desc": "Detiene el talón por dentro y con el antebrazo presiona detrás de la rodilla para tumbar."
   }
  ],
  [
   {
    "num": 41,
    "grupo": "TÉCNICAS ACOSTADO",
    "es": "CON OPONENTE ENCIMA, ESTRANGULÁNDOTE",
    "desc": "Zafa con dos manos y golpea las orejas y tuerce el cuello."
   },
   {
    "num": 42,
    "grupo": "TÉCNICAS ACOSTADO",
    "es": "CON OPONENTE POR UN LADO ESTRANGULANDO",
    "desc": "Candado al cuello con las piernas y palanca al brazo."
   },
   {
    "num": 43,
    "grupo": "TÉCNICAS ACOSTADO",
    "es": "CON OPONENTE ATACANDO DE FRENTE",
    "desc": "Patada a los bajos y presión con las espinillas."
   },
   {
    "num": 44,
    "grupo": "TÉCNICAS ACOSTADO",
    "es": "CON OPONENTE ATACANDO EN ÁNGULO IZQUIERDO",
    "desc": "Tumbar atorando del talón y la espinilla."
   },
   {
    "num": 45,
    "grupo": "TÉCNICAS ACOSTADO",
    "es": "CON OPONENTE ATACANDO EN ÁNGULO DERECHO",
    "desc": "Patada circular y atora su pierna con el empeine y el talón."
   }
  ],
  [
   {
    "num": 46,
    "grupo": "TÉCNICAS AGRESIVAS DE TORCEDURA Y LLAVES",
    "es": "Torcedura de muñeca circular y final girándolo a boca abajo haciendo palanca con tu espinilla.",
    "desc": ""
   },
   {
    "num": 47,
    "grupo": "TÉCNICAS AGRESIVAS DE TORCEDURA Y LLAVES",
    "es": "Palanca al brazo y tumbar con figura 4 hacia atrás.",
    "desc": ""
   },
   {
    "num": 48,
    "grupo": "TÉCNICAS AGRESIVAS DE TORCEDURA Y LLAVES",
    "es": "Llave de tijera y sometimiento de frente.",
    "desc": ""
   },
   {
    "num": 49,
    "grupo": "TÉCNICAS AGRESIVAS DE TORCEDURA Y LLAVES",
    "es": "Castigo de muñeca al pecho, llave de martillo, llave de ganso, y proyección de frente.",
    "desc": ""
   },
   {
    "num": 50,
    "grupo": "TÉCNICAS AGRESIVAS DE TORCEDURA Y LLAVES",
    "es": "Lance rodando atrás.",
    "desc": ""
   }
  ]
 ],
 "formas": [
  [
   {
    "es": "Forma KI BON HYUNG #1",
    "pasos": [
     "Posición de ataque (Kung Gyok Yaze).",
     "Patada de frente (D).",
     "Golpe con el puño (D).",
     "Giro – Defensa – Golpe de tajo abajo.",
     "Patada creciente interna (D).",
     "(De lado) Defensa circular y golpe con la palma (I).",
     "(Frente) Agarras cuello (I).",
     "Golpe con el tajo interno.",
     "Agarramos chaqueta y jalamos hacia atrás (D).",
     "Posición de ataque (Kung Gyok Yaze)."
    ]
   }
  ],
  [
   {
    "es": "Forma KI BON HYUNG #2",
    "pasos": [
     "Posición de ataque (Kung Gyok Yaze).",
     "Patada de lado a la parte baja.",
     "Defensa baja en x – regreso.",
     "Giro por izquierda atrás.",
     "Defensa alta en x – regreso.",
     "Giro por derecha atrás.",
     "Defensa en x para cubrir el cuello.",
     "Golpeo de tajo a los lados.",
     "Agarramos de chaqueta y jalamos atrás.",
     "Posición de ataque (Kung Gyok Yaze)."
    ]
   }
  ],
  [
   {
    "es": "Forma KI BON HYUNG #3",
    "pasos": [
     "Posición de ataque (Kung Gyok Yaze).",
     "Patada creciente interna.",
     "Salto en posición de caballo.",
     "Defensas circulares con las dos manos.",
     "Concentración de energía.",
     "Empuje con las dos palmas a los lados.",
     "Preparación y doble defensa.",
     "Golpe de tajo abajo.",
     "Defensa y golpe hasta el suelo.",
     "Posición de ataque (Kung Gyok Yaze)."
    ]
   }
  ],
  [
   {
    "es": "Forma KI BON HYUNG #4",
    "pasos": [
     "Posición de ataque (Kung Gyok Yaze).",
     "Patada circular.",
     "Defensa interna con palma derecha.",
     "Giro por la izquierda.",
     "Defensa ext. con palma izq.",
     "Golpe con el puño.",
     "Doble giro por la derecha.",
     "Preparación y doble defensa.",
     "Golpe de tajo abajo.",
     "Posición de ataque (Kung Gyok Yaze)."
    ]
   }
  ],
  [
   {
    "es": "Forma KI BON HYUNG #5",
    "pasos": [
     "Posición de ataque (Kung Gyok Yaze).",
     "Patada de frente.",
     "Golpe con el codo-golpe de tajo- golpe de revés.",
     "Giro – defensa – golpe de tajo abajo.",
     "Patada creciente interna.",
     "Defensa interna con palma derecha.",
     "Giros bloqueando y golpe con el puño.",
     "Golpe de tajo.",
     "Paso atrás – kamaterigui.",
     "Defensa interna con palma derecha.",
     "Giros bloqueando y golpe con el puño.",
     "Golpe de tajo.",
     "Paso atrás – kamaterigui.",
     "Patada de giro abajo hadan dolia chagi.",
     "Posición de ataque (Kung Gyok Yaze)."
    ]
   }
  ],
  [
   {
    "es": "Forma SAM SUNG POOMSE #6",
    "pasos": [
     "Posición de ataque (Kung Gyok Yaze).",
     "Forma #1 completa.",
     "Extensión de brazos con defensa alta y baja.",
     "Paso derecho para adoptar la misma posición defensa baja y alta con otra mano.",
     "Patada creciente externa (D).",
     "Forma #3.",
     "Patada de frente, patada de frente en el aire. Golpe con el codo-golpe de tajo- golpe de revés.",
     "Giro – defensa – golpe de tajo abajo.",
     "Patada creciente interna – patada de tornado.",
     "Defensa interna con palma derecha.",
     "Giros bloqueando y golpe con el puño.",
     "Golpe de tajo.",
     "Paso atrás – kamaterigui.",
     "Patada de giro abajo hadan dolia chagi.",
     "Posición de ataque (Kung Gyok Yaze)."
    ]
   }
  ],
  [
   {
    "es": "Forma HWA YONG SUL #7",
    "pasos": [
     "Posición de guardia.",
     "Patada de frente derecha.",
     "Defensa circular izquierda, golpe derecho.",
     "Defensa circular derecha, golpe izquierdo.",
     "Golpe de tajo derecho.",
     "Patada creciente interna con la izquierda.",
     "Giro y codazo derecho.",
     "Giro al frente y codazo izquierdo.",
     "Patada de lado.",
     "Golpe con el tajo a tu lado izquierdo y golpe con el codo.",
     "De frente mano derecha abajo y kamaterigui con pie derecho arriba en la rodilla izquierda.",
     "Giro y posición de guardia.",
     "Patada circular derecha.",
     "Patada de 180 grados izquierda.",
     "Golpe con el canto de la mano derecho.",
     "Giro y golpe de tajo izquierdo.",
     "Defensa circular izquierda y golpe derecho.",
     "Patada de frente, patada circular en el aire, patada de 360 grados.",
     "Giro al frente, giro izquierda, giro derecha, giro atrás.",
     "Posición de tigre y dragón."
    ]
   }
  ],
  [
   {
    "es": "Forma CHUNG SAN DO KWAN POOMSE #8",
    "pasos": [
     "Charyut.",
     "Posición de respiración de abajo hacia arriba, cruzar los brazos y bajan con Kiab.",
     "Posición inclinada de caballo mano izq. arriba y der. abajo.",
     "Pie der. Al frente En 45° y defensa externa, Paso izq. defensa media interna y golpe con mano derecha.",
     "Posición inclinada de caballo mano der. arriba e izq. abajo.",
     "Pie izq. Al frente En 45° y defensa externa, Paso der. defensa media interna y golpe con mano izquierda.",
     "Giro, y golpe con el tajo horizontal derecho en posición de caballo.",
     "Cruzamos piernas para avanzar y patada de lado.",
     "Vuelves a cruzar piernas y golpe con la muñeca de abajo hacia arriba.",
     "Paso atrás cruzando los pies y defensa baja con mano der. Y la mano libre con la palma hacia arriba.",
     "Giro y golpe con el tajo derecho. Patada de frente derecha y golpe con el puño izquierdo.",
     "Giro y golpe con el tajo derecho. Patada de frente derecha y golpe con el puño izquierdo.",
     "Posición inclinada de caballo mano izq. Arriba y der. Abajo.",
     "Posición de defensa arriba y abajo con pie derecho sobre la rodilla izquierda.",
     "Defensa externa derecha y agarre para golpear con el codo dando un paso al frente 45°.",
     "Posición inclinada de caballo mano der. Arriba e izq. Abajo.",
     "Posición de defensa arriba y abajo con pie izquierdo sobre la rodilla derecha.",
     "Defensa externa izquierda y agarre para golpear con el codo dando un paso al frente 45°.",
     "Salto y posición de caballo con las manos extendidas hacia abajo.",
     "Pies juntos juntando la palma y el dorso de la mano y dirigiéndolas hacia abajo sin separar.",
     "Charyut."
    ]
   }
  ],
  [
   {
    "es": "Chakus SAN CHOL GWON POOMSE #9",
    "pasos": [
     "Posición de caballo, chakus en horizontal.",
     "Golpe hacia abajo.",
     "Golpe recto.",
     "Golpe en diagonal.",
     "Giro y golpe horizontal atrás.",
     "Golpe diagonal, golpe con las rodillas.",
     "Salto, giro en el aire y golpe horizontal atrás.",
     "Golpe diagonal, golpe con las rodillas saltando.",
     "Golpe diagonal con rodilla y patada de frente.",
     "Golpe diagonal y patada de reves.",
     "Media vuelta.",
     "Giro al frente.",
     "Patada de frente en el aire.",
     "Patada de giro por abajo.",
     "Media vuelta.",
     "Patada de tornado.",
     "Cambio de guardia y patada exterior en el aire.",
     "4 cambios de mano y guardias.",
     "Giros de los chakus en horizontal y vertical.",
     "Posición de caballo, chakus en horizontal."
    ]
   }
  ],
  [
   {
    "es": "Cuchillo DAN GUM POOMSE #10",
    "pasos": [
     "Posición de atención.",
     "Respiración desde la cintura y hacia el frente.",
     "Posición de guardia.",
     "Punzadura recta a la garganta con paso hacia el frente",
     "Movimiento circular abajo y corte por detrás del talón.",
     "Giro por la espalda, te hincas, estocada al estómago y regreso.",
     "Cambio cuchillo sujetándolo de revés, patada de frente, ataque desde arriba a la cabeza.",
     "Pies juntos y cambias la guardia a lado izquierdo, y movimiento para cambio de filo.",
     "Paso adelante con derecha y corta horizontal a la garganta.",
     "Pies juntos y cambias la guardia a lado izquierdo, y movimiento para cambio de filo.",
     "Clavar cuchillo en el pecho y con dos manos cortar hacia abajo.",
     "Volteamos atrás y levantamos la rodilla derecha, caes al frente y golpeas con el mango del cuchillo.",
     "Cruzo pies para patada de lado y ataque a la cabeza con cuchillo a dos manos.",
     "Giro por la espalda con movimiento para cambio de filo, corte horizontal a la garganta.",
     "Giro, te hincas y ataque horizontal al estómago.",
     "Cruzar el pie por atrás y enterrar cuchillo por debajo de la mandíbula.",
     "Paso izquierdo al frente, posición extendida, respiración y quedamos con cuchillo al pecho.",
     "Pies junto, paso lateral derecho y encajar cuchillo de lado.",
     "Giro por la espalda, degollar y corte en diagonal hacia arriba.",
     "Patada de frente y patada de frente en el aire, corte en diagonal hacia arriba.",
     "Media vuelta y corte en diagonal hacia abajo y guardia con cuchillo atrás, filo abajo.",
     "Enterrar cuchillo al pecho y corte con ambas manos hasta abajo.",
     "Regresar a posición de atención."
    ]
   }
  ]
 ],
 "respiracion": [
  [
   {
    "es": "RESPIRACIÓN BÁSICA",
    "ko": "기 집 단 전 \"KI SHIM DAN YON\"",
    "intro": "Se inicia en posición de caballo y con las manos cerradas en la cintura, al comenzar el ejercicio abrimos las manos y con un grito fuerte \"kiab\" hacemos el movimiento de los brazos en coordinación con el resto del cuerpo y nuestra respiración. En estos ejercicios, la relación de entrada y salida de aire esta señalada con los números.",
    "pasos": [
     "Respiración con movimiento arriba (1:2)",
     "Respiración con movimiento a los costados (2:1)",
     "Respiración con movimiento horizontal de afuera hacia adentro (1:1)",
     "Respiración con movimiento de atrás hacia el frente (0:0)",
     "Respiración con movimiento de abajo hacia arriba (1:2)"
    ]
   }
  ],
  [
   {
    "es": "RESPIRACIÓN BÁSICA",
    "ko": "기 집 단 전 \"KI SHIM DAN YON\"",
    "intro": "Se inicia en posición de caballo y con las manos cerradas en la cintura, al comenzar el ejercicio abrimos las manos y con un grito fuerte \"kiab\" hacemos el movimiento de los brazos en coordinación con el resto del cuerpo y nuestra respiración. En estos ejercicios, la relación de entrada y salida de aire esta señalada con los números.",
    "pasos": [
     "Respiración con movimiento arriba (1:2)",
     "Respiración con movimiento a los costados (2:1)",
     "Respiración con movimiento horizontal de afuera hacia adentro (1:1)",
     "Respiración con movimiento de atrás hacia el frente (0:0)",
     "Respiración con movimiento de abajo hacia arriba (1:2)"
    ]
   }
  ],
  [
   {
    "es": "RESPIRACIÓN BÁSICA",
    "ko": "기 집 단 전 \"KI SHIM DAN YON\"",
    "intro": "Se inicia en posición de caballo y con las manos cerradas en la cintura, al comenzar el ejercicio abrimos las manos y con un grito fuerte \"kiab\" hacemos el movimiento de los brazos en coordinación con el resto del cuerpo y nuestra respiración. En estos ejercicios, la relación de entrada y salida de aire esta señalada con los números.",
    "pasos": [
     "Respiración con movimiento arriba (1:2)",
     "Respiración con movimiento a los costados (2:1)",
     "Respiración con movimiento horizontal de afuera hacia adentro (1:1)",
     "Respiración con movimiento de atrás hacia el frente (0:0)",
     "Respiración con movimiento de abajo hacia arriba (1:2)"
    ]
   }
  ],
  [
   {
    "es": "RESPIRACIÓN BÁSICA",
    "ko": "기 집 단 전 \"KI SHIM DAN YON\"",
    "intro": "Se inicia en posición de caballo y con las manos cerradas en la cintura, al comenzar el ejercicio abrimos las manos y con un grito fuerte \"kiab\" hacemos el movimiento de los brazos en coordinación con el resto del cuerpo y nuestra respiración. En estos ejercicios, la relación de entrada y salida de aire esta señalada con los números.",
    "pasos": [
     "Respiración con movimiento arriba (1:2)",
     "Respiración con movimiento a los costados (2:1)",
     "Respiración con movimiento horizontal de afuera hacia adentro (1:1)",
     "Respiración con movimiento de atrás hacia el frente (0:0)",
     "Respiración con movimiento de abajo hacia arriba (1:2)"
    ]
   }
  ],
  [
   {
    "es": "RESPIRACIÓN ESPECIAL",
    "ko": "단 전 법 \"DAN YON BOP\"",
    "intro": "Se inicia en posición de caballo y con las manos cerradas en la cintura, al comenzar el ejercicio abrimos las manos y con un grito fuerte \"kiab\" hacemos el movimiento de los brazos hacia abajo como si levantáramos del suelo una gran piedra.",
    "pasos": [
     "Respiración con movimiento arriba, pero llevamos hasta atrás y lanzamos al frente",
     "Posición de brazos en diagonal atrás",
     "Cruzamos brazos y giramos cuerpo 2 veces",
     "Posición de caballo y brazos extendidos",
     "Movimiento de los brazos de abajo hacia arriba por los costados, al centro y chunbi"
    ]
   }
  ],
  [
   {
    "es": "RESPIRACIÓN ESPECIAL",
    "ko": "단 전 법 \"DAN YON BOP\"",
    "intro": "Se inicia en posición de caballo y con las manos cerradas en la cintura, al comenzar el ejercicio abrimos las manos y con un grito fuerte \"kiab\" hacemos el movimiento de los brazos hacia abajo como si levantáramos del suelo una gran piedra.",
    "pasos": [
     "Respiración con movimiento arriba, pero llevamos hasta atrás y lanzamos al frente",
     "Posición de brazos en diagonal atrás",
     "Cruzamos brazos y giramos cuerpo 2 veces",
     "Posición de caballo y brazos extendidos",
     "Movimiento de los brazos de abajo hacia arriba por los costados, al centro y chunbi"
    ]
   }
  ],
  [
   {
    "es": "RESPIRACIÓN ESPECIAL",
    "ko": "단 전 법 \"DAN YON BOP\"",
    "intro": "Se inicia en posición de caballo y con las manos cerradas en la cintura, al comenzar el ejercicio abrimos las manos y con un grito fuerte \"kiab\" hacemos el movimiento de los brazos hacia abajo como si levantáramos del suelo una gran piedra.",
    "pasos": [
     "Respiración con movimiento arriba, pero llevamos hasta atrás y lanzamos al frente",
     "Posición de brazos en diagonal atrás",
     "Cruzamos brazos y giramos cuerpo 2 veces",
     "Posición de caballo y brazos extendidos",
     "Movimiento de los brazos de abajo hacia arriba por los costados, al centro y chunbi"
    ]
   }
  ],
  [
   {
    "es": "RESPIRACIÓN AVANZADA",
    "ko": "단 전 호 흡 \"DAN YON HO HUP\"",
    "intro": "Se inicia con las manos bien abiertas a la altura de la cintura se toma aire por la nariz por cinco segundos, al iniciar cada uno de los distintos movimientos extendiendo los brazos, se mantiene la respiración con el cuerpo tensionado, luego al regreso se espira el aire por la boca durante diez segundos, hasta llegar a la posición inicial o la siguiente.",
    "pasos": [
     "APURO: Respiración con movimiento al frente.",
     "WIRO: Respiración con movimiento hacia arriba.",
     "MITURO: Respiración con movimiento de arriba hacia abajo.",
     "AN YUPURO: Respiración con movimiento horizontal.",
     "YUPURO: Respiración con movimiento de una lado al otro."
    ]
   }
  ],
  [
   {
    "es": "RESPIRACIÓN AVANZADA",
    "ko": "단 전 호 흡 \"DAN YON HO HUP\"",
    "intro": "Se inicia con las manos bien abiertas a la altura de la cintura se toma aire por la nariz por cinco segundos, al iniciar cada uno de los distintos movimientos extendiendo los brazos, se mantiene la respiración con el cuerpo tensionado, luego al regreso se espira el aire por la boca durante diez segundos, hasta llegar a la posición inicial o la siguiente.",
    "pasos": [
     "APURO: Respiración con movimiento al frente.",
     "WIRO: Respiración con movimiento hacia arriba.",
     "MITURO: Respiración con movimiento de arriba hacia abajo.",
     "AN YUPURO: Respiración con movimiento horizontal.",
     "YUPURO: Respiración con movimiento de una lado al otro."
    ]
   }
  ],
  [
   {
    "es": "RESPIRACIÓN AVANZADA",
    "ko": "단 전 호 흡 \"DAN YON HO HUP\"",
    "intro": "Se inicia con las manos bien abiertas a la altura de la cintura se toma aire por la nariz por cinco segundos, al iniciar cada uno de los distintos movimientos extendiendo los brazos, se mantiene la respiración con el cuerpo tensionado, luego al regreso se espira el aire por la boca durante diez segundos, hasta llegar a la posición inicial o la siguiente.",
    "pasos": [
     "APURO: Respiración con movimiento al frente.",
     "WIRO: Respiración con movimiento hacia arriba.",
     "MITURO: Respiración con movimiento de arriba hacia abajo.",
     "AN YUPURO: Respiración con movimiento horizontal.",
     "YUPURO: Respiración con movimiento de una lado al otro."
    ]
   }
  ]
 ]
};
