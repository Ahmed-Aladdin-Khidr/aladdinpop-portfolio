// Shared by the contact form (browser) and functions/api/contact.ts (server). Keep it dependency-free.

export const TOPICS = [
  { value: "project", label: "Project" },
  { value: "collaboration", label: "Collaboration" },
  { value: "question", label: "Question" },
  { value: "other", label: "Other" },
] as const;

export type Topic = (typeof TOPICS)[number]["value"];
export type ContactInput = { name: string; email: string; topic: string; message: string };
export type ContactField = keyof ContactInput;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 2000;
export const MIN_FILL_MS = 3000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateField(field: ContactField, raw: string): string | undefined {
  const v = raw.trim();
  switch (field) {
    case "name":
      return v.length < 2 || v.length > 80 ? "Please enter your name." : undefined;
    case "email":
      return !EMAIL_RE.test(v) || v.length > 254 ? "Please enter a valid email, like name@example.com." : undefined;
    case "topic":
      return TOPICS.some((t) => t.value === v) ? undefined : "Please choose a topic.";
    case "message":
      if (v.length < MESSAGE_MIN) return `Please write at least ${MESSAGE_MIN} characters.`;
      if (v.length > MESSAGE_MAX) return `Please keep it under ${MESSAGE_MAX} characters.`;
      return undefined;
  }
}

export const FIELDS: ContactField[] = ["name", "email", "topic", "message"];

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  for (const f of FIELDS) {
    const e = validateField(f, input[f] ?? "");
    if (e) errors[f] = e;
  }
  return errors;
}
