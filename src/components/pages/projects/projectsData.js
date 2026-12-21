// Projects, NEWEST FIRST: add new ones at the top. The section shows four per page,
// so page 1 always holds the latest ones. Exception: No caigas sits second on purpose.
// Thumbnails are cropped to 2:1 from the top, the same ratio the cards show.
// **text** in descriptions is highlighted in gold.
const THUMBNAIL = "https://res.cloudinary.com/dl73hi4ir/image/upload/c_fill,g_north,w_800,h_400,f_auto,q_auto";

const projectsData = [
  {
    id: "vitrina",
    title: { en: "vitrina", es: "vitrina" },
    tag: { en: "Open source", es: "Código abierto" },
    url: "https://vitrina.nicolasboscasso.workers.dev/",
    image: "https://vitrina.nicolasboscasso.workers.dev/og.png",
    description: {
      en: "Turns an old Android phone into a desk display: clock, weather, GitHub activity, Claude usage and photos, fed by your Mac. **No accounts, no cloud**, paired over adb with an encrypted, certificate-pinned connection.",
      es: "Convierte un Android viejo en un display de escritorio: reloj, clima, actividad de GitHub, uso de Claude y fotos, alimentado por tu Mac. **Sin cuentas ni nube**, con pairing por adb y conexión cifrada con certificado fijado.",
    },
    stack: ["Python", "Kotlin", "Android", "JavaScript", "adb"],
  },
  {
    id: "no-caigas",
    title: "No caigas",
    tag: { en: "AWS hackathon", es: "Hackathon AWS" },
    url: "https://main.d3kq16olu307xn.amplifyapp.com/",
    image: "/no-caigas.webp",
    description: {
      en: "A web game that teaches older adults to spot message scams: two numbers claim to be your grandson and **one of them is lying**. You type your own question and an AI answers as both. I built the AWS backend, the levels, and the AI prompts and safety checks. Our entry for the AWS desde Cero hackathon.",
      es: "Un juego web que enseña a personas mayores a reconocer estafas por mensaje: dos números dicen ser tu nieto y **uno miente**. Escribís tu propia pregunta y una IA contesta por los dos. Hice el backend en AWS, los niveles, y los prompts y controles de la IA. Participamos con él en el Hackathon AWS desde Cero.",
    },
    partner: { name: "Paula Kunning", url: "https://github.com/paulakunning" },
    stack: ["React", "TypeScript", "AWS Amplify", "Lambda", "DynamoDB", "Bedrock"],
  },
  {
    id: "coronateonline",
    title: { en: "CoronaTeOnline", es: "CoronaTeOnline" },
    tag: { en: "Web app", es: "App web" },
    url: "https://coronateonline.vercel.app",
    image: "https://coronateonline.vercel.app/opengraph-image",
    description: {
      en: "A status market: you pay more than the current holder to take absurd, unique titles like **King of Córdoba**. **Real-time** prices and a kingdom map, with atomic Postgres RPCs and bots that keep the realm alive. Try it as a guest in one click.",
      es: "Un mercado de estatus: pagás más que el que lo tiene para quedarte con títulos únicos y absurdos como **Rey de Córdoba**. Precios y mapa del reino **en tiempo real**, con RPC atómicos en Postgres y bots que mantienen vivo el reino. Probalo como invitado con un clic.",
    },
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind"],
  },
  {
    id: "wp-updater",
    title: { en: "WP Updater", es: "WP Updater" },
    tag: { en: "Open source", es: "Código abierto" },
    url: "https://wp-updater-free-site.vercel.app",
    image: `https://res.cloudinary.com/dl73hi4ir/image/upload/v1792786017/screenshot_jpkqya.png`,
    description: {
      en: "Updates WordPress, plugins and themes across many sites over SSH, with a verified database backup before each one. Its landing runs the **real tool live in the browser**.",
      es: "Actualiza WordPress, plugins y temas en muchos sitios por SSH, con una copia verificada de la base de datos antes de cada uno. Su landing corre la **herramienta real en vivo en el navegador**.",
    },
    stack: ["Node.js", "Bash", "Docker", "WP-CLI", "JavaScript"],
  },
  {
    id: "twitter-clone",
    title: { en: "Twitter/X clone", es: "Clon de Twitter/X" },
    tag: { en: "AI challenge", es: "Challenge de IA" },
    url: "https://github.com/nicob201/twitter-clone",
    image: `${THUMBNAIL}/v1780950467/604680006-9fbe1bfd-7b49-4a6c-95c2-4e4f930a0fe7_h8nvii.png`,
    description: {
      en: "Authentication, social interactions, image uploads and Docker deployment. Over **93% test coverage** on the backend.",
      es: "Autenticación, interacciones sociales, carga de imágenes y despliegue con Docker. Más de **93% de cobertura** de tests en el backend.",
    },
    stack: ["React", "Express", "TypeScript", "PostgreSQL", "Prisma"],
  },
  {
    id: "ecommerce-api",
    title: { en: "E-commerce API", es: "API de e-commerce" },
    tag: { en: "Backend", es: "Backend" },
    url: "https://github.com/nicob201/backend_API_ecommerce",
    image: `${THUMBNAIL}/v1737764156/backend-api_1_ppwh3y.png`,
    description: {
      en: "Complete REST API for an e-commerce store.",
      es: "API REST completa para un e-commerce.",
    },
    stack: ["Node.js", "MongoDB"],
  },
  {
    id: "atelier-forma",
    title: "Atelier Forma",
    tag: { en: "Website", es: "Sitio web" },
    url: "https://atelier-forma-one.vercel.app/",
    image: `${THUMBNAIL}/v1777075165/atelier-forma_e9i8ow.jpg`,
    description: {
      en: "Website for an architecture firm.",
      es: "Sitio para un estudio de arquitectura.",
    },
    stack: ["React"],
  },
  {
    id: "lumident",
    title: "Lumident",
    tag: { en: "Website", es: "Sitio web" },
    url: "https://lumident.pixerum.com/",
    image: `${THUMBNAIL}/v1769893091/lumidentweb_yj0wo9.png`,
    description: {
      en: "Professional website.",
      es: "Sitio web profesional.",
    },
    stack: ["WordPress", "Elementor"],
  },
];

export default projectsData;
