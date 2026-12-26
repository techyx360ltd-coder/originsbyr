export const CONTACT_DETAILS = {
  hours: "Mon-Sat, 9am-6pm EST",
  phone: "+1 888-234-1234",
  phoneHref: "tel:+18882341234",
  email: "touch@masonstore.com",
  emailHref: "mailto:touch@masonstore.com",
  addressLines: ["382 NE 191st St # 87394", "Miami"],
};

export const CONTACT_SUBJECTS = [
  { value: "general", label: "General enquiry" },
  { value: "order", label: "An order" },
  { value: "sizing", label: "Sizing and fit" },
  { value: "wholesale", label: "Wholesale" },
  { value: "returns", label: "Returns and exchanges" },
] as const;

export type ContactSubject = (typeof CONTACT_SUBJECTS)[number]["value"];

export function contactSubjectFromQuery(value: string | string[] | undefined): ContactSubject {
  const subject = Array.isArray(value) ? value[0] : value;
  if (subject === "wholesale" || subject === "bulk-orders") return "wholesale";
  if (subject === "order" || subject === "sizing" || subject === "returns") return subject;
  return "general";
}
