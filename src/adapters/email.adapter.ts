// Importamos el SDK de Resend
import { Resend } from "resend";

// Contrato - Define los datos del correo.
export interface EmailOptions {
  to: string;
  subject: string;
  text: string;
  replyTo: string;
}

// Contrato - Define cómo debe comportarse el adaptador.
export interface EmailProvider {
  sendEmail(options: EmailOptions): Promise<void>;
}

// Factory Function - Fabrica un adaptador configurado para utilizar Resend.
export const createResendAdapter = (apiKey: string): EmailProvider => {
  // Creamos una instancia de la clase Resend, proporcionándole nuestra clave API.
  const resend = new Resend(apiKey);

  // A partir de ese momento, la constante 'resend' contiene un objeto
  // que dispone de los métodos que ofrece el SDK.

  // Devolvemos el adaptador
  return {
    // Devolvemos un objeto que contiene un método llamado sendEmail.
    async sendEmail(options: EmailOptions): Promise<void> {
      // Ejecutamos la llamada al SDK de Resend
      const response = await resend.emails.send({
        from: "Masjid Hamza <noreply@masjidhamza.cat>",
        to: options.to,
        subject: options.subject,
        text: options.text,
        replyTo: options.replyTo,
      });

      // Si Resend devuelve un error, lanzamos una excepción.
      if (response.error) {
        throw new Error(response.error.message);
      }
    },
  };
};
