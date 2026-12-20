import { describe, expect, it, vi } from "vitest";
import { createContactService } from "./contact.service";
import type { ContactFormData } from "@/schemas/contact.schema";
import type { EmailProvider } from "@/adapters/email.adapter";

const validContact: ContactFormData = {
  name: "Persona de prueba",
  message: "Este es un mensaje válido de prueba.",
  email: "persona@example.com",
  subject: "general",
  privacy: "on",
  locale: "ca",
  website: "",
};

describe("contact service", () => {
  it("sends localized content through the injected provider", async () => {
    const sendEmail = vi.fn<EmailProvider["sendEmail"]>().mockResolvedValue();
    const service = createContactService({ sendEmail });

    await service.sendContact(validContact);

    expect(sendEmail).toHaveBeenCalledOnce();
    expect(sendEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: "mezquitahamzabcn@gmail.com",
        replyTo: validContact.email,
      }),
    );
  });

  it("propagates provider failures to the action boundary", async () => {
    const sendEmail = vi
      .fn<EmailProvider["sendEmail"]>()
      .mockRejectedValue(new Error("provider secret detail"));
    const service = createContactService({ sendEmail });

    await expect(service.sendContact(validContact)).rejects.toThrow(
      "provider secret detail",
    );
  });
});
