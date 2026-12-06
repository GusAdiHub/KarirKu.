import { safeHttpUrl } from "../../../lib/safe-http-url";
import { z } from "../../../lib/zod";
import { resumeDesignSchema } from "./design";

const idSchema = z
  .string()
  .min(1)
  .refine((id) => id === id.trim(), {
    message: "ID harus terisi dan tanpa spasi di awal atau akhir.",
  });
const optionalText = z.string().optional();
const datePattern = /^(?!0000)\d{4}(?:-(?:0[1-9]|1[0-2]))?$/;
const draftDate = z
  .string()
  .trim()
  .refine((value) => !value || datePattern.test(value), {
    message: "Isi tahun saja (YYYY) atau tahun dan bulan (YYYY-MM).",
  })
  .optional();
const isoDate = z.iso.date();
const draftDateWithDay = z
  .string()
  .trim()
  .refine(
    (value) =>
      !value ||
      datePattern.test(value) ||
      (!value.startsWith("0000-") && isoDate.safeParse(value).success),
    {
      message:
        "Isi tanggal yang valid dengan format YYYY-MM-DD, YYYY-MM, atau YYYY.",
    },
  )
  .optional();
const draftUrl = z
  .string()
  .trim()
  .refine((value) => !value || safeHttpUrl(value) !== null, {
    message: "Gunakan tautan HTTP atau HTTPS absolut tanpa kredensial.",
  })
  .optional();
const draftEmail = z
  .string()
  .trim()
  .pipe(
    z.union([
      z.literal(""),
      z.email({
        pattern: z.regexes.unicodeEmail,
        message: "Format email tidak valid.",
      }),
    ]),
  )
  .optional();
const phonePattern =
  /^\+?(?=[\p{Decimal_Number} ().-]*\p{Decimal_Number})[\p{Decimal_Number} ().-]+(?:(?:x|ext\.?|#) *\p{Decimal_Number}+)?$/iu;
const draftPhone = z
  .string()
  .trim()
  .refine((value) => !value || phonePattern.test(value), {
    message: "Format nomor telepon tidak valid.",
  })
  .optional();

export const personalSchema = z.strictObject({
  fullName: optionalText,
  professionalTitle: optionalText,
  email: draftEmail,
  phone: draftPhone,
  location: optionalText,
  linkedinUrl: draftUrl,
  githubUrl: draftUrl,
  portfolioUrl: draftUrl,
  summary: optionalText,
});

export const experienceSchema = z.strictObject({
  id: idSchema,
  company: optionalText,
  title: optionalText,
  employmentType: optionalText,
  location: optionalText,
  startDate: draftDateWithDay,
  endDate: draftDateWithDay,
  current: z.boolean().default(false),
  description: optionalText,
  achievements: z.array(z.string()).default([]),
});

export const educationSchema = z.strictObject({
  id: idSchema,
  institution: optionalText,
  degree: optionalText,
  field: optionalText,
  startDate: draftDate,
  endDate: draftDate,
  current: z.boolean().optional(),
  gpa: optionalText,
  description: optionalText,
});

export const organizationSchema = z.strictObject({
  id: idSchema,
  name: optionalText,
  position: optionalText,
  startDate: draftDate,
  endDate: draftDate,
  responsibilities: optionalText,
  achievements: z.array(z.string()).default([]),
});

export const skillSchema = z.strictObject({
  id: idSchema,
  name: optionalText,
  category: z.enum(["technical", "soft", "tools", "languages"]).optional(),
});

export const projectSchema = z.strictObject({
  id: idSchema,
  name: optionalText,
  role: optionalText,
  description: optionalText,
  technologies: z.array(z.string()).default([]),
  url: draftUrl,
  repositoryUrl: draftUrl,
});

export const certificationSchema = z.strictObject({
  id: idSchema,
  name: optionalText,
  issuer: optionalText,
  issueDate: draftDateWithDay,
  expirationDate: draftDateWithDay,
  credentialUrl: draftUrl,
});

export const collections = [
  "experience",
  "education",
  "organizations",
  "skills",
  "projects",
  "certifications",
] as const;

export const resumeSchema = z
  .strictObject({
    schemaVersion: z.literal(1),
    id: idSchema,
    title: z.string().default(""),
    createdAt: z.iso.datetime({ offset: true }),
    updatedAt: z.iso.datetime({ offset: true }),
    personal: personalSchema.default({}),
    experience: z.array(experienceSchema).default([]),
    education: z.array(educationSchema).default([]),
    organizations: z.array(organizationSchema).default([]),
    skills: z.array(skillSchema).default([]),
    projects: z.array(projectSchema).default([]),
    certifications: z.array(certificationSchema).default([]),
    design: resumeDesignSchema.prefault({}),
    photoRef: idSchema.optional(),
  })
  .superRefine((resume, context) => {
    const seen = new Set<string>();
    for (const collection of collections) {
      resume[collection].forEach(({ id }, index) => {
        if (seen.has(id)) {
          context.addIssue({
            code: "custom",
            path: [collection, index, "id"],
            message: "ID entri tidak boleh berulang.",
          });
        }
        seen.add(id);
      });
    }
  });

export type Resume = z.infer<typeof resumeSchema>;

export function isInternship(employmentType?: string): boolean {
  const type = employmentType?.trim().toLowerCase();
  return type === "magang" || type === "internship";
}

export function createCvId() {
  return globalThis.crypto.randomUUID();
}

export function createResume(): Resume {
  const now = new Date().toISOString();
  return resumeSchema.parse({
    schemaVersion: 1,
    id: createCvId(),
    createdAt: now,
    updatedAt: now,
  });
}
