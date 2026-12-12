import type { Guide } from './types';

export const esGuides: Guide[] = [
  {
    id: 'ats-guide',
    locale: 'es',
    slug: 'curriculum-compatible-ats-guia',
    title: 'Currículum compatible con ATS: cómo funcionan realmente los filtros de selección',
    metaDescription: 'Descubre cómo los sistemas ATS leen tu currículum sin mitos, qué errores de diseño rompen la lectura automática y cómo estructurar un CV limpio en Word.',
    quickAnswer: 'Un sistema ATS (Applicant Tracking System) es una base de datos que extrae los datos de tu currículum en campos ordenados; casi nunca existe un "robot que descarta automáticamente al 75% de candidatos". El problema real ocurre cuando las columnas dobles, cuadros de texto o gráficos desordenan la lectura y ocultan tus palabras clave a los reclutadores.',
    updatedAt: '2026-12-12',
    readingTime: '7 min de lectura',
    sections: [
      {
        heading: '¿Qué ocurre realmente cuando envías tu CV a un portal de empleo?',
        paragraphs: [
          'Tanto en España como en Latinoamérica, cada vez más empresas medianas, multinacionales y consultoras de selección emplean plataformas ATS (como Workday, Greenhouse, Lever, InfoJobs o Bizneo) para organizar cientos de candidaturas por vacante.',
          'Al subir tu archivo, un analizador de texto (parser) separa tus datos de contacto, puestos anteriores, fechas, formación y herramientas. Si tu currículum utiliza barras de porcentaje, tablas anidadas o cuadros flotantes, el sistema puede mezclar líneas o dejar campos vacíos.'
        ]
      },
      {
        heading: '¿Qué estructura funciona mejor en un ATS y ante un reclutador humano?',
        paragraphs: [
          'Un diseño limpio de una sola columna ofrece lectura lineal de arriba abajo tanto para el software como para la persona de selección.'
        ],
        table: {
          headers: ['Elemento', 'CV gráfico de varias columnas', 'CV en Word de una sola columna (ATS)'],
          rows: [
            ['Flujo de lectura', 'Columnas laterales, iconos y cuadros de texto', 'Orden lineal de arriba abajo'],
            ['Formato de archivo', 'PDF exportado desde herramientas gráficas', 'Archivo .docx limpio (o PDF con texto seleccionable)'],
            ['Nivel de habilidades', 'Barras de progreso o estrellas (ilegibles)', 'Lista textual clara agrupada por categorías'],
            ['Datos de contacto', 'Colocados dentro del encabezado de Word', 'Escritos directamente en el cuerpo de la primera página'],
            ['Títulos de sección', 'Etiquetas creativas ("Sobre mí", "Mi viaje")', 'Títulos estándar ("Experiencia", "Habilidades", "Formación")']
          ]
        }
      },
      {
        heading: '¿Qué reglas prácticas evitan errores de lectura automática?',
        paragraphs: [
          'No utilices trucos como texto blanco oculto: los sistemas actuales los detectan o descartan. Aplica en cambio estas buenas prácticas:'
        ],
        bullets: [
          'Usa títulos estándar: Perfil profesional, Experiencia laboral, Habilidades, Formación y Certificaciones.',
          'Mantén un formato de fechas uniforme (por ejemplo: Marzo 2023 – Actualidad) junto a cada puesto.',
          'Incluye tanto la sigla como el nombre completo de tus herramientas clave (por ejemplo: "Gestión de Relaciones con Clientes (CRM)").',
          'Evita poner tu teléfono o correo dentro del encabezado (header) de Word; colócalos justo debajo de tu nombre en el cuerpo principal.'
        ]
      }
    ],
    faqs: [
      { question: '¿Los ATS rechazan currículums automáticamente con una puntuación?', answer: 'En la gran mayoría de empresas la decisión la toma un reclutador. Sin embargo, si el formato rompe la extracción de texto, tu perfil no aparecerá cuando busquen por palabras clave.' },
      { question: '¿Es mejor enviar el CV en Word (.docx) o en PDF?', answer: 'Si la oferta no pide exclusivamente PDF, el formato .docx es el estándar más compatible con todo tipo de ATS. Si envías PDF, comprueba antes que puedes seleccionar y copiar todo el texto en el orden correcto.' },
      { question: '¿Debo incluir fotografía en mi currículum?', answer: 'Depende del país: en España y parte de Latinoamérica sigue siendo habitual (usa una foto neutra sin tablas complejas), mientras que para candidaturas en Estados Unidos, Reino Unido o Canadá debe omitirse siempre.' }
    ]
  },
  {
    id: 'ai-tailoring-guide',
    locale: 'es',
    slug: 'adaptar-curriculum-oferta-empleo-ia',
    title: 'Cómo adaptar tu currículum a una oferta de empleo con IA sin sonar genérico',
    metaDescription: 'Método práctico en 4 pasos para usar prompts de IA y ajustar tu currículum a una vacante real sin inventar experiencia ni usar frases vacías.',
    quickAnswer: 'Para adaptar tu currículum con IA sin perder credibilidad, nunca pidas que "reescriba todo tu CV desde cero". Úsala primero para extraer los 8-10 requisitos reales de la oferta, compáralos con tu experiencia auténtica y ajusta solo los puntos relevantes con logros medibles y lenguaje natural.',
    updatedAt: '2026-12-12',
    readingTime: '6 min de lectura',
    sections: [
      {
        heading: '¿Por qué los currículums generados sin control por IA reciben pocas respuestas?',
        paragraphs: [
          'Cuando copias una oferta y pides a una IA que redacte tu CV completo, el texto suele llenarse de adjetivos genéricos ("profesional dinámico orientado a resultados") y responsabilidades que nunca desempeñaste.',
          'Quienes seleccionan personal detectan ese estilo repetitivo al instante. La inteligencia artificial aporta verdadero valor cuando actúa como herramienta de análisis entre tu historial real y los requisitos del puesto.'
        ]
      },
      {
        heading: '¿Cuál es el proceso en 4 pasos para adaptar tu CV con rigor?',
        paragraphs: [
          'Parte de un currículum maestro completo y sigue esta secuencia ordenada para cada candidatura prioritaria:'
        ],
        bullets: [
          'Paso 1 – Extrae los requisitos clave: pide a la IA que identifique herramientas, responsabilidades principales y términos exactos repetidos en la oferta.',
          'Paso 2 – Contrasta con tu CV maestro: detecta qué experiencias reales ya tienes pero formulaste con palabras distintas a las del anuncio.',
          'Paso 3 – Reescribe 3 o 4 logros con límites claros: indica en el prompt que use únicamente datos presentes en tu CV maestro, prohibiendo exageraciones.',
          'Paso 4 – Revisión en voz alta: lee cada línea y verifica que puedas defenderla con un ejemplo concreto en una entrevista.'
        ]
      },
      {
        heading: 'Comparación entre un prompt genérico y un prompt basado en hechos',
        paragraphs: [
          'La calidad de la respuesta cambia radicalmente cuando impones reglas claras al modelo.'
        ],
        table: {
          headers: ['Criterio', 'Prompt genérico ("Mejora mi CV")', 'Prompt estructurado con límites'],
          rows: [
            ['Fidelidad a los hechos', 'Suele inventar o exagerar habilidades', 'Se limita estrictamente a tu experiencia real'],
            ['Estilo de redacción', 'Clichés y adjetivos vacíos', 'Lenguaje profesional directo y natural'],
            ['Alineación con el puesto', 'Superficial', 'Incorpora la terminología exacta de la vacante'],
            ['Confianza en entrevista', 'Riesgo de preguntas incómodas', 'Cada viñeta corresponde a un caso real vivido']
          ]
        }
      }
    ],
    faqs: [
      { question: '¿Los reclutadores notan si usé IA para preparar mi currículum?', answer: 'Notan de inmediato las frases prefabricadas llenas de clichés. Si usas la IA para analizar la oferta y luego editas el texto con tu propia voz, el documento se percibe claro y profesional.' },
      { question: '¿Tengo que adaptar el CV para cada vacante a la que postulo?', answer: 'Dedica una adaptación profunda a las ofertas que mejor encajan contigo. Para puestos muy similares entre sí suele bastar con ajustar el resumen inicial y destacar las experiencias más afines.' },
      { question: '¿Adaptar el currículum garantiza conseguir entrevistas?', answer: 'Ningún método garantiza entrevistas ni contrataciones, ya que influyen factores internos de cada empresa y la competencia del mercado. Un CV bien enfocado simplemente evita que tu perfil pase desapercibido.' }
    ]
  }
];
