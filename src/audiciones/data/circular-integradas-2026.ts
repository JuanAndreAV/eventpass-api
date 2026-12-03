// Criterios por agrupación e instrumento de la circular «AUDICIONES AI V 2.0 081126»,
// transcritos en el prototipo de coordinación académica. Se copian a la
// convocatoria al crearla (audiciones.circular); después se editan allí.
import type { Circular } from '../motor/audicion-motor';

export const CIRCULAR_INTEGRADAS_2026: Circular = {
 "OSI": {
  "id": "OSI",
  "name": "Orquesta Sinfónica Inicial",
  "ingreso": "Estar en el segundo año de nivel básico o pertenecer a la pre-orquesta o pre-banda de su Escuela, (Nivel básico y medio).",
  "plazas": "Se requieren plazas para todos los instrumentos.",
  "repertorio": null,
  "nota": null,
  "weights": {
   "tecnica": 40,
   "lectura": 30,
   "obra": 20,
   "extractos": 10
  },
  "gate": 5,
  "instruments": [
   {
    "id": "flauta",
    "name": "Flauta",
    "note": "Aspirantes que tengan proceso con el píccolo, pueden presentar su audición con este instrumento.",
    "tokens": [
     "flauta"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "OSI|flauta|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas hasta con tres alteraciones, con su arpegio. (C, F, G y Bb)"
      ]
     },
     {
      "key": "OSI|flauta|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSI|flauta|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección."
      ]
     },
     {
      "key": "OSI|flauta|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "oboe",
    "name": "Oboe",
    "note": "«Se sugiere para la lectura a primera vista ejercicios de los métodos de estudio acordes a su nivel»",
    "tokens": [
     "oboe"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "OSI|oboe|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores hasta dos alteraciones y su respectivo arpegio."
      ]
     },
     {
      "key": "OSI|oboe|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSI|oboe|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección."
      ]
     },
     {
      "key": "OSI|oboe|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "clarinete",
    "name": "Clarinete",
    "note": "",
    "tokens": [
     "clarinete"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "OSI|clarinete|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas de Sol, Re y La con su respectivo arpegio.",
       "Escala de Do mayor a 2 octavas."
      ]
     },
     {
      "key": "OSI|clarinete|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSI|clarinete|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección."
      ]
     },
     {
      "key": "OSI|clarinete|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista.."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "saxofones",
    "name": "Saxofones",
    "note": "",
    "tokens": [
     "saxofón"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "OSI|saxofones|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores hasta con 4 alteraciones (#) en todo el registro del instrumento y arpegio."
      ]
     },
     {
      "key": "OSI|saxofones|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSI|saxofones|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección."
      ]
     },
     {
      "key": "OSI|saxofones|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "fagot",
    "name": "Fagot",
    "note": "",
    "tokens": [
     "fagot"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "OSI|fagot|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores hasta con 3 alteraciones a dos octavas."
      ]
     },
     {
      "key": "OSI|fagot|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": [
       "Registro hasta Sol agudo."
      ]
     },
     {
      "key": "OSI|fagot|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": null
     },
     {
      "key": "OSI|fagot|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "corno-frances",
    "name": "Corno Francés",
    "note": "",
    "tokens": [
     "corno francés"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "OSI|corno-frances|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas y arpegios Mayores de Fa, La, Sib, Sol y Re a una octava y la de Do mayor en dos octavas, preferiblemente en blancas.",
       "Escalas menores de Re, La, Sol a una octava."
      ]
     },
     {
      "key": "OSI|corno-frances|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": [
       "Manejo del registro hasta 5° armónico en Corno en Fa o 3° en Corno en Sib."
      ]
     },
     {
      "key": "OSI|corno-frances|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de elección libre (que estén trabajando en la clase de instrumento y en donde se pueda evidenciar buen sonido, articulación y control del ritmo)."
      ]
     },
     {
      "key": "OSI|corno-frances|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "trompeta",
    "name": "Trompeta",
    "note": "",
    "tokens": [
     "trompeta"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "OSI|trompeta|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas Mayores hasta cuatro alteraciones"
      ]
     },
     {
      "key": "OSI|trompeta|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": [
       "Manejo de registro hasta el 5.° armónico"
      ]
     },
     {
      "key": "OSI|trompeta|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de elección libre."
      ]
     },
     {
      "key": "OSI|trompeta|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "trombon",
    "name": "Trombón",
    "note": "",
    "tokens": [
     "trombón"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "OSI|trombon|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas y arpegios de Re, Sib, Sol, La y Do mayores 1 octava."
      ]
     },
     {
      "key": "OSI|trombon|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": [
       "Reconocer y ejecutar con el instrumento los primeros 5 armónicos de cada posición del trombón."
      ]
     },
     {
      "key": "OSI|trombon|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de elección libre (que haya o estén trabajando en su instrumento)."
      ]
     },
     {
      "key": "OSI|trombon|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "baritono-y-tuba",
    "name": "Barítono y tuba",
    "note": "",
    "tokens": [
     "barítono",
     "tuba"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "OSI|baritono-y-tuba|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas y arpegios de Re, Sib, Sol, La y Do mayores 1 octava."
      ]
     },
     {
      "key": "OSI|baritono-y-tuba|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": [
       "Reconocer y ejecutar con el instrumento los primeros 5 armónicos de cada posición del barítono y la tuba."
      ]
     },
     {
      "key": "OSI|baritono-y-tuba|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de elección libre (que haya o estén trabajando en su instrumento)."
      ]
     },
     {
      "key": "OSI|baritono-y-tuba|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "violin",
    "name": "Violín",
    "note": "",
    "tokens": [
     "violín"
    ],
    "areas": [
     "cuerdas altas"
    ],
    "blocks": [
     {
      "key": "OSI|violin|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores y menores de Re y Sol a dos octavas, con sus respectivos arpegios, incluyendo cambios de posición y en figuración de negras con articulación suelta."
      ]
     },
     {
      "key": "OSI|violin|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSI|violin|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección. Como referencia de nivel técnico, se establece el Concierto para violín en si menor, de Oskar Rieding. La obra seleccionada deberá corresponder a este nivel de dificultad o a uno similar."
      ]
     },
     {
      "key": "OSI|violin|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista, correspondiente a obras que se abordarán posteriormente en la agrupación."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "viola",
    "name": "Viola",
    "note": "",
    "tokens": [
     "viola"
    ],
    "areas": [
     "cuerdas altas"
    ],
    "blocks": [
     {
      "key": "OSI|viola|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas de Do mayor y menor, y Re mayor y menor, a dos octavas en primera posición. Escala de Sol mayor a dos octavas, con cambio de posición entre primera y tercera posición.",
       "Arpegios mayores y menores correspondientes a las escalas anteriores."
      ]
     },
     {
      "key": "OSI|viola|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSI|viola|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección, preferiblemente del repertorio que se esté trabajando en las clases de instrumento, con el aval de la o él artista formador(a)."
      ]
     },
     {
      "key": "OSI|viola|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista, correspondiente a obras que se abordarán posteriormente en la agrupación."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "violonchelo",
    "name": "Cello",
    "note": "",
    "tokens": [
     "violonchelo"
    ],
    "areas": [
     "cuerdas bajas"
    ],
    "blocks": [
     {
      "key": "OSI|violonchelo|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Selección e interpretación de dos escalas a dos octavas, a libre elección del aspirante, que incluya como mínimo tres alteraciones: una en tonalidad mayor y otra en tonalidad menor, con sus respectivos arpegios mayores y menores. Las escalas deberán incluir extensiones, cambios de posición y ligaduras de dos o tres sonidos."
      ]
     },
     {
      "key": "OSI|violonchelo|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSI|violonchelo|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección, preferiblemente del repertorio que se esté trabajando en las clases con el o la artista formadora de instrumentos. La selección deberá permitir evidenciar el manejo de los elementos técnicos abordados en las escalas."
      ]
     },
     {
      "key": "OSI|violonchelo|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista, correspondiente a obras que se abordarán posteriormente en la agrupación."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "contrabajo",
    "name": "Contrabajo",
    "note": "",
    "tokens": [
     "contrabajo"
    ],
    "areas": [
     "cuerdas bajas"
    ],
    "blocks": [
     {
      "key": "OSI|contrabajo|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas de Re mayor, Sol mayor, Do mayor y Fa mayor, a una octava, con sus respectivos arpegios y tonalidades menores paralelas. La escala de Re mayor deberá ejecutarse con la digitación correspondiente dentro de la octava."
      ]
     },
     {
      "key": "OSI|contrabajo|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": [
       "Conocimiento y manejo de las posiciones desde media posición hasta cuarta posición."
      ]
     },
     {
      "key": "OSI|contrabajo|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección, preferiblemente del repertorio trabajado previamente en clase con el o la artista formador(a) del instrumento."
      ]
     },
     {
      "key": "OSI|contrabajo|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "redoblante",
    "name": "Redoblante",
    "note": "",
    "tokens": [
     "redoblante"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "OSI|redoblante|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Estudio de redoblante a elección libre."
      ]
     }
    ],
    "perc": true
   },
   {
    "id": "teclados-de-percusion-xilofono-glockenspiel",
    "name": "Teclados de percusión (xilófono / glockenspiel)",
    "note": "",
    "tokens": [
     "teclados de percusión"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "OSI|teclados-de-percusion-xilofono-glockenspiel|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Saber mínimo 3 escalas mayores con 3 alteraciones e interpretar una melodía básica en xilófono."
      ]
     }
    ],
    "perc": true
   },
   {
    "id": "timbales-sinfonicos",
    "name": "Timbales sinfónicos",
    "note": "",
    "tokens": [
     "timbales"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "OSI|timbales-sinfonicos|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Ejercicio para dos timbales."
      ]
     }
    ],
    "perc": true
   },
   {
    "id": "bateria-y-percusion-tradicional-latina",
    "name": "Batería y percusión tradicional / latina",
    "note": "",
    "tokens": [
     "batería y percusión"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "OSI|bateria-y-percusion-tradicional-latina|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Conocer ritmos de cumbia, porro, pasillo, bambuco en instrumentos tradicionales.",
       "Conocer patrones básicos de rock en batería."
      ]
     }
    ],
    "perc": true
   }
  ],
  "groupBlocks": [
   {
    "key": "OSI|perc|obra",
    "label": "Obra o estudio",
    "cat": "obra",
    "items": [
     "Obra o estudio de elección libre."
    ]
   },
   {
    "key": "OSI|perc|lectura",
    "label": "Lectura a primera vista",
    "cat": "lectura",
    "items": [
     "Fragmento corto de lectura a primera vista."
    ]
   }
  ]
 },
 "OSINT": {
  "id": "OSINT",
  "name": "Orquesta Sinfónica Intermedia",
  "ingreso": "Estar en el segundo año del nivel medio o en la agrupación principal de su Escuela (Nivel Medio-Avanzado).",
  "plazas": "Se requieren plazas para todos los instrumentos",
  "repertorio": null,
  "nota": null,
  "weights": {
   "tecnica": 40,
   "lectura": 30,
   "obra": 20,
   "extractos": 10
  },
  "gate": 5,
  "instruments": [
   {
    "id": "flauta",
    "name": "Flauta",
    "note": "",
    "tokens": [
     "flauta"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "OSINT|flauta|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas de Bb y Gm, Ab y Fm con el formato Altès, en dos octavas."
      ]
     },
     {
      "key": "OSINT|flauta|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSINT|flauta|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": null
     },
     {
      "key": "OSINT|flauta|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "OSINT|flauta|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": [
       "Obra obligatoria: Drouet 25 estudios n.º 2."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "oboe",
    "name": "Oboe",
    "note": "",
    "tokens": [
     "oboe"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "OSINT|oboe|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores y menores naturales hasta 4 alteraciones y su respectivo arpegio."
      ]
     },
     {
      "key": "OSINT|oboe|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSINT|oboe|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o pieza de libre elección."
      ]
     },
     {
      "key": "OSINT|oboe|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "OSINT|oboe|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "clarinete",
    "name": "Clarinete",
    "note": "",
    "tokens": [
     "clarinete"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "OSINT|clarinete|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Dos escalas, hasta 4 alteraciones, contrastantes en modo y tempo a dos octavas."
      ]
     },
     {
      "key": "OSINT|clarinete|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSINT|clarinete|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección."
      ]
     },
     {
      "key": "OSINT|clarinete|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "OSINT|clarinete|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": [
       "Márquez, Danzón n.º 2: Parte de clarinete 1. Desde el inicio hasta el compás 19",
       "Márquez, Danzón n.º 2: Parte de clarinete 2. Del compás 34 hasta 48"
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "saxofon",
    "name": "Saxofón",
    "note": "",
    "tokens": [
     "saxofón"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "OSINT|saxofon|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Todas las escalas mayores y menores con sus arpegios (registro completo)."
      ]
     },
     {
      "key": "OSINT|saxofon|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSINT|saxofon|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra de libre elección."
      ]
     },
     {
      "key": "OSINT|saxofon|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "OSINT|saxofon|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "fagot",
    "name": "Fagot",
    "note": "",
    "tokens": [
     "fagot"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "OSINT|fagot|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas: Re, Sib, Mib, La, mayores dos octavas."
      ]
     },
     {
      "key": "OSINT|fagot|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSINT|fagot|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección."
      ]
     },
     {
      "key": "OSINT|fagot|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista"
      ]
     },
     {
      "key": "OSINT|fagot|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "corno-frances",
    "name": "Corno Francés",
    "note": "",
    "tokens": [
     "corno francés"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "OSINT|corno-frances|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas y arpegios Mayores hasta con cuatro alteraciones, en una o dos octavas en negras (tónica) y corcheas (notas restantes)."
      ]
     },
     {
      "key": "OSINT|corno-frances|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": [
       "Manejo del registro hasta Fa agudo (5° armónico en Corno en Sib / 5.ª línea del pentagrama).",
       "Dominio de figuras rítmicas complejas tales como: síncopas, tresillos, grupos diferentes de semicorcheas, entre otros."
      ]
     },
     {
      "key": "OSINT|corno-frances|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección (que haya o estén trabajando con él o la Artista Formadora de instrumento y en el que se pueda evidenciar un buen sonido, articulación y control del ritmo y figuras rítmicas con cierta complejidad tales como: síncopas, tresillos, grupos diferentes de semicorcheas, entre otros."
      ]
     },
     {
      "key": "OSINT|corno-frances|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "OSINT|corno-frances|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "trompeta",
    "name": "Trompeta",
    "note": "",
    "tokens": [
     "trompeta"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "OSINT|trompeta|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores y menores hasta 5 alteraciones"
      ]
     },
     {
      "key": "OSINT|trompeta|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": [
       "Manejo del registro hasta el 6.° armónico"
      ]
     },
     {
      "key": "OSINT|trompeta|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección."
      ]
     },
     {
      "key": "OSINT|trompeta|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento a primera vista"
      ]
     },
     {
      "key": "OSINT|trompeta|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "trombon",
    "name": "Trombón",
    "note": "",
    "tokens": [
     "trombón"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "OSINT|trombon|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores naturales y sus relativos menores en el instrumento con sus respectivos arpegios."
      ]
     },
     {
      "key": "OSINT|trombon|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": [
       "Reconocer y ejecutar con el instrumento los primeros 6 armónicos de cada posición del trombón."
      ]
     },
     {
      "key": "OSINT|trombon|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección."
      ]
     },
     {
      "key": "OSINT|trombon|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": null
     },
     {
      "key": "OSINT|trombon|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "baritono-y-tuba",
    "name": "Barítono y tuba",
    "note": "",
    "tokens": [
     "barítono",
     "tuba"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "OSINT|baritono-y-tuba|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores naturales y sus relativos menores en el instrumento con sus respectivos arpegios."
      ]
     },
     {
      "key": "OSINT|baritono-y-tuba|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": [
       "Reconocer y ejecutar con el instrumento los primeros 6 armónicos de cada posición del barítono y la tuba."
      ]
     },
     {
      "key": "OSINT|baritono-y-tuba|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección."
      ]
     },
     {
      "key": "OSINT|baritono-y-tuba|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": null
     },
     {
      "key": "OSINT|baritono-y-tuba|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "violin",
    "name": "Violín",
    "note": "",
    "tokens": [
     "violín"
    ],
    "areas": [
     "cuerdas altas"
    ],
    "blocks": [
     {
      "key": "OSINT|violin|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escala de La mayor y menor, incluyendo las formas melódica y armónica, con sus respectivos arpegios mayores, menores, de cuarta, de sexta y de dominante, en figuración de corcheas ligadas de a dos.",
       "Arpegios de La mayores y menores a tres octavas."
      ],
      "correction": "Ajuste a la última actualización de la convocatoria: solo escalas y arpegios de La (sin Sol). Se conserva \"arpegios de La mayores y menores a tres octavas\"; confirmar con la Dirección."
     },
     {
      "key": "OSINT|violin|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSINT|violin|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra de libre elección, preferiblemente del repertorio trabajado previamente con el o la artista formador(a) del instrumento.",
       "Como referencia de nivel, se establece el Concierto en la menor, de Antonio Vivaldi. La obra seleccionada deberá contar con el aval del o la artista formador(a) y corresponder a un nivel de dificultad similar."
      ]
     },
     {
      "key": "OSINT|violin|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "OSINT|violin|extractos",
      "label": "Pasajes orquestales",
      "cat": "extractos",
      "items": [
       "Pasaje orquestal seleccionado por la Dirección de la Agrupación Integrada y los talleristas, para su lectura e interpretación a primera vista durante la audición."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "viola",
    "name": "Viola",
    "note": "",
    "tokens": [
     "viola"
    ],
    "areas": [
     "cuerdas altas"
    ],
    "blocks": [
     {
      "key": "OSINT|viola|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Preparar dos de las siguientes escalas:",
       "Escalas de Sol mayor y menor a dos octavas, con tercera posición fija.",
       "Escala de Do mayor a tres octavas.",
       "Escalas de Fa mayor y menor a dos octavas, con tercera posición fija.",
       "Arpegios mayores y menores correspondientes a las escalas seleccionadas."
      ]
     },
     {
      "key": "OSINT|viola|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSINT|viola|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obras o estudios de libre elección, preferiblemente del repertorio trabajado previamente en las clases de instrumento, con el aval de la o el artista formador(a)."
      ]
     },
     {
      "key": "OSINT|viola|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista de un fragmento musical en clave de Sol."
      ]
     },
     {
      "key": "OSINT|viola|extractos",
      "label": "Pasajes orquestales",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "violonchelo",
    "name": "Cello",
    "note": "",
    "tokens": [
     "violonchelo"
    ],
    "areas": [
     "cuerdas bajas"
    ],
    "blocks": [
     {
      "key": "OSINT|violonchelo|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escala mayor y menor, a libre elección del aspirante, a tres octavas y en tonalidades de mínimo cuatro alteraciones, con sus respectivos arpegios mayores y menores. La ejecución deberá incluir ligaduras de dos, tres o cuatro sonidos; patrones rítmicos como galopa, contragalopa y síncopa; así como extensiones y cambios de posición que involucren segunda, tercera, cuarta posición y posición de pulgar."
      ]
     },
     {
      "key": "OSINT|violonchelo|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSINT|violonchelo|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección, preferiblemente del repertorio trabajado previamente con el o la artista formador(a) del instrumento. La selección deberá permitir evidenciar el dominio de los elementos técnicos abordados en las escalas y corresponder al nivel de formación del aspirante."
      ]
     },
     {
      "key": "OSINT|violonchelo|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista, correspondiente al repertorio que se abordará posteriormente en la agrupación."
      ]
     },
     {
      "key": "OSINT|violonchelo|extractos",
      "label": "Pasajes orquestales",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "contrabajo",
    "name": "Contrabajo",
    "note": "",
    "tokens": [
     "contrabajo"
    ],
    "areas": [
     "cuerdas bajas"
    ],
    "blocks": [
     {
      "key": "OSINT|contrabajo|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escala mayor y menor, a libre elección del aspirante, a dos octavas, en alguna de las siguientes tonalidades: Do mayor y Do menor, Sol mayor y Sol menor, o Re mayor y Re menor."
      ]
     },
     {
      "key": "OSINT|contrabajo|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSINT|contrabajo|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o canción de libre elección, preferiblemente del repertorio trabajado previamente con el o la artista formador(a) del instrumento."
      ]
     },
     {
      "key": "OSINT|contrabajo|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmentos del repertorio que abordará posteriormente la agrupación, para lectura e interpretación a primera vista."
      ]
     },
     {
      "key": "OSINT|contrabajo|extractos",
      "label": "Pasajes orquestales",
      "cat": "extractos",
      "items": [
       "Pasajes de las obras del repertorio vigente de la agrupación, para su interpretación durante la audición."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "redoblante",
    "name": "Redoblante",
    "note": "",
    "tokens": [
     "redoblante"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "OSINT|redoblante|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Interpretar un estudio para redoblante de semicorcheas, galopas, contragalopas, saltillos, síncopas, en redoble cerrado y flams."
      ]
     }
    ],
    "perc": true
   },
   {
    "id": "teclados-de-percusion-xilofono-glockenspiel",
    "name": "Teclados de percusión (xilófono / glockenspiel)",
    "note": "",
    "tokens": [
     "teclados de percusión"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "OSINT|teclados-de-percusion-xilofono-glockenspiel|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Conocer escalas mayores en el xilófono o en glockenspiel hasta con 5 alteraciones (tocar dos escalas y una obra musical solista o estudio para xilófono o glockenspiel)."
      ]
     }
    ],
    "perc": true
   },
   {
    "id": "timbales-sinfonicos",
    "name": "Timbales sinfónicos",
    "note": "",
    "tokens": [
     "timbales"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "OSINT|timbales-sinfonicos|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Interpretar un estudio o ejercicio en timbales sinfónicos de libre elección (2 Timbales)."
      ]
     }
    ],
    "perc": true
   },
   {
    "id": "bateria-y-percusion-tradicional-latina",
    "name": "Batería y percusión tradicional / latina",
    "note": "",
    "tokens": [
     "batería y percusión"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "OSINT|bateria-y-percusion-tradicional-latina|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Conocer ritmos de cumbia, porro, pasillo, bambuco en instrumentos tradicionales y reducción en batería, también conocer las bases rítmicas de raspa y salsa en percusión latina."
      ]
     }
    ],
    "perc": true
   }
  ],
  "groupBlocks": []
 },
 "OSJ": {
  "id": "OSJ",
  "name": "Orquesta Sinfónica Juvenil",
  "ingreso": "Pertenecer a la agrupación principal de su Escuela: (Nivel avanzado)",
  "plazas": "Se requieren plazas para todos los instrumentos, excepto saxofones.",
  "repertorio": "Obra para su instrumento de libre elección o estudio técnico.",
  "nota": null,
  "weights": {
   "tecnica": 35,
   "lectura": 40,
   "obra": 15,
   "extractos": 10
  },
  "gate": 5,
  "instruments": [
   {
    "id": "flauta",
    "name": "Flauta",
    "note": "",
    "tokens": [
     "flauta"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "OSJ|flauta|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Todas las escalas mayores y menores con su arpegio en semicorchea."
      ]
     },
     {
      "key": "OSJ|flauta|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSJ|flauta|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obras sugeridas: Drouet 25 estudios n.º 10. Andersen op. 33 n.º 1."
      ]
     },
     {
      "key": "OSJ|flauta|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "OSJ|flauta|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "oboe",
    "name": "Oboe",
    "note": "Se sugiere para la lectura a primera vista ejercicios de los métodos de estudio acordes a su nivel",
    "tokens": [
     "oboe"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "OSJ|oboe|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas hasta con 4 alteraciones a 3 octavas mayores y menores.",
       "Escalas mayores, menores naturales armónicas y melódicas hasta 5 alteraciones con posibilidad de llegar al Fa sobreagudo y su respectivo arpegio."
      ]
     },
     {
      "key": "OSJ|oboe|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSJ|oboe|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio a libre elección.",
       "Obra/pieza/canción de libre elección."
      ]
     },
     {
      "key": "OSJ|oboe|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "OSJ|oboe|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "clarinete",
    "name": "Clarinete",
    "note": "",
    "tokens": [
     "clarinete"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "OSJ|clarinete|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Todas las escalas mayores y menores a dos octavas con su arpegio."
      ]
     },
     {
      "key": "OSJ|clarinete|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSJ|clarinete|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o fragmento a libre elección."
      ]
     },
     {
      "key": "OSJ|clarinete|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "OSJ|clarinete|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": [
       "Tchaikovsky, Obertura 1812: Desde el compás 105 con anacrusa hasta 119"
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "fagot",
    "name": "Fagot",
    "note": "",
    "tokens": [
     "fagot"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "OSJ|fagot|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores y menores a dos octavas con su arpegio."
      ]
     },
     {
      "key": "OSJ|fagot|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSJ|fagot|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección"
      ]
     },
     {
      "key": "OSJ|fagot|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": null
     },
     {
      "key": "OSJ|fagot|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "corno-frances",
    "name": "Corno Francés",
    "note": "",
    "tokens": [
     "corno francés"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "OSJ|corno-frances|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas y arpegios mayores y menores a 2 octavas en corcheas y semicorcheas a 75 ppm"
      ]
     },
     {
      "key": "OSJ|corno-frances|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSJ|corno-frances|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o fragmento a libre elección del repertorio del instrumento."
      ]
     },
     {
      "key": "OSJ|corno-frances|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista del repertorio de la agrupación."
      ]
     },
     {
      "key": "OSJ|corno-frances|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": [
       "Tchaikovsky, Sinfonía n.º 5, 2.º movimiento (solo)",
       "Shostakóvich, Sinfonía n.º 5: soli de corno grave"
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "trompeta",
    "name": "Trompeta",
    "note": "",
    "tokens": [
     "trompeta"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "OSJ|trompeta|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Todas las escalas mayores y menores a dos octavas"
      ]
     },
     {
      "key": "OSJ|trompeta|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSJ|trompeta|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o fragmento a libre elección acorde al nivel"
      ]
     },
     {
      "key": "OSJ|trompeta|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista repertorio de la agrupación"
      ]
     },
     {
      "key": "OSJ|trompeta|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "trombon",
    "name": "Trombón",
    "note": "",
    "tokens": [
     "trombón"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "OSJ|trombon|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores y menores a una octava."
      ]
     },
     {
      "key": "OSJ|trombon|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSJ|trombon|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Estudio u obra de libre elección."
      ]
     },
     {
      "key": "OSJ|trombon|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "OSJ|trombon|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "tuba",
    "name": "Tuba",
    "note": "",
    "tokens": [
     "tuba"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "OSJ|tuba|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores y menores a una y dos octavas."
      ]
     },
     {
      "key": "OSJ|tuba|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSJ|tuba|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Estudio u obra de libre elección."
      ]
     },
     {
      "key": "OSJ|tuba|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "OSJ|tuba|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "violin",
    "name": "Violín",
    "note": "",
    "tokens": [
     "violín"
    ],
    "areas": [
     "cuerdas altas"
    ],
    "blocks": [
     {
      "key": "OSJ|violin|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escala de Lab Mayor, Re Mayor, Sib Mayor o Mi Mayor 3 octavas con sus relativos menores, arpegios mayor y menor en tres octavas. Escalas ligadas en Semicorcheas 4 u 8 Arpegios ligados de a 3 en tresillos con metrónomo 80 la negra."
      ]
     },
     {
      "key": "OSJ|violin|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSJ|violin|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra de libre elección (que estén o hayan trabajado en su instrumento). Obra Nivel Avanzado."
      ]
     },
     {
      "key": "OSJ|violin|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "OSJ|violin|extractos",
      "label": "Pasajes orquestales",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "viola",
    "name": "Viola",
    "note": "",
    "tokens": [
     "viola"
    ],
    "areas": [
     "cuerdas altas"
    ],
    "blocks": [
     {
      "key": "OSJ|viola|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escala de Reb mayor, Sol mayor o La mayor, a tres octavas, con sus respectivas tonalidades menores relativas. Escalas ligadas en grupos de cuatro u ocho semicorcheas, a una velocidad de metrónomo de negra = 80. Arpegios mayores y menores a tres octavas, ligados de a tres."
      ]
     },
     {
      "key": "OSJ|viola|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSJ|viola|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección, preferiblemente del repertorio trabajado previamente en las clases de instrumento, con el aval de la o el artista formador(a)."
      ]
     },
     {
      "key": "OSJ|viola|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista de un fragmento musical."
      ]
     },
     {
      "key": "OSJ|viola|extractos",
      "label": "Pasajes orquestales",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "violonchelo",
    "name": "Cello",
    "note": "",
    "tokens": [
     "violonchelo"
    ],
    "areas": [
     "cuerdas bajas"
    ],
    "blocks": [
     {
      "key": "OSJ|violonchelo|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escala mayor y menor, a libre elección del aspirante, a tres o cuatro octavas, en tonalidades de hasta cinco alteraciones, con sus respectivos arpegios. La ejecución deberá incluir extensiones y cambios de posición que involucren segunda, tercera, cuarta posición y posición de pulgar."
      ]
     },
     {
      "key": "OSJ|violonchelo|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSJ|violonchelo|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obras o estudios de libre elección, preferiblemente del repertorio trabajado previamente con el o la artista formador(a) del instrumento. La selección deberá permitir evidenciar el dominio de los elementos técnicos abordados en las escalas."
      ]
     },
     {
      "key": "OSJ|violonchelo|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmentos orquestales de lectura e interpretación a primera vista."
      ]
     },
     {
      "key": "OSJ|violonchelo|extractos",
      "label": "Pasajes orquestales",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "contrabajo",
    "name": "Contrabajo",
    "note": "",
    "tokens": [
     "contrabajo"
    ],
    "areas": [
     "cuerdas bajas"
    ],
    "blocks": [
     {
      "key": "OSJ|contrabajo|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas y arpegios a tres octavas, en tonalidades de hasta cuatro alteraciones."
      ]
     },
     {
      "key": "OSJ|contrabajo|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "OSJ|contrabajo|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección, preferiblemente del repertorio trabajado previamente con el o la artista formador(a) del instrumento."
      ]
     },
     {
      "key": "OSJ|contrabajo|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": null
     },
     {
      "key": "OSJ|contrabajo|extractos",
      "label": "Pasajes orquestales",
      "cat": "extractos",
      "items": [
       "Pasajes orquestales correspondientes a las obras del repertorio vigente de la Agrupación, para su interpretación durante la audición."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "redoblante",
    "name": "Redoblante",
    "note": "",
    "tokens": [
     "redoblante"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "OSJ|redoblante|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Interpretar un estudio u obras para redoblante de semicorcheas, galopas, contragalopas, saltillos, síncopas, en redoble cerrado, drags y flams."
      ]
     }
    ],
    "perc": true
   },
   {
    "id": "teclados-de-percusion-xilofono-glockenspiel",
    "name": "Teclados de percusión (xilófono / glockenspiel)",
    "note": "",
    "tokens": [
     "teclados de percusión"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "OSJ|teclados-de-percusion-xilofono-glockenspiel|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Interpretar las escalas mayores y sus relativos menores en el xilófono.",
       "Interpretar una obra musical solista o estudio para xilófono."
      ]
     }
    ],
    "perc": true
   },
   {
    "id": "timbales-sinfonicos",
    "name": "Timbales sinfónicos",
    "note": "",
    "tokens": [
     "timbales"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "OSJ|timbales-sinfonicos|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Interpretar un estudio o ejercicio en timbales sinfónicos de libre elección a 3 Timbales."
      ]
     }
    ],
    "perc": true
   },
   {
    "id": "bateria-y-percusion-tradicional-latina",
    "name": "Batería y percusión tradicional / latina",
    "note": "",
    "tokens": [
     "batería y percusión"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "OSJ|bateria-y-percusion-tradicional-latina|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Conocer ritmos de cumbia, porro, pasillo, bambuco en instrumentos tradicionales y reducción en batería.",
       "Conocer patrones rítmicos de percusión latina en géneros como, salsa, cumbia, raspa, y ritmos en 6/8."
      ]
     }
    ],
    "perc": true
   }
  ],
  "groupBlocks": [
   {
    "key": "OSJ|perc|lectura",
    "label": "Lectura a primera vista",
    "cat": "lectura",
    "items": [
     "Lectura a primera vista."
    ]
   }
  ]
 },
 "BSJ": {
  "id": "BSJ",
  "name": "Banda Sinfónica Juvenil",
  "ingreso": "Participar de “Canto y Movimiento” en sus Escuelas y tener 14 años cumplidos o más.",
  "plazas": "Se requieren todas las plazas.",
  "repertorio": null,
  "nota": "Para los y las participantes del Coro Inicial que pasen la audición, se cuenta con transporte solo desde las Escuelas hasta el sitio de ensayo. No se cuenta con transporte de regreso a las Escuelas; las familias deberán recoger a sus hijos o hijas en el lugar de ensayo.",
  "weights": {
   "tecnica": 35,
   "lectura": 40,
   "obra": 15,
   "extractos": 10
  },
  "gate": 5,
  "instruments": [
   {
    "id": "flauta",
    "name": "Flauta",
    "note": "",
    "tokens": [
     "flauta"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "BSJ|flauta|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Todas las escalas mayores y menores con su arpegio en semicorchea."
      ]
     },
     {
      "key": "BSJ|flauta|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "BSJ|flauta|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obras sugeridas: Drouet 25 estudios n.º 10. Andersen op. 33 n.º 1."
      ]
     },
     {
      "key": "BSJ|flauta|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "BSJ|flauta|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "oboe",
    "name": "Oboe",
    "note": "Se sugiere para la lectura a primera vista ejercicios de los métodos de estudio acordes a su nivel",
    "tokens": [
     "oboe"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "BSJ|oboe|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas hasta con 4 alteraciones a 3 octavas.",
       "Escalas mayores, menores naturales armónicas y melódicas hasta 5 alteraciones con posibilidad de llegar al Fa sobreagudo y su respectivo arpegio. (subnivel compartido; también figura en la OSJ)"
      ]
     },
     {
      "key": "BSJ|oboe|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "BSJ|oboe|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Fragmento de elección libre del repertorio del instrumento.",
       "Obra o pieza de libre elección."
      ]
     },
     {
      "key": "BSJ|oboe|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista del repertorio de la banda."
      ]
     },
     {
      "key": "BSJ|oboe|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "clarinete",
    "name": "Clarinete",
    "note": "",
    "tokens": [
     "clarinete"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "BSJ|clarinete|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Todas las escalas mayores y menores a 2 octavas mínimo."
      ]
     },
     {
      "key": "BSJ|clarinete|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "BSJ|clarinete|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o fragmento a libre elección del repertorio del instrumento."
      ]
     },
     {
      "key": "BSJ|clarinete|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista del repertorio de la agrupación."
      ]
     },
     {
      "key": "BSJ|clarinete|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": [
       "Juan Carlos Valencia, Suite n.º 1 “ALFA”. Desde el compás 46 (Letra B) hasta el compás 63."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "saxofones",
    "name": "Saxofones",
    "note": "",
    "tokens": [
     "saxofón"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "BSJ|saxofones|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores y menores en dos octavas con sus arpegios. (Registro completo)"
      ]
     },
     {
      "key": "BSJ|saxofones|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "BSJ|saxofones|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección. (Solo estudio y de método Klose o Marcel Mule)"
      ]
     },
     {
      "key": "BSJ|saxofones|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "BSJ|saxofones|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "fagot",
    "name": "Fagot",
    "note": "",
    "tokens": [
     "fagot"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "BSJ|fagot|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores y menores a dos octavas con su arpegio."
      ]
     },
     {
      "key": "BSJ|fagot|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "BSJ|fagot|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección"
      ]
     },
     {
      "key": "BSJ|fagot|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": null
     },
     {
      "key": "BSJ|fagot|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "corno-frances",
    "name": "Corno Francés",
    "note": "",
    "tokens": [
     "corno francés"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "BSJ|corno-frances|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas y arpegios mayores y menores a 2 octavas en corcheas y semicorcheas a 75 ppm"
      ]
     },
     {
      "key": "BSJ|corno-frances|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "BSJ|corno-frances|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o fragmento a libre elección del repertorio del instrumento."
      ]
     },
     {
      "key": "BSJ|corno-frances|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista del repertorio de la agrupación."
      ]
     },
     {
      "key": "BSJ|corno-frances|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": [
       "Solo de Ángela Ternura",
       "Solo Pajarillo Cuñao",
       "Solo San Pelayo"
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "trompeta",
    "name": "Trompeta",
    "note": "",
    "tokens": [
     "trompeta"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "BSJ|trompeta|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Todas las escalas mayores y menores a dos octavas"
      ]
     },
     {
      "key": "BSJ|trompeta|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "BSJ|trompeta|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o fragmento a libre elección acorde al nivel de la agrupación a presentarse"
      ]
     },
     {
      "key": "BSJ|trompeta|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista repertorio de la agrupación"
      ]
     },
     {
      "key": "BSJ|trompeta|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "trombon",
    "name": "Trombón",
    "note": "",
    "tokens": [
     "trombón"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "BSJ|trombon|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores y menores a 2 octavas."
      ]
     },
     {
      "key": "BSJ|trombon|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "BSJ|trombon|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o fragmento a libre elección del repertorio del instrumento."
      ]
     },
     {
      "key": "BSJ|trombon|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista del repertorio de la agrupación."
      ]
     },
     {
      "key": "BSJ|trombon|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "tuba-baritono",
    "name": "Tuba-Barítono",
    "note": "",
    "tokens": [
     "tuba",
     "barítono"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "BSJ|tuba-baritono|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores y menores a una y dos octavas con arpegios."
      ]
     },
     {
      "key": "BSJ|tuba-baritono|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "BSJ|tuba-baritono|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o fragmento a libre elección del repertorio del instrumento."
      ]
     },
     {
      "key": "BSJ|tuba-baritono|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista del repertorio de la agrupación."
      ]
     },
     {
      "key": "BSJ|tuba-baritono|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "violonchelo",
    "name": "Cello",
    "note": "",
    "tokens": [
     "violonchelo"
    ],
    "areas": [
     "cuerdas bajas"
    ],
    "blocks": [
     {
      "key": "BSJ|violonchelo|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escala mayor y menor, a libre elección del aspirante, a tres o cuatro octavas, en tonalidades de hasta cuatro alteraciones, preferiblemente con bemoles. La ejecución deberá incluir extensiones y cambios de posición que involucren segunda, tercera y cuarta posición, así como posición de pulgar."
      ]
     },
     {
      "key": "BSJ|violonchelo|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "BSJ|violonchelo|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obras o estudios de libre elección, preferiblemente del repertorio trabajado previamente con el o la artista formador(a) del instrumento. La selección deberá permitir evidenciar el dominio de los elementos técnicos abordados en las escalas."
      ]
     },
     {
      "key": "BSJ|violonchelo|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmentos del repertorio de banda para lectura e interpretación a primera vista."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "contrabajo",
    "name": "Contrabajo",
    "note": "",
    "tokens": [
     "contrabajo"
    ],
    "areas": [
     "cuerdas bajas"
    ],
    "blocks": [
     {
      "key": "BSJ|contrabajo|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas y arpegios a tres y cuatro octavas, en tonalidades con bemoles."
      ]
     },
     {
      "key": "BSJ|contrabajo|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "BSJ|contrabajo|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": null
     },
     {
      "key": "BSJ|contrabajo|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmentos del repertorio de banda para lectura e interpretación a primera vista."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "redoblante",
    "name": "Redoblante",
    "note": "",
    "tokens": [
     "redoblante"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "BSJ|redoblante|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Interpretar un estudio u obras para redoblante de semicorcheas, galopas, contragalopas, saltillos, síncopas, en redoble cerrado, drags y flams."
      ]
     }
    ],
    "perc": true
   },
   {
    "id": "teclados-de-percusion-xilofono-glockenspiel",
    "name": "Teclados de percusión (xilófono / glockenspiel)",
    "note": "",
    "tokens": [
     "teclados de percusión"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "BSJ|teclados-de-percusion-xilofono-glockenspiel|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Interpretar las escalas mayores y sus relativos menores en el xilófono.",
       "Interpretar una obra musical solista o estudio para xilófono."
      ]
     }
    ],
    "perc": true
   },
   {
    "id": "timbales-sinfonicos",
    "name": "Timbales sinfónicos",
    "note": "",
    "tokens": [
     "timbales"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "BSJ|timbales-sinfonicos|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Interpretar un estudio o ejercicio en timbales sinfónicos de libre elección a 3 Timbales."
      ]
     }
    ],
    "perc": true
   },
   {
    "id": "bateria-y-percusion-tradicional-latina",
    "name": "Batería y percusión tradicional / latina",
    "note": "",
    "tokens": [
     "batería y percusión"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "BSJ|bateria-y-percusion-tradicional-latina|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Conocer ritmos de cumbia, porro, pasillo, bambuco en instrumentos tradicionales y reducción en batería.",
       "Conocer patrones rítmicos de percusión latina en géneros como, salsa, cumbia, raspa, y ritmos en 6/8."
      ]
     }
    ],
    "perc": true
   }
  ],
  "groupBlocks": [
   {
    "key": "BSJ|perc|lectura",
    "label": "Lectura a primera vista",
    "cat": "lectura",
    "items": [
     "Lectura a primera vista"
    ]
   }
  ]
 },
 "CI": {
  "id": "CI",
  "name": "Coro Inicial",
  "ingreso": "Participar de “Canto y Movimiento” en sus Escuelas y tener entre 7 y 13 años cumplidos.",
  "plazas": "Se requieren todas las plazas.",
  "repertorio": null,
  "nota": null,
  "weights": {
   "vocal": 100
  },
  "gate": 0,
  "coro": true,
  "age": [
   7,
   13
  ],
  "cuerdas": [
   "Voz 1",
   "Voz 2",
   "Voz 3"
  ],
  "instruments": [
   {
    "id": "voz",
    "name": "Voz",
    "note": "",
    "tokens": [
     "canto"
    ],
    "areas": [
     "voz"
    ],
    "blocks": [
     {
      "key": "CI|voz|postura",
      "label": "Buena postura y correcta respiración apoyada",
      "cat": "vocal",
      "items": [
       "Buena postura y correcta respiración apoyada."
      ]
     },
     {
      "key": "CI|voz|voces",
      "label": "Facilidad para cantar una voz y escuchar otras melodías a su alrededor",
      "cat": "vocal",
      "items": [
       "Facilidad para cantar una voz y escuchar otras melodías a su alrededor."
      ]
     },
     {
      "key": "CI|voz|afinacion",
      "label": "Afinación con los demás de su cuerda vocal",
      "cat": "vocal",
      "items": [
       "Afinación con los demás de su cuerda vocal."
      ]
     },
     {
      "key": "CI|voz|disciplina",
      "label": "Disciplina en el ensayo y capacidad de trabajar en equipo",
      "cat": "vocal",
      "items": [
       "Se tendrá en cuenta la disciplina en el ensayo y la capacidad de trabajar en equipo de los niños y niñas que se postulan al Coro Inicial."
      ]
     }
    ],
    "perc": false
   }
  ],
  "groupBlocks": []
 },
 "CJ": {
  "id": "CJ",
  "name": "Coro Juvenil",
  "ingreso": "Participar de “Canto y Movimiento” en sus Escuelas y tener 14 años cumplidos o más.",
  "plazas": "Se requieren todas las plazas.",
  "repertorio": null,
  "nota": null,
  "weights": {
   "vocal": 100
  },
  "gate": 0,
  "coro": true,
  "age": [
   14,
   99
  ],
  "cuerdas": [
   "Soprano",
   "Contralto",
   "Tenor",
   "Barítono"
  ],
  "instruments": [
   {
    "id": "voz",
    "name": "Voz",
    "note": "",
    "tokens": [
     "canto"
    ],
    "areas": [
     "voz"
    ],
    "blocks": [
     {
      "key": "CJ|voz|postura",
      "label": "Buena postura y correcta respiración apoyada",
      "cat": "vocal",
      "items": [
       "Buena postura y correcta respiración apoyada."
      ]
     },
     {
      "key": "CJ|voz|voces",
      "label": "Facilidad para cantar una voz y escuchar otras melodías a su alrededor",
      "cat": "vocal",
      "items": [
       "Facilidad para cantar una voz y escuchar otras melodías a su alrededor."
      ]
     },
     {
      "key": "CJ|voz|afinacion",
      "label": "Afinación con los demás de su cuerda vocal",
      "cat": "vocal",
      "items": [
       "Afinación con los demás de su cuerda vocal."
      ]
     }
    ],
    "perc": false
   }
  ],
  "groupBlocks": []
 },
 "SMP": {
  "id": "SMP",
  "name": "Semillero de Músicas Populares",
  "ingreso": "Pertenecer a la pre-orquesta o pre-banda de su Escuela y/o a la agrupación principal. (Nivel medio-avanzado).",
  "plazas": "Se requieren todas las plazas.",
  "repertorio": "Obra para su instrumento de libre elección, preferiblemente de género popular latino o universal (balada, tropical, bolero, salsa, merengue, pop, rock).",
  "nota": "Para ingresar al Ensamble es necesario pasar primero por el Semillero.",
  "weights": {
   "tecnica": 40,
   "lectura": 30,
   "obra": 20,
   "extractos": 10
  },
  "gate": 5,
  "instruments": [
   {
    "id": "flauta",
    "name": "Flauta",
    "note": "",
    "tokens": [
     "flauta"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "SMP|flauta|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas Mayores hasta con 4 alteraciones con su arpegio y su relativo menor."
      ]
     },
     {
      "key": "SMP|flauta|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "SMP|flauta|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra popular a libre elección o estudios que estén preparados."
      ]
     },
     {
      "key": "SMP|flauta|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "SMP|flauta|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "clarinete",
    "name": "Clarinete",
    "note": "",
    "tokens": [
     "clarinete"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "SMP|clarinete|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Dos escalas, hasta 4 alteraciones, contrastantes en modo y tempo a dos octavas."
      ]
     },
     {
      "key": "SMP|clarinete|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": [
       "Ejercicio de creación en tiempo real con escala pentatónica de cualquier tono."
      ]
     },
     {
      "key": "SMP|clarinete|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra a libre elección o estudios que estén preparados."
      ]
     },
     {
      "key": "SMP|clarinete|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "SMP|clarinete|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": [
       "Bermúdez: Fiesta de negritos (solo)."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "saxofon",
    "name": "Saxofón",
    "note": "",
    "tokens": [
     "saxofón"
    ],
    "areas": [
     "maderas"
    ],
    "blocks": [
     {
      "key": "SMP|saxofon|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Todas las escalas mayores y menores con sus arpegios. (Registro completo del instrumento)"
      ]
     },
     {
      "key": "SMP|saxofon|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": [
       "Improvisar sobre una escala pentatónica."
      ]
     },
     {
      "key": "SMP|saxofon|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra popular a libre elección. (Alguno de los solos del Tirabuzón)"
      ]
     },
     {
      "key": "SMP|saxofon|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     },
     {
      "key": "SMP|saxofon|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "trompeta",
    "name": "Trompeta",
    "note": "",
    "tokens": [
     "trompeta"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "SMP|trompeta|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas Mayores hasta cuatro alteraciones"
      ]
     },
     {
      "key": "SMP|trompeta|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": [
       "Manejo de registro hasta el 5.° armónico"
      ]
     },
     {
      "key": "SMP|trompeta|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio libre de elección (enfocado en repertorio popular)"
      ]
     },
     {
      "key": "SMP|trompeta|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista"
      ]
     },
     {
      "key": "SMP|trompeta|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "trombon",
    "name": "Trombón",
    "note": "",
    "tokens": [
     "trombón"
    ],
    "areas": [
     "bronces"
    ],
    "blocks": [
     {
      "key": "SMP|trombon|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas y arpegios hasta dos octavas hasta 5 alteraciones (estar en el nivel medio)."
      ]
     },
     {
      "key": "SMP|trombon|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": [
       "Tener el registro hasta el quinto armónico (estudio que tengan preparados)."
      ]
     },
     {
      "key": "SMP|trombon|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": null
     },
     {
      "key": "SMP|trombon|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": null
     },
     {
      "key": "SMP|trombon|extractos",
      "label": "Extractos obligatorios",
      "cat": "extractos",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "redoblante",
    "name": "Redoblante",
    "note": "",
    "tokens": [
     "redoblante"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "SMP|redoblante|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Técnica de Baquetas: presentar en redoblante y timbal un dominio del stick control, lectura rítmica, abanico de 4 y 5, flam en ambos lados y drag.",
       "Estudio de redoblante: que contenga redoble y flam"
      ]
     }
    ],
    "perc": true
   },
   {
    "id": "bateria-y-percusion-tradicional-latina",
    "name": "Batería y percusión tradicional / latina",
    "note": "",
    "tokens": [
     "batería y percusión"
    ],
    "areas": [
     "percusión"
    ],
    "blocks": [
     {
      "key": "SMP|bateria-y-percusion-tradicional-latina|presentar",
      "label": "Qué se debe presentar",
      "cat": "tecnica",
      "items": [
       "Debe presentar patrones rítmicos de un género con la música popular latina o universal (balada, tropical, bolero, salsa, merengue, jazz, latin jazz, pop, rock).",
       "Ritmos por instrumento:",
       "Batería: Balada, Rock básico, cumbia y porro",
       "Timbal: Bolero, Raspa, Salsa y Cumbia",
       "Mano directa: Dominio de golpes: Abierto, apagado, palma, dedos, quemados y martillo",
       "Conga y Bongo: Bolero, Salsa, Raspa y Cumbia."
      ]
     }
    ],
    "perc": true
   },
   {
    "id": "violin",
    "name": "Violín",
    "note": "Criterios provisionales: la circular no trae cuerda frotada para SMP; se usan los de los instrumentos melódicos del semillero. Validar con coordinación.",
    "tokens": [
     "violín"
    ],
    "areas": [
     "cuerdas altas"
    ],
    "perc": false,
    "blocks": [
     {
      "key": "SMP|violin|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas Mayores hasta con 4 alteraciones con su arpegio y su relativo menor."
      ]
     },
     {
      "key": "SMP|violin|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "SMP|violin|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra popular a libre elección o estudios que estén preparados."
      ]
     },
     {
      "key": "SMP|violin|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     }
    ]
   },
   {
    "id": "viola",
    "name": "Viola",
    "note": "Criterios provisionales: la circular no trae cuerda frotada para SMP; se usan los de los instrumentos melódicos del semillero. Validar con coordinación.",
    "tokens": [
     "viola"
    ],
    "areas": [
     "cuerdas altas"
    ],
    "perc": false,
    "blocks": [
     {
      "key": "SMP|viola|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas Mayores hasta con 4 alteraciones con su arpegio y su relativo menor."
      ]
     },
     {
      "key": "SMP|viola|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "SMP|viola|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra popular a libre elección o estudios que estén preparados."
      ]
     },
     {
      "key": "SMP|viola|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     }
    ]
   },
   {
    "id": "violonchelo",
    "name": "Cello",
    "note": "Criterios provisionales: la circular no trae cuerda frotada para SMP; se usan los de los instrumentos melódicos del semillero. Validar con coordinación.",
    "tokens": [
     "violonchelo"
    ],
    "areas": [
     "cuerdas bajas"
    ],
    "perc": false,
    "blocks": [
     {
      "key": "SMP|violonchelo|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas Mayores hasta con 4 alteraciones con su arpegio y su relativo menor."
      ]
     },
     {
      "key": "SMP|violonchelo|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "SMP|violonchelo|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra popular a libre elección o estudios que estén preparados."
      ]
     },
     {
      "key": "SMP|violonchelo|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     }
    ]
   },
   {
    "id": "contrabajo",
    "name": "Contrabajo",
    "note": "Criterios provisionales: la circular no trae cuerda frotada para SMP; se usan los de los instrumentos melódicos del semillero. Validar con coordinación.",
    "tokens": [
     "contrabajo"
    ],
    "areas": [
     "cuerdas bajas"
    ],
    "perc": false,
    "blocks": [
     {
      "key": "SMP|contrabajo|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas Mayores hasta con 4 alteraciones con su arpegio y su relativo menor."
      ]
     },
     {
      "key": "SMP|contrabajo|registro",
      "label": "Registro y técnica",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "SMP|contrabajo|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra popular a libre elección o estudios que estén preparados."
      ]
     },
     {
      "key": "SMP|contrabajo|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Lectura a primera vista."
      ]
     }
    ]
   },
   {
    "id": "piano",
    "name": "Piano",
    "note": "",
    "tokens": [
     "piano"
    ],
    "areas": [
     "piano y teclados"
    ],
    "blocks": [
     {
      "key": "SMP|piano|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "SMP|piano|tecnica",
      "label": "Técnica, armonía y acompañamiento",
      "cat": "tecnica",
      "items": [
       "Conocer todos los acordes en todas las inversiones.",
       "Presentar mínimo 2 ritmos de acompañamiento (balada, tropical, bolero, salsa, merengue)."
      ]
     },
     {
      "key": "SMP|piano|obra",
      "label": "Obra o repertorio",
      "cat": "obra",
      "items": [
       "Presentar mínimo 2 ritmos de acompañamiento (balada, tropical, bolero, salsa, merengue)."
      ]
     },
     {
      "key": "SMP|piano|lectura",
      "label": "Lectura",
      "cat": "lectura",
      "items": [
       "Lectura en las dos claves. Conocimiento del cifrado americano."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "canto-popular",
    "name": "Canto popular",
    "note": "",
    "tokens": [
     "canto"
    ],
    "areas": [
     "voz"
    ],
    "blocks": [
     {
      "key": "SMP|canto-popular|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "SMP|canto-popular|tecnica",
      "label": "Técnica, armonía y acompañamiento",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "SMP|canto-popular|obra",
      "label": "Obra o repertorio",
      "cat": "obra",
      "items": [
       "Debe llevar un audio pista de referencia (puede ser de YouTube) o utilizar piano o guitarra de acompañamiento si así lo desea."
      ]
     },
     {
      "key": "SMP|canto-popular|lectura",
      "label": "Lectura",
      "cat": "lectura",
      "items": [
       "Lectura en clave de sol."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "bajo-electrico-contrabajo-o-baby-bass",
    "name": "Bajo eléctrico o Baby Bass",
    "note": "",
    "tokens": [
     "bajo"
    ],
    "areas": [
     "guitarra y bajo"
    ],
    "blocks": [
     {
      "key": "SMP|bajo-electrico-contrabajo-o-baby-bass|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas y arpegios a dos octavas con 4 alteraciones."
      ]
     },
     {
      "key": "SMP|bajo-electrico-contrabajo-o-baby-bass|tecnica",
      "label": "Técnica, armonía y acompañamiento",
      "cat": "tecnica",
      "items": [
       "Ejecutar esquemas básicos de cumbia, salsa, bolero y merengue Estudio que tengan preparados)."
      ]
     },
     {
      "key": "SMP|bajo-electrico-contrabajo-o-baby-bass|obra",
      "label": "Obra o repertorio",
      "cat": "obra",
      "items": null
     },
     {
      "key": "SMP|bajo-electrico-contrabajo-o-baby-bass|lectura",
      "label": "Lectura",
      "cat": "lectura",
      "items": [
       "Lectura en clave de Fa. Conocimiento del cifrado americano."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "guitarra-electrica-o-acustica",
    "name": "Guitarra eléctrica o acústica",
    "note": "",
    "tokens": [
     "guitarra"
    ],
    "areas": [
     "guitarra y bajo"
    ],
    "blocks": [
     {
      "key": "SMP|guitarra-electrica-o-acustica|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "SMP|guitarra-electrica-o-acustica|tecnica",
      "label": "Técnica, armonía y acompañamiento",
      "cat": "tecnica",
      "items": [
       "Acompañamiento de ritmos básicos.",
       "Manejo de acordes con séptima"
      ]
     },
     {
      "key": "SMP|guitarra-electrica-o-acustica|obra",
      "label": "Obra o repertorio",
      "cat": "obra",
      "items": null
     },
     {
      "key": "SMP|guitarra-electrica-o-acustica|lectura",
      "label": "Lectura",
      "cat": "lectura",
      "items": [
       "Lectura de cifrado americano.",
       "Lectura en clave de sol."
      ]
     }
    ],
    "perc": false
   }
  ],
  "groupBlocks": []
 },
 "ST": {
  "id": "ST",
  "name": "Semillero de Tango",
  "ingreso": "Pertenecer a la pre-orquesta de su Escuela (segundo año) y/o a la agrupación principal. (Nivel medio-avanzado).",
  "plazas": "Se requieren todas las plazas.",
  "repertorio": null,
  "nota": "Para ingresar a la Orquesta de Tango, es necesario pasar primero por el Semillero.",
  "weights": {
   "tecnica": 35,
   "lectura": 20,
   "obra": 25,
   "extractos": 0,
   "teoria": 20
  },
  "gate": 0,
  "instruments": [
   {
    "id": "violin",
    "name": "Violín",
    "note": "",
    "tokens": [
     "violín"
    ],
    "areas": [
     "cuerdas altas"
    ],
    "blocks": [
     {
      "key": "ST|violin|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayores y menores de Re y Sol a dos octavas, con sus respectivos arpegios, incluyendo cambios de posición y en figuración de negras con articulación suelta."
      ]
     },
     {
      "key": "ST|violin|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "ST|violin|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección. Como referencia de nivel técnico, se establece el Concierto para violín en si menor, de Oskar Rieding. La obra seleccionada deberá corresponder a este nivel de dificultad o a uno similar."
      ]
     },
     {
      "key": "ST|violin|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista, correspondiente a obras que se abordarán posteriormente en la agrupación."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "viola",
    "name": "Viola",
    "note": "",
    "tokens": [
     "viola"
    ],
    "areas": [
     "cuerdas altas"
    ],
    "blocks": [
     {
      "key": "ST|viola|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayor y menor, a libre elección del aspirante, a dos octavas y en tonalidades de mínimo tres alteraciones, con sus respectivos arpegios mayor y menor armónico. La ejecución deberá incluir extensiones, cambios de posición y ligaduras de dos o tres sonidos."
      ]
     },
     {
      "key": "ST|viola|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": [
       "Ejecución técnica que evidencie el conocimiento y manejo de primera, segunda, tercera y cuarta posición, así como un agarre adecuado del arco y control del staccato, como fundamentos para el desarrollo de las articulaciones características del tango."
      ]
     },
     {
      "key": "ST|viola|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección, preferiblemente del repertorio trabajado previamente con el o la artista formador(a) del instrumento. La selección deberá permitir evidenciar el dominio de los elementos técnicos abordados en las escalas."
      ]
     },
     {
      "key": "ST|viola|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista, correspondiente a obras del repertorio que se abordará posteriormente en la Agrupación."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "violonchelo",
    "name": "Cello",
    "note": "",
    "tokens": [
     "violonchelo"
    ],
    "areas": [
     "cuerdas bajas"
    ],
    "blocks": [
     {
      "key": "ST|violonchelo|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas mayor y menor, a libre elección del aspirante, a dos octavas y en tonalidades de mínimo tres alteraciones, con sus respectivos arpegios mayor y menor armónico. La ejecución deberá incluir extensiones, cambios de posición y ligaduras de dos o tres sonidos."
      ]
     },
     {
      "key": "ST|violonchelo|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": [
       "Ejecución técnica que evidencie el conocimiento y manejo de primera, segunda, tercera y cuarta posición, así como un agarre adecuado del arco y control del staccato, como fundamentos para el desarrollo de las articulaciones características del tango."
      ]
     },
     {
      "key": "ST|violonchelo|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección, preferiblemente del repertorio trabajado previamente con el o la artista formador(a) del instrumento. La selección deberá permitir evidenciar el dominio de los elementos técnicos abordados en las escalas."
      ]
     },
     {
      "key": "ST|violonchelo|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": [
       "Fragmento corto de lectura a primera vista, correspondiente a obras del repertorio que se abordará posteriormente en la Agrupación."
      ]
     }
    ],
    "perc": false
   },
   {
    "id": "contrabajo",
    "name": "Contrabajo",
    "note": "",
    "tokens": [
     "contrabajo"
    ],
    "areas": [
     "cuerdas bajas"
    ],
    "blocks": [
     {
      "key": "ST|contrabajo|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas de Re mayor 1 octava, Sol mayor y Mi mayor a dos octavas con sus arpegios y relativos menores."
      ]
     },
     {
      "key": "ST|contrabajo|tecnica",
      "label": "Técnica y posiciones",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "ST|contrabajo|obra",
      "label": "Obra o estudio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección que estén trabajando en la clase de instrumento y en donde se pueda evidenciar buen sonido, articulación y control del ritmo."
      ]
     },
     {
      "key": "ST|contrabajo|lectura",
      "label": "Lectura a primera vista",
      "cat": "lectura",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "piano",
    "name": "Piano",
    "note": "",
    "tokens": [
     "piano"
    ],
    "areas": [
     "piano y teclados"
    ],
    "blocks": [
     {
      "key": "ST|piano|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escala y arpegios."
      ]
     },
     {
      "key": "ST|piano|tecnica",
      "label": "Técnica, armonía y acompañamiento",
      "cat": "tecnica",
      "items": null
     },
     {
      "key": "ST|piano|obra",
      "label": "Obra o repertorio",
      "cat": "obra",
      "items": [
       "2 obras (libres) contrastantes del repertorio universal o popular."
      ]
     },
     {
      "key": "ST|piano|lectura",
      "label": "Lectura",
      "cat": "lectura",
      "items": null
     }
    ],
    "perc": false
   },
   {
    "id": "bandoneon",
    "name": "Bandoneón",
    "note": "",
    "tokens": [
     "bandoneón"
    ],
    "areas": [
     "bandoneón"
    ],
    "blocks": [
     {
      "key": "ST|bandoneon|escalas",
      "label": "Escalas y arpegios",
      "cat": "tecnica",
      "items": [
       "Escalas abiertas ascendentes y descendentes en mano izquierda (M. I.): La menor a dos octavas; Re mayor y Re menor a una octava.",
       "Escalas abiertas ascendentes y descendentes en mano derecha (M. D.): Do mayor, Re mayor y Re menor a dos octavas."
      ]
     },
     {
      "key": "ST|bandoneon|tecnica",
      "label": "Técnica, armonía y acompañamiento",
      "cat": "tecnica",
      "items": [
       "Acordes abiertos en mano izquierda (M. I.), en las siguientes tonalidades y orden de prioridad: Re mayor, La mayor, Sol mayor, Mi menor, Fa sostenido menor, Si menor, Do mayor, Fa mayor, Re menor, La menor y Mi mayor.",
       "Comprensión del cifrado americano y de los principios de formación de tríadas mayores, menores y disminuidas."
      ]
     },
     {
      "key": "ST|bandoneon|obra",
      "label": "Obra o repertorio",
      "cat": "obra",
      "items": [
       "Obra o estudio de libre elección, con el que el aspirante se sienta familiarizado y en confianza para su interpretación."
      ]
     },
     {
      "key": "ST|bandoneon|lectura",
      "label": "Lectura",
      "cat": "lectura",
      "items": [
       "Comprensión y lectura básica en clave de Fa y clave de Sol."
      ]
     }
    ],
    "perc": false
   }
  ],
  "groupBlocks": [
   {
    "key": "ST|teoria",
    "label": "Competencias teóricas (todos los instrumentos)",
    "cat": "teoria",
    "items": [
     "Lectura en clave de Sol y de Fa. Conocimientos básicos de armonía (grados armónicos, formación de acordes)."
    ]
   }
  ]
 }
};
