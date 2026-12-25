export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** South African numbers (082..., +27 82...) and full international numbers. */
export const isPhone = (v: string) => /^(?:0\d{9}|\+\d{8,15})$/.test(v.replace(/[\s()-]/g, ""));

export type Errors<T> = Partial<Record<keyof T, string>>;

export const contactErrors = (v: { name: string; email: string; phone?: string }, phoneRequired = false) => {
  const errors: { name?: string; email?: string; phone?: string } = {};
  if (v.name.trim().length < 2) errors.name = "Tell us your name";
  if (!isEmail(v.email)) errors.email = "Enter an email address such as name@example.com";
  if (v.phone !== undefined && (phoneRequired || v.phone.trim()) && !isPhone(v.phone)) errors.phone = "Enter a number such as 082 555 0134 or +44 7700 900123";
  return errors;
};
