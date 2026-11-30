export const padIndex = (index: number) => String(index + 1).padStart(2, "0");

export const joinStack = (stack: string[]) => stack.join("  /  ");

export const toTelHref = (phone: string) =>
  `tel:${phone.replace(/[^+\d]/g, "")}`;

export const toMailHref = (email: string) => `mailto:${email}`;
