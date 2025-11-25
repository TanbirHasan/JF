import { z } from "zod";

/**
 * STEP 1 – Informations générales
 */
export const step1Schema = z.object({
  videoUrl: z.string().url("URL invalide").optional().or(z.literal("")),
  projectImages: z.array(z.string().url()).max(3).optional(), // URLs only
  projectType: z.enum(["crowdfunding", "timefunding", "crowdlending"]),
  name: z.string().min(3, "Le nom doit contenir au moins 3 caractères"),
  category: z.string().min(1, "La catégorie est requise"),
  description: z.string().min(10, "La description est trop courte"),
  continent: z.string().min(1, "Le lieu est requis"),
  mediaLicenseAccepted: z.boolean().refine((val) => val === true, {
    message:
      "Vous devez certifier que les images/vidéos vous appartiennent ou sont libres de droit.",
  }),
});

/**
 * STEP 2 – Détails
 */
export const step2Schema = z.object({
  financialGoal: z
    .number({
      invalid_type_error: "Montant invalide",
    })
    .positive("L'objectif doit être supérieur à 0"),
  durationDays: z
    .number({
      invalid_type_error: "Durée invalide",
    })
    .int()
    .positive("La durée doit être supérieure à 0"),
  socialImpact: z.string().min(5, "Merci de détailler l'impact social"),
  context: z.string().min(10, "Merci de préciser le contexte"),
  projectPresentation: z
    .string()
    .min(10, "Merci de présenter le projet clairement"),
  projectOwnerPresentation: z.string().min(10, "Merci de vous présenter"),
  fundingTable: z.string().optional(),
  quote: z.string().optional(),
  faq: z.string().optional(),
  translationChoice: z.enum(["fr_only", "fr_en"]),
});

/**
 * STEP 3 – Récompenses
 */

export const rewardSchema = z.object({
  id: z.string(), // local id for keying
  name: z.string().min(1, "Nom requis"),
  limitedQuantity: z
    .number({
      invalid_type_error: "Quantité invalide",
    })
    .int()
    .positive()
    .optional(),
  amount: z
    .number({
      invalid_type_error: "Montant invalide",
    })
    .positive("Montant requis"),
  shortDescription: z
    .string()
    .min(3, "Description trop courte")
    .max(240, "Description trop longue"),
  shippingInfo: z.string().optional(),
  deliveryDate: z.string().optional(),
  longDescription: z.string().optional(),
  imageUrl: z.string().url().optional(), // again, URL string, not File
});

export const step3Schema = z.object({
  rewards: z.array(rewardSchema).min(1, "Ajoutez au moins une récompense"),
});

/**
 * STEP 4 – Site web & réseaux sociaux
 */
export const step4Schema = z.object({
  logoUrl: z.string().url().optional(),
  websiteUrl: z.string().url("URL invalide").optional().or(z.literal("")),
  facebookUrl: z.string().url().optional().or(z.literal("")),
  twitterUrl: z.string().url().optional().or(z.literal("")),
  instagramUrl: z.string().url().optional().or(z.literal("")),
});

/**
 * STEP 5 – Coordonnées bancaires
 */
export const step5Schema = z.object({
  status: z.string().min(2, "Statut requis"),
  accountHolder: z.string().min(2, "Titulaire requis"),
  street: z.string().min(2, "Rue requise"),
  postalCode: z.string().min(2, "Code postal requis"),
  city: z.string().min(2, "Ville requise"),
  country: z.string().min(2, "Pays requis"),
  phone: z.string().min(5, "Téléphone requis"),
  iban: z.string().min(10, "IBAN requis"),
  bicSwift: z.string().min(6, "BIC/SWIFT requis"),
});

/**
 * STEP 6 – Traductions EN (simplifiée)
 * FR text comes from steps 1 & 2; here we only edit EN versions.
 */
export const step6Schema = z.object({
  name_en: z.string().optional(),
  description_en: z.string().optional(),
  context_en: z.string().optional(),
  projectPresentation_en: z.string().optional(),
  projectOwnerPresentation_en: z.string().optional(),
  fundingTable_en: z.string().optional(),
  quote_en: z.string().optional(),
  faq_en: z.string().optional(),
});

/**
 * STEP 7 – Récapitulatif
 * No extra fields, just a confirmation step.
 */

export const projectSchema = step1Schema
  .merge(step2Schema)
  .merge(step3Schema)
  .merge(step4Schema)
  .merge(step5Schema)
  .merge(step6Schema);

export type ProjectFormValues = z.infer<typeof projectSchema>;
export type RewardFormValues = z.infer<typeof rewardSchema>;
