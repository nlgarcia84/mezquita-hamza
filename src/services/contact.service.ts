// Su responsabilidad será:

// recibir los datos del formulario,
// preparar el correo y
// llamar al adaptador.

import type { ContactFormData } from "../schemas/contact.schema";
import type { EmailOptions, EmailProvider } from "../adapters/email.adapter";
import { getDictionary } from "../i18n/utils";

// Estamos aplicando inyección de dependencias,
// porque el servicio recibe el adaptador en lugar de crearlo internamente.
export const createContactService = (emailProvider: EmailProvider) => {
  return {
    async sendContact(data: ContactFormData): Promise<void> {
      const dictionary = getDictionary(data.locale);
      const form = dictionary.contact.form;
      const nameLabel = form.nameLabel;
      const emailLabel = form.emailLabel;
      const subjectFieldLabel = form.subjectLabel;
      const subjectLabel = form.subjects[data.subject];
      const messageLabel = form.messageLabel;
      const emailHeading = form.emailHeading;
      const email: EmailOptions = {
        to: "mezquitahamzabcn@gmail.com",
        subject: `[Masjid Hamza] ${subjectLabel}`,
        text: `${emailHeading}

${nameLabel}: ${data.name}
${emailLabel}: ${data.email}
${subjectFieldLabel}: ${subjectLabel}

${messageLabel}:
${data.message}`,

        replyTo: data.email,
      };
      await emailProvider.sendEmail(email);
    },
  };
};
