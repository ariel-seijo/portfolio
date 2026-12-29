export interface ProjectImage {
  src: string
  alt: string
}

export type ProjectStatus = "deployed" | "development"
export type ProjectCategory = "collaborative" | "personal"

export interface Project {
  id: string
  title: string
  status: ProjectStatus
  category: ProjectCategory
  description: string
  longDescription?: string
  accentColor?: string
  techStack: string[]
  images: ProjectImage[]
  demoUrl?: string
  codeUrl?: string
  featured?: boolean
}

export const PROJECTS: Project[] = [
  {
    id: "electroshop",
    title: "ElectroShop - Tienda de Hardware",
    status: "deployed",
    category: "personal",
    description:
      "Desarrollo full stack de ecommerce con carrito de compras, autenticación, gestión de inventario, panel de admin con CRUD propio y checkout simulado.",
    longDescription:
      "Una tienda virtual de productos de hardware que cuenta con autenticación de usuarios, carrito de compra con sincronización entre sesiones, checkout simulado, gestión de inventario y panel de administración con CRUD propio.",
    accentColor: "#0084ff",
    techStack: ["react", "nextjs", "typescript", "tailwindcss", "postgresql", "nodejs"],
    images: [
      { src: "/ecommerce-1.webp", alt: "Página principal de Electroshop" },
      { src: "/ecommerce-2.webp", alt: "Página de producto" },
      { src: "/ecommerce-3.webp", alt: "Página de productos y carrito de compras" },
      { src: "/ecommerce-4.webp", alt: "Proceso de compra en computadora y celular" },
      { src: "/ecommerce-5.webp", alt: "Dashboard de administrador con métricas" },
      { src: "/ecommerce-6.webp", alt: "Página de gestión de inventario" },
      { src: "/ecommerce-7.webp", alt: "Página de edición de producto" },
      { src: "/ecommerce-8.webp", alt: "Página de detalles de pedido" },
    ],
    demoUrl: "https://electroshop-store.vercel.app/",
    codeUrl: "https://github.com/ariel-seijo/electroshop",
    featured: true,
  },
  {
    id: "oid",
    title: "Oid Mortales - Test de Nivelación Inglés",
    status: "deployed",
    category: "personal",
    description:
      "Plataforma que combina inglés con historia argentina. Test nivelatorio con cuatro variantes de ejercicios, treinta en total, y resultados basados en el CEFR.",
    longDescription:
      "Plataforma de aprendizaje que busca cambiar la forma de enseñar y aprender, mezclando el idioma con la historia para aprender ambas al mismo tiempo. Actualmente se puede realizar un test de nivelación de inglés con cuatro tipo de ejercicios diferentes y temática de historia argentina, con resultados basados en el CEFR.",
    accentColor: "#00aeff",
    techStack: ["react", "nextjs", "typescript", "tailwindcss"],
    images: [
      { src: "/oid-1.webp", alt: "Página principal de Oid Mortales" },
      { src: "/oid-2.webp", alt: "Ejemplo 1 de ejercicio del test"},
      { src: "/oid-3.webp", alt: "Ejemplo 2 de ejercicio del test" },
      { src: "/oid-4.webp", alt: "Ejemplo 3 de ejercicio del test" },
      { src: "/oid-5.webp", alt: "Ejemplo 4 de ejercicio del test" },
      { src: "/oid-6.webp", alt: "Pagina de resultados del test de Oid Mortales" },
    ],
    demoUrl: "https://oidmortales.vercel.app/",
    codeUrl: "https://github.com/ariel-seijo/Oid-Mortales",
  },
  {
    id: "bit",
    title: "BiT - Orientación Personal",
    status: "deployed",
    category: "collaborative",
    description:
      "MVP de 5 semanas desarrollado en Simulación Laboral de No Country. Integra un agente de IA con la API de Groq que recomienda acciones según tu estado de ánimo, vacantes y cursos.",
    longDescription:
      "MVP de 5 semanas desarrollado en Simulación Laboral de No Country. Integra un agente de IA con la API de Groq que recomienda acciones según tu estado de ánimo, vacantes y cursos.",
    accentColor: "#0066ff",
    techStack: ["python", "fastapi", "typescript", "react", "vite", "postgresql", "supabase"],
    images: [
      { src: "/bit-1.webp", alt: "Landing page de BiT - Orientación Personal" },
      { src: "/bit-2.webp", alt: "Sección de test de orientación vocacional" },
      { src: "/bit-3.webp", alt: "Recomendaciones generadas por el agente de IA" },
      { src: "/bit-4.webp", alt: "Exploración de carreras y cursos disponibles" },
      { src: "/bit-5.webp", alt: "Detalle de perfil de usuario con intereses" },
      { src: "/bit-6.webp", alt: "Panel de vacantes y oportunidades laborales" },
      { src: "/bit-7.webp", alt: "Vista móvil del asistente de orientación" },
    ],
    demoUrl: "https://appbit-83.vercel.app/landing",
    codeUrl: "https://github.com/No-Country-simulation/S06-26-NC-Equipo-83",
  },
  {
    id: "physaflow",
    title: "PhysaFlow - Web de Reporte",
    status: "deployed",
    category: "collaborative",
    description:
      "MVP de 5 semanas desarrollado en Simulación Laboral de No Country. Una web de reporte que integra un chatbot IA, gráficos interactivos, descarga en PDF y dark mode.",
    longDescription:
      "MVP de 5 semanas desarrollado en Simulación Laboral de No Country. Una web de reporte que integra un chatbot IA, gráficos interactivos, descarga en PDF y dark mode.",
    accentColor: "#005f08",
    techStack: ["nextjs", "typescript", "groq", "tailwindcss", "pchart", "mdx"],
    images: [
      { src: "/pflow-1.webp", alt: "Vista principal de PhysaFlow - Web de Reporte" },
      { src: "/pflow-2.webp", alt: "Gráficos interactivos del reporte en PhysaFlow" },
      { src: "/pflow-3.webp", alt: "Chatbot IA integrado en PhysaFlow" },
      { src: "/pflow-4.webp", alt: "Vista en dark mode de PhysaFlow" },
    ],
    demoUrl: "https://physaflow-report.vercel.app/",
    codeUrl: "https://github.com/No-Country-simulation/S07-26-Team-30",
  },
  {
    id: "portfolio",
    title: "Portfolio de Desarrollador",
    status: "deployed",
    category: "personal",
    description:
      "Landing page con formulario de contacto funcional y secciones interactivas. Diseño sencillo y directo para encontrar la información rápidamente.",
    longDescription:
      "Portfolio personal estilo landing-page con formulario de contacto funcional y secciones interactivas. Diseño sencillo y directo para encontrar la información rápidamente.",
    accentColor: "var(--color-accent)",
    techStack: ["astro", "react", "typescript"],
    images: [
      { src: "/portfolio-1.webp", alt: "Vista principal de este portfolio" },
    ],
    demoUrl: "https://ariel-seijo.vercel.app",
    codeUrl: "https://github.com/ariel-seijo/portfolio",
  },
]
