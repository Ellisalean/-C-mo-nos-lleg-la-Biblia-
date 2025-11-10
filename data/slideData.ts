import type { Slide } from '../types';

// INSTRUCCIONES: Para cambiar las imágenes, simplemente reemplace la URL en la propiedad `imageUrl` de cada diapositiva.
export const bibleOriginsSlides: Slide[] = [
  {
    type: 'content',
    title: 'Introducción: ¿Qué es la Biblia?',
    content: [
      "La palabra 'Biblia' proviene del griego 'biblos', que significa 'libros'. Es una colección de escritos considerados sagrados por el judaísmo y el cristianismo.",
      'Su propósito central es revelar la naturaleza de Dios y su plan de redención para la humanidad, narrando la historia de la relación entre Dios y su pueblo.'
    ],
    imageUrl: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/7c2b4bb6-c34e-4431-8a44-f71dd7b96021_rw_1920.png?h=c172ad2c2fd3ccd3e1b2dd886fa4d44d'
  },
  {
    type: 'content',
    title: 'Escrituras vs. Sagradas Escrituras',
    content: [
      "El término 'escrituras' se refiere a cualquier texto escrito. Sin embargo, 'Sagradas Escrituras' designa aquellos textos que una comunidad de fe considera divinamente inspirados y con autoridad.",
      'La diferencia no está en el texto en sí, sino en el reconocimiento y la recepción de la comunidad creyente, que los ve como la Palabra de Dios.'
    ],
    imageUrl: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/70ae6ed5-329b-4618-9b9b-fa764f07f481_rw_1920.png?h=92e35c4ab1015963495c7ac487c7c61c'
  },
  {
    type: 'content',
    title: 'El Concepto de \'Testamento\'',
    content: [
      "En el entendimiento secular, un testamento es un documento legal. Bíblicamente, la palabra griega 'diatheke' se traduce mejor como 'pacto' o 'alianza'.",
      "Así, el Antiguo y el Nuevo Testamento representan las dos grandes alianzas de Dios con la humanidad: la alianza a través de Moisés con Israel y la nueva alianza establecida a través de Jesucristo para todas las naciones."
    ],
    imageUrl: 'https://www.caporasoandpartnerslawofficepanama.com/img/articles/como_hacer_Testamento.jpeg'
  },
  {
    type: 'content',
    title: 'Idiomas Originales de la Biblia',
    content: [
      'El Antiguo Testamento fue escrito principalmente en Hebreo, con algunas porciones en Arameo (en libros como Daniel y Esdras).',
      'El Nuevo Testamento fue escrito en Griego Koiné, el idioma común del Imperio Romano oriental en el siglo I, lo que facilitó su rápida difusión.'
    ],
    imageUrl: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/317f4879-3f0f-4a83-bb93-ed8fdff48f6b_rw_1920.png?h=67f21ac97740d69a712db3292e8d0a0b'
  },
  {
    type: 'content',
    title: 'Materiales de Escritura: Papiro, Pergamino y Más',
    content: [
      'El Papiro, hecho de una planta del Nilo, era común pero frágil. El Pergamino, de pieles de animales, era mucho más duradero y preferido para textos importantes.',
      'Para notas cortas o borradores se usaban "ostraca" (fragmentos de cerámica) o tablillas de cera, materiales más económicos y reutilizables.'
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Cyperus_papyrus1.jpg'
  },
   {
    type: 'content',
    title: 'De Rollos a Códices',
    content: [
      'Inicialmente, los textos se escribían en rollos largos. Para el siglo II d.C., los cristianos comenzaron a preferir el códice: hojas apiladas y cosidas, como un libro moderno.',
      'El códice era más fácil de transportar, permitía encontrar pasajes rápidamente y podía contener más texto. Su adopción fue clave para la difusión de las Escrituras.'
    ],
    imageUrl: 'https://conredocan.wordpress.com/wp-content/uploads/2016/02/jrylandslibrary-mss-english-ms-895.jpg'
  },
  {
    type: 'trivia',
    title: 'Comprobación de Conocimiento #1',
    imageUrl: 'https://images.unsplash.com/photo-1593697821028-152dd8841a18?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    questions: [
      {
        question: '¿Cuál era el material de escritura más duradero en la antigüedad?',
        options: ['Papiro', 'Pergamino', 'Ostraca'],
        correctAnswerIndex: 1,
        explanation: 'El pergamino, hecho de pieles de animales tratadas, era mucho más resistente que el papiro.'
      },
      {
        question: '¿En qué idioma se escribió principalmente el Nuevo Testamento?',
        options: ['Hebreo', 'Latín', 'Griego Koiné'],
        correctAnswerIndex: 2,
        explanation: 'El Griego Koiné era el idioma común en la parte oriental del Imperio Romano, facilitando la difusión del mensaje.'
      },
      {
        question: 'El formato de "libro" que reemplazó a los rollos se llama:',
        options: ['Códice', 'Tableta', 'Manuscrito'],
        correctAnswerIndex: 0,
        explanation: 'El códice permitía un acceso más rápido a los pasajes y era más fácil de manejar y transportar que los rollos.'
      }
    ]
  },
  {
    type: 'content',
    title: 'La Torá y la Septuaginta (LXX)',
    content: [
      'La Torá (o Pentateuco) son los primeros cinco libros, el fundamento de la ley judía. La Septuaginta es su traducción al griego, realizada en el siglo III a.C.',
      'Esta traducción fue crucial porque permitió que el mundo de habla griega accediera a las Escrituras Hebreas y fue la versión más usada por la iglesia primitiva.'
    ],
    imageUrl: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/53ebf467-e6c4-409a-9404-baa073ae4f7d_rw_1920.jpg?h=08658f1f7cdc95891429e9d3ef0baa95'
  },
  {
    type: 'content',
    title: 'El Canon: ¿Cómo se Eligieron los Libros?',
    content: [
      'La formación del canon fue un proceso gradual. Para el Antiguo Testamento, la comunidad de Israel reconoció los escritos inspirados a lo largo de los siglos.',
      'Para el Nuevo Testamento, la iglesia primitiva usó criterios como la autoría apostólica, la coherencia teológica y la aceptación generalizada por las iglesias.'
    ],
    imageUrl: 'https://biteproject.com/wp-content/uploads/2024/09/Destacada-a-1024x576.webp'
  },
  {
    type: 'content',
    title: 'La Transmisión y Traducciones Clave',
    content: [
      'Antes de la imprenta, escribas como los masoretas (judíos) y monjes (cristianos) copiaban los textos a mano con una precisión asombrosa.',
      'Traducciones antiguas importantes incluyen la Vulgata (al latín, por Jerónimo) que fue el estándar en occidente por 1000 años, y la Peshitta (al siríaco).'
    ],
    imageUrl: 'https://cms-imgp.jw-cdn.org/img/p/2017210/univ/art/2017210_univ_lsr_lg.jpg'
  },
   {
    type: 'content',
    title: 'La Revolución de la Imprenta y la Reforma',
    content: [
      'La imprenta de Gutenberg (c. 1440) permitió la distribución masiva de la Biblia. La Reforma Protestante impulsó su traducción a los idiomas del pueblo.',
      'Estos dos eventos cambiaron la historia, haciendo que las Escrituras fueran accesibles para la gente común por primera vez.'
    ],
    imageUrl: 'https://static.grupojoly.com/clip/966690f2-2f1f-4a36-8c3e-5419855a5f33_source-aspect-ratio_1600w_0.jpg'
  },
  {
    type: 'content',
    title: 'El Mensaje Central y los Hallazgos Arqueológicos',
    content: [
      'El mensaje unificado de la Biblia es la historia de la redención de Dios a través de Jesucristo.',
      'Los Manuscritos del Mar Muerto, descubiertos en 1947, son un tesoro arqueológico. Al ser 1000 años más antiguos que los textos conocidos, confirmaron la increíble fiabilidad con que se transmitió el Antiguo Testamento.'
    ],
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc7UtKJzUEMAeZj7hrHypUZ-UOOtk8xwzLZQ&s'
  },
  {
    type: 'content',
    title: '¿Dónde se Conservan los Manuscritos Hoy?',
    content: [
      'Los manuscritos bíblicos más importantes están cuidadosamente preservados en instituciones de todo el mundo.',
      'Lugares clave incluyen el Santuario del Libro en Jerusalén (Manuscritos del Mar Muerto), la Biblioteca Vaticana en Roma y el Museo Británico en Londres (Códice Sinaítico).'
    ],
    imageUrl: 'https://blog.moriacollege.com/wp-content/uploads/2024/01/Dead-Sea-Scrolls.jpg'
  },
  {
    type: 'trivia',
    title: 'Comprobación de Conocimiento #2',
    imageUrl: 'https://images.unsplash.com/photo-1615873972236-7c988b431713?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    questions: [
      {
        question: '¿Qué descubrimiento arqueológico confirmó la fiabilidad de la transmisión del AT?',
        options: ['La Piedra Rosetta', 'Los Manuscritos del Mar Muerto', 'El Códice Vaticano'],
        correctAnswerIndex: 1,
        explanation: 'Estos manuscritos, mil años más antiguos que los conocidos, mostraron una similitud asombrosa con textos posteriores.'
      },
      {
        question: 'La traducción de la Biblia al latín por Jerónimo se llama:',
        options: ['Septuaginta', 'Peshitta', 'Vulgata'],
        correctAnswerIndex: 2,
        explanation: 'La Vulgata se convirtió en la versión estándar de la Iglesia Católica durante más de un milenio.'
      },
      {
        question: '¿Qué es la Septuaginta (LXX)?',
        options: ['Una colección de cartas', 'La traducción de las Escrituras Hebreas al griego', 'El comentario judío de la Torá'],
        correctAnswerIndex: 1,
        explanation: 'Fue la versión del AT más usada por los apóstoles y la iglesia primitiva, conectando el mundo hebreo con el griego.'
      }
    ]
  }
];
