// Este archivo le indica a Astro cómo debe gestionar
// nuestro contenido.
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { defineCollection, type SchemaContext } from "astro:content";

// Valida los metadatos con Zod
const blogSchema = ({ image }: SchemaContext) =>
  z.object({
    locale: z.enum(["ca", "es", "ar"]),
    translationKey: z.string().min(1),
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string(),
    category: z.string(),
    image: image().optional(),
    imageAlt: z.string().optional(),
    published: z.boolean().default(false),
  });

// Localiza los archivos md con glob (Loader)
const blogLoader = glob({
  // "**" - cualquier profundidad
  // "*" - cualquier nombre del archivo dentro del directorio
  // Extensión Markdown
  pattern: "**/*.md",
  base: "./src/content/blog", // Directorio inicio de búsqueda
});

// Definir la colección de contenido
const blog = defineCollection({
  loader: blogLoader,
  schema: blogSchema,
});

// Registrar las colecciones en Astro
export const collections = {
  blog,
};
