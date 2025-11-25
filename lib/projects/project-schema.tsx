// lib/project/schemas.ts
import { z } from "zod";

/**
 * STEP 1 – Informations générales
 */
export const projectStep1Schema = z.object({
  videoUrl: z
    .string()
    .trim()
    .transform((v) => (v === "" ? undefined : v))
    .optional()
    .refine((v) => !v || /^https?:\/\/.+/.test(v), "Please enter a valid URL"),

  name: z.string().min(3, "Le nom du projet est requis"),
  category: z.string().min(1, "La catégorie est requise"),
  shortDescription: z
    .string()
    .min(10, "La description doit contenir au moins 10 caractères"),
  continent: z.string().min(2, "Le lieu est requis"),
});

/**
 * STEP 2 – Détails
 */
export const projectStep2Schema = z.object({
  financialGoal: z.string().min(1, "L'objectif financier est requis"),
  durationDays: z.string().min(1, "La durée est requise"),
  socialImpact: z
    .string()
    .min(1, "Veuillez préciser l'impact social du projet"),
  context: z.string().min(1, "Veuillez donner des éléments de contexte"),
  projectPresentation: z.string().min(1, "Veuillez présenter le projet"),
  ownerPresentation: z.string().min(1, "Veuillez vous présenter"),
  fundingTable: z.string().min(1, "Veuillez expliquer l'utilisation des fonds"),
  quote: z.string().optional(),
  faq: z.string().optional(),
  translationChoice: z.enum(["yes", "no"]),
});

/**
 * STEP 3 – Récompenses
 */
export const rewardSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Le nom est requis"),
  limitedQuantity: z.string().optional(),
  pledgedAmount: z.string().min(1, "Le montant est requis"),
  rewardDescription: z.string().min(1, "La description est requise"),
  shipping: z.string().optional(),
  expectedDelivery: z.string().optional(),
  longDescription: z.string().optional(),
});

export const projectStep3Schema = z.object({
  rewards: z.array(rewardSchema).min(1, "Ajoutez au moins une récompense"),
});

/**
 * STEP 4 – Site & réseaux sociaux
 */
export const projectStep4Schema = z.object({
  websiteUrl: z.string().optional(),
  facebookUrl: z.string().optional(),
  logoUrl: z.string().optional(),
  twitterUrl: z.string().optional(),
  instagramUrl: z.string().optional(),
});

/**
 * STEP 5 – Coordonnées bancaires
 */
export const projectStep5Schema = z.object({
  status: z.string().min(1, "Le statut est requis"),
  accountHolder: z.string().min(1, "Le titulaire du compte est requis"),
  street: z.string().min(1, "La rue est requise"),
  postalCode: z.string().min(1, "Le code postal est requis"),
  city: z.string().min(1, "La ville est requise"),
  country: z.string().min(1, "Le pays est requis"),
  phone: z.string().min(1, "Le téléphone est requis"),
  iban: z.string().min(1, "L'IBAN est requis"),
  bic: z.string().min(1, "Le BIC/SWIFT est requis"),
});

/**
 * STEP 6 – Traductions FR/EN (version simplifiée)
 */
export const projectStep6Schema = z.object({
  trNameFr: z.string().optional(),
  trDescriptionFr: z.string().optional(),
  trContextFr: z.string().optional(),
  trProjectPresentationFr: z.string().optional(),
  trOwnerPresentationFr: z.string().optional(),
  trFundingTableFr: z.string().optional(),
  trQuoteFr: z.string().optional(),
  trFaqFr: z.string().optional(),

  trNameEn: z.string().optional(),
  trDescriptionEn: z.string().optional(),
  trContextEn: z.string().optional(),
  trProjectPresentationEn: z.string().optional(),
  trOwnerPresentationEn: z.string().optional(),
  trFundingTableEn: z.string().optional(),
  trQuoteEn: z.string().optional(),
  trFaqEn: z.string().optional(),
});

/**
 * STEP 7 – Récapitulatif
 * (pas de champs en plus – on valide tout le schéma global)
 */

export const createProjectSchema = projectStep1Schema
  .merge(projectStep2Schema)
  .merge(projectStep3Schema)
  .merge(projectStep4Schema)
  .merge(projectStep5Schema)
  .merge(projectStep6Schema);

export type CreateProjectFormValues = z.infer<typeof createProjectSchema>;
