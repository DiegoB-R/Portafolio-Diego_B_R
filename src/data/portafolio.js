/* =====================================================================
   EDITA AQUÍ TU INFORMACIÓN. Todo el sitio se arma a partir de esto.
   - Deja "sitio" o "codigo" vacío ("") si el proyecto no tiene; el botón no aparece.
   - "visual" elige la ilustración: "kinetic", "web", "memora", "api" o "tablero".
   - "imagen" es una ruta dentro de public/ (ej. "img/primerpaso.jpg").
   - El orden del arreglo es el orden del carrusel.
   ===================================================================== */
export default {
  correo: 'bymazzing1@gmail.com',
  github: 'DiegoB-R',

  proyectos: [
    {
      nombre: 'Kinetic',
      tipo: 'App móvil para gimnasio',
      descripcion: 'Organiza rutinas de entrenamiento y muestra el progreso con métricas de rendimiento. Interfaz pensada para usarse en pleno ejercicio, con compilaciones nativas para Android e iOS. Hecha en equipo con Erick Vargas como Dual Core Labs.',
      etiquetas: ['React Native', 'Expo', 'Supabase', 'Firebase', 'EAS'],
      sitio: '', // kinetic.erickvargas.dev da 404; vuelve a ponerla cuando funcione
      codigo: 'https://github.com/evargasdev/kinetic',
      visual: 'kinetic',
      imagen: 'img/kinetic-icono.jpg',
      escena: '#0c0e10'
    },
    {
      nombre: 'PrimerPaso',
      tipo: 'Plataforma web de empleo',
      descripcion: 'Conecta a estudiantes y recién egresados con empresas que buscan talento para prácticas, becas y empleos, con búsqueda por área, modalidad y ubicación.',
      etiquetas: ['Astro', 'JavaScript', 'PostgreSQL', 'Vercel'],
      sitio: 'https://major-magnitude.vercel.app',
      codigo: 'https://github.com/DiegoB-R/PrimerPaso-Demo',
      visual: 'web',
      imagen: 'img/primerpaso.jpg',
      escena: '#7a0f3d'
    },
    {
      nombre: 'RubaStudio API',
      tipo: 'API de autenticación',
      descripcion: 'API serverless para RubaStudio: inicio de sesión, perfil, renovación silenciosa y cierre de sesión con tokens JWT firmados con RSA. Valida cada petición con Zod antes de tocar la lógica de negocio.',
      etiquetas: ['TypeScript', 'Node.js', 'Express', 'JWT', 'Zod', 'Vercel'],
      sitio: '',
      codigo: 'https://github.com/DiegoB-R/RubaStudioAPI',
      visual: 'api',
      escena: '#2b2bf5'
    },
    {
      nombre: 'Memora',
      tipo: 'App Android de estudio',
      descripcion: 'Tarjetas de estudio con repetición espaciada: el algoritmo SM-2 programa cada tarjeta justo antes de que la olvides. Funciona sin conexión, con rachas diarias, estadísticas y tema claro y oscuro.',
      etiquetas: ['Kotlin', 'Jetpack Compose', 'Room', 'MVVM', 'Coroutines'],
      sitio: '',
      codigo: 'https://github.com/DiegoB-R/Memora',
      visual: 'memora',
      escena: '#1f6f5c'
    },
    {
      nombre: 'GI Rowan',
      tipo: 'Sistema interno para Rowan Networks',
      descripcion: 'Gestor de inventarios y bitácora de actividades: equipos, líneas, licencias y vales de entrada, salida y préstamo. Migré el sistema legado a Vue 3 con un backend nuevo, sin detener la operación diaria.',
      etiquetas: ['Vue 3', 'Vite', 'Express', 'PostgreSQL', 'Docker', 'Debian'],
      sitio: '',
      codigo: '',
      nota: 'Proyecto privado del cliente',
      visual: 'tablero',
      escena: '#14163a'
    },
    {
      nombre: 'Este portafolio',
      tipo: 'Sitio web personal',
      descripcion: 'El sitio que estás viendo. Hecho con componentes de Vue 3 y Vite: nombre cinético con fuentes variables, carrusel que se maneja con teclado o deslizando, y publicación automática en GitHub Pages con cada cambio.',
      etiquetas: ['Vue 3', 'Vite', 'CSS', 'GitHub Actions', 'GitHub Pages'],
      sitio: 'https://diegob-r.github.io/Portafolio-Diego_B_R/',
      codigo: 'https://github.com/DiegoB-R/Portafolio-Diego_B_R',
      visual: 'web',
      imagen: 'img/portafolio.jpg',
      escena: '#ffd447'
    }
    // Agrega más proyectos copiando uno de los bloques de arriba.
  ],

  // Sección "Qué ofrezco". "ejemplos" son nombres de proyectos de arriba que lo respaldan.
  servicios: [
    {
      titulo: 'Apps móviles',
      descripcion: 'Apps para Android e iOS con React Native y Expo, o nativas en Kotlin. Guardan los datos en el teléfono para seguir funcionando sin conexión y se publican en las tiendas.',
      ejemplos: ['Kinetic', 'Memora']
    },
    {
      titulo: 'Plataformas y sitios web',
      descripcion: 'Sitios y plataformas rápidos que se adaptan a cualquier pantalla, con búsquedas y filtros para que la gente encuentre lo que busca, y publicados en la nube.',
      ejemplos: ['PrimerPaso', 'Este portafolio']
    },
    {
      titulo: 'Sistemas internos a la medida',
      descripcion: 'Inventarios, bitácoras y paneles hechos para cómo trabaja tu equipo. También modernizo sistemas viejos sin detener la operación del día a día.',
      ejemplos: ['GI Rowan']
    },
    {
      titulo: 'APIs y backend',
      descripcion: 'El servidor detrás de tu app: inicio de sesión seguro, reglas de negocio y bases de datos PostgreSQL, listo para conectarse con web y móvil.',
      ejemplos: ['RubaStudio API']
    }
  ],

  // Cómo construyo: lo que hace que una app aguante el uso real
  principios: [
    { titulo: 'Datos validados', texto: 'Cada petición se revisa antes de tocar la base de datos, así un error de captura no rompe nada.' },
    { titulo: 'Sesiones seguras', texto: 'Inicio de sesión con tokens firmados que se renuevan solos y se pueden cerrar en cualquier momento.' },
    { titulo: 'Funciona sin conexión', texto: 'Cuando hace falta, la app sigue trabajando sin internet y no pierde lo que el usuario hizo.' },
    { titulo: 'Publicación automática', texto: 'Cada cambio se compila y se publica solo, con contenedores Docker o en la nube.' }
  ],

  stack: [
    { area: 'Web', items: ['Vue 3', 'Vite', 'Astro', 'JavaScript', 'TypeScript', 'HTML', 'CSS'] },
    { area: 'Móvil', items: ['React Native', 'Expo', 'Kotlin', 'Jetpack Compose'] },
    { area: 'Backend', items: ['Node.js', 'Express', 'APIs REST', 'JWT', 'Java', 'Python'] },
    { area: 'Datos', items: ['PostgreSQL', 'Supabase', 'Firebase', 'Room / SQLite'] },
    { area: 'Despliegue y herramientas', items: ['Docker', 'Vercel', 'GitHub Actions', 'EAS', 'Linux / Debian', 'Git'] }
  ]
}
