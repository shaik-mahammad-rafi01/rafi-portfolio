export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  credentialUrl?: string;
}

export const certifications: Certification[] = [
  {
    title: "Stripe Certified Associate Developer",
    issuer: "Stripe",
    date: "June 2026",
    credentialId: "186040837",
  },
  {
    title: "Stripe Certified Professional Developer",
    issuer: "Stripe",
    date: "June 2026",
    credentialId: "186654513",
  },
  {
    title: "Stripe Certified Billing Developer",
    issuer: "Stripe",
    date: "June 2026",
    credentialId: "186694630",
  },
];
