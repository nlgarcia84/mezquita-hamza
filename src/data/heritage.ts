import type { Locale } from "@/i18n/types";

export type HeritageMilestoneId = "origins" | "registration" | "openDay" | "today";

export interface HeritageMilestone {
  id: HeritageMilestoneId;
  year: string;
}

interface HeritageMilestoneTranslation {
  year?: string;
  title: string;
  description: string;
  note?: string;
}

export const heritageMilestones: HeritageMilestone[] = [
  { id: "origins", year: "1999" },
  { id: "registration", year: "2001" },
  { id: "openDay", year: "2007" },
  { id: "today", year: "Actualidad" },
];

const heritageTranslations: Record<
  Locale,
  Record<HeritageMilestoneId, HeritageMilestoneTranslation>
> = {
  ca: {
    origins: {
      title: "Els nostres primers passos",
      description:
        "Segons la memòria de la nostra comunitat, la història de Masjid Hamza comença en una petita mesquita situada en un antic edifici del carrer d'Almenara Alta, número 12, al barri del Clot de Barcelona.",
      note: "Memòria comunitària pendent de confirmació documental.",
    },
    registration: {
      title: "Inscripció oficial",
      description:
        "El 6 de març de 2001, la mesquita va quedar inscrita al Registre d'Entitats Religioses del Ministeri de Justícia.",
      note: "Número d'inscripció: 001333.",
    },
    openDay: {
      title: "Una comunitat oberta",
      description:
        "La participació documentada en una jornada de portes obertes reflecteix una voluntat de trobada i de relació amb l'entorn.",
    },
    today: {
      year: "Actualitat",
      title: "Un nou futur",
      description:
        "Després de més d'un quart de segle de trajectòria, afrontem el repte d'adquirir un local més ampli per continuar creixent com a comunitat.",
      note: "El contracte de lloguer actual finalitza al maig.",
    },
  },
  es: {
    origins: {
      title: "Nuestros primeros pasos",
      description:
        "Según la memoria de nuestra comunidad, la historia de Masjid Hamza comienza en una pequeña mezquita situada en un antiguo edificio del carrer d'Almenara Alta, número 12, en el barrio del Clot de Barcelona.",
      note: "Memoria comunitaria pendiente de confirmación documental.",
    },
    registration: {
      title: "Inscripción oficial",
      description:
        "El 6 de marzo de 2001, la mezquita quedó inscrita en el Registro de Entidades Religiosas del Ministerio de Justicia.",
      note: "Número de inscripción: 001333.",
    },
    openDay: {
      title: "Una comunidad abierta",
      description:
        "La participación documentada en una jornada de puertas abiertas refleja una voluntad de encuentro y de relación con el entorno.",
    },
    today: {
      year: "Actualidad",
      title: "Un nuevo futuro",
      description:
        "Después de más de un cuarto de siglo de trayectoria, afrontamos el reto de adquirir un local más amplio para seguir creciendo como comunidad.",
      note: "El contrato de alquiler actual finaliza en mayo.",
    },
  },
  ar: {
    origins: {
      title: "خطواتنا الأولى",
      description:
        "بحسب ذاكرة مجتمعنا، بدأت قصة مسجد حمزة في مسجد صغير يقع في مبنى قديم في شارع Carrer d'Almenara Alta رقم 12، بحي إل كلوت في برشلونة.",
      note: "الذاكرة المجتمعية بانتظار التوثيق الرسمي.",
    },
    registration: {
      title: "التسجيل الرسمي",
      description:
        "في 6 مارس 2001، سُجّل المسجد رسميًا في سجلّ الهيئات الدينية التابع لوزارة العدل.",
      note: "رقم التسجيل: 001333.",
    },
    openDay: {
      title: "مجتمع منفتح",
      description:
        "تعكس المشاركة الموثّقة في يوم للأبواب المفتوحة رغبةً في اللقاء والتواصل مع المحيط.",
    },
    today: {
      year: "الحاضر",
      title: "مستقبل جديد",
      description:
        "بعد مسيرة تجاوزت ربع قرن، نواجه تحدّي شراء مقرّ أوسع لمواصلة النمو كمجتمع.",
      note: "ينتهي عقد الإيجار الحالي في شهر مايو.",
    },
  },
};

export const getHeritageMilestones = (locale: Locale) =>
  heritageMilestones.map((milestone) => ({
    ...milestone,
    ...heritageTranslations[locale][milestone.id],
    year: heritageTranslations[locale][milestone.id].year ?? milestone.year,
  }));

interface IdentityValueTranslation {
  title: string;
  description: string;
}

const identityTranslations: Record<Locale, IdentityValueTranslation[]> = {
  ca: [
    { title: "Fe i espiritualitat", description: "Un espai per a l'oració, la reflexió i la trobada amb allò essencial." },
    { title: "Coneixement i educació", description: "L'aprenentatge islàmic com a camí de creixement personal i col·lectiu." },
    { title: "Fraternitat i comunitat", description: "Vincles de suport i pertinença entre generacions i famílies." },
    { title: "Convivència i respecte", description: "Una presència compromesa amb el diàleg, el respecte i la vida compartida." },
    { title: "Futures generacions", description: "La responsabilitat de cuidar el llegat i obrir camí als nostres fills." },
  ],
  es: [
    { title: "Fe y espiritualidad", description: "Un espacio para la oración, la reflexión y el encuentro con lo esencial." },
    { title: "Conocimiento y educación", description: "El aprendizaje islámico como camino de crecimiento personal y colectivo." },
    { title: "Fraternidad y comunidad", description: "Vínculos de apoyo y pertenencia entre generaciones y familias." },
    { title: "Convivencia y respeto", description: "Una presencia comprometida con el diálogo, el respeto y la vida compartida." },
    { title: "Futuras generaciones", description: "La responsabilidad de cuidar el legado y abrir camino a nuestros hijos." },
  ],
  ar: [
    { title: "الإيمان والروحانية", description: "مساحة للصلاة والتأمل واللقاء مع جوهر الحياة." },
    { title: "المعرفة والتعليم", description: "التعلّم الإسلامي طريق للنمو الشخصي والجماعي." },
    { title: "الأخوّة والمجتمع", description: "روابط من الدعم والانتماء بين الأجيال والعائلات." },
    { title: "التعايش والاحترام", description: "حضور ملتزم بالحوار والاحترام والحياة المشتركة." },
    { title: "الأجيال القادمة", description: "مسؤولية رعاية الإرث وفتح الطريق أمام أبنائنا." },
  ],
};

export const getIdentityValues = (locale: Locale) => identityTranslations[locale];
