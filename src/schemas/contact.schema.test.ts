import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact.schema";

const validContact = {
  name: "Persona de prueba",
  message: "Este es un mensaje válido de prueba.",
  email: "persona@example.com",
  subject: "general" as const,
  privacy: "on" as const,
  locale: "ca" as const,
  website: "",
};

describe("contactSchema", () => {
  it("accepts a human submission with an empty honeypot", () => {
    expect(contactSchema.safeParse(validContact).success).toBe(true);
  });

  it("rejects a submission that fills the honeypot", () => {
    expect(
      contactSchema.safeParse({ ...validContact, website: "https://spam.test" })
        .success,
    ).toBe(false);
  });

  it("rejects requests that omit the honeypot field", () => {
    const { website: _website, ...withoutHoneypot } = validContact;
    expect(contactSchema.safeParse(withoutHoneypot).success).toBe(false);
  });
});
