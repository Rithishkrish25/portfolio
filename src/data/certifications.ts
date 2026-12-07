/**
 * Certifications data file.
 *
 * HOW TO ADD A NEW CERTIFICATE
 * ─────────────────────────────
 * 1. Place the certificate image (JPG/PNG) or PDF in:
 *      portfolio/public/certificates/
 *    e.g. public/certificates/my-cert.jpg
 *
 * 2. Add a new entry to the CERTIFICATIONS array below:
 *
 *    {
 *      id:           "unique-id",          // kebab-case, used as React key
 *      title:        "Certificate Title",
 *      organisation: "Issuing Organisation",
 *      issueDate:    "Month YYYY",         // e.g. "January 2025"
 *      credentialUrl: "https://...",       // verification link (or "" if none)
 *      assetPath:    "/certificates/my-cert.jpg",  // path inside /public
 *      assetType:    "image",              // "image" | "pdf" | "none"
 *      placeholder:  false,               // set to true for sample entries
 *    },
 *
 * That's it. The Certifications component reads this array automatically.
 */

export interface Certificate {
  id: string;
  title: string;
  organisation: string;
  issueDate: string;
  credentialUrl: string;
  assetPath: string;          /* path relative to /public, or "" */
  assetType: "image" | "pdf" | "none";
  placeholder: boolean;       /* true = shown with a placeholder banner */
}

export const CERTIFICATIONS: Certificate[] = [
  /* ───────────────────────────────────────────────────────────────────────
   * PLACEHOLDER ENTRIES
   * These are sample entries so the section renders during development.
   * Replace each one with your real certificate details and remove the
   * placeholder: true flag (or delete placeholder entries entirely).
   * ─────────────────────────────────────────────────────────────────────── */
  {
    id: "placeholder-1",
    title: "Your Certificate Title",
    organisation: "Issuing Organisation",
    issueDate: "Month YYYY",
    credentialUrl: "",
    assetPath: "",
    assetType: "none",
    placeholder: true,
  },
  {
    id: "placeholder-2",
    title: "Your Certificate Title",
    organisation: "Issuing Organisation",
    issueDate: "Month YYYY",
    credentialUrl: "",
    assetPath: "",
    assetType: "none",
    placeholder: true,
  },
  {
    id: "placeholder-3",
    title: "Your Certificate Title",
    organisation: "Issuing Organisation",
    issueDate: "Month YYYY",
    credentialUrl: "",
    assetPath: "",
    assetType: "none",
    placeholder: true,
  },
];
