import { defineAction, ActionError } from "astro:actions";
import { contactSchema } from "@/schemas/contact.schema";
import { createResendAdapter } from "@/adapters/email.adapter";
import { createContactService } from "@/services/contact.service";

export const server = {
  sendContact: defineAction({
    accept: "json",
    input: contactSchema,

    handler: async (input) => {
      try {
        // Lógica del servidor
        const apiKey = import.meta.env.RESEND_API_KEY;
        if (!apiKey) {
          throw new Error("RESEND_API_KEY no configurada");
        }

        const emailProvider = createResendAdapter(apiKey);
        const contactService = createContactService(emailProvider);
        await contactService.sendContact(input);
        return {
          success: true,
        };
      } catch {
        console.error("Error en el servicio de contacto");
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message: "No se ha podido enviar el mensaje",
        });
      }
    },
  }),
};
