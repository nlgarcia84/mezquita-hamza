export interface HeritageMilestone {
  year: string;
  title: string;
  description: string;
  note?: string;
}

export const heritageMilestones: HeritageMilestone[] = [
  {
    year: "1999",
    title: "Nuestros primeros pasos",
    description:
      "Según la memoria de nuestra comunidad, la historia de Masjid Hamza comienza en una pequeña mezquita situada en un antiguo edificio del carrer d'Almenara Alta, número 12, en el barrio del Clot de Barcelona.",
    note: "Memoria comunitaria pendiente de confirmación documental.",
  },
  {
    year: "2001",
    title: "Inscripción oficial",
    description:
      "El 6 de marzo de 2001, la mezquita quedó inscrita en el Registro de Entidades Religiosas del Ministerio de Justicia.",
    note: "Número de inscripción: 001333.",
  },
  {
    year: "2007",
    title: "Una comunidad abierta",
    description:
      "La participación documentada en una jornada de puertas abiertas refleja una voluntad de encuentro y de relación con el entorno.",
  },
  {
    year: "Actualidad",
    title: "Un nuevo futuro",
    description:
      "Después de más de un cuarto de siglo de trayectoria, afrontamos el reto de adquirir un local más amplio para seguir creciendo como comunidad.",
    note: "El contrato de alquiler actual finaliza en mayo.",
  },
];

export const identityValues = [
  {
    title: "Fe y espiritualidad",
    description: "Un espacio para la oración, la reflexión y el encuentro con lo esencial.",
  },
  {
    title: "Conocimiento y educación",
    description: "El aprendizaje islámico como camino de crecimiento personal y colectivo.",
  },
  {
    title: "Fraternidad y comunidad",
    description: "Vínculos de apoyo y pertenencia entre generaciones y familias.",
  },
  {
    title: "Convivencia y respeto",
    description: "Una presencia comprometida con el diálogo, el respeto y la vida compartida.",
  },
  {
    title: "Futuras generaciones",
    description: "La responsabilidad de cuidar el legado y abrir camino a nuestros hijos.",
  },
] as const;
