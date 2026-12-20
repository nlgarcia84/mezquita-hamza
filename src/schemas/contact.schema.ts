import { z } from "astro/zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  message: z.string().trim().min(10).max(1000),
  email: z.string().trim().pipe(z.email()),
  subject: z.enum([
    "general",
    "donations",
    "education",
    "islam",
    "community",
    "other",
  ]),
  privacy: z.literal("on"),
  locale: z.enum(["ca", "es", "ar"]),
  website: z.literal(""),
});

// Tipo inferido de Zod - Define los datos que vienen del Formulario
// Si modificamos el esquema, el tipo se modifica automaticamente
export type ContactFormData = z.infer<typeof contactSchema>;
