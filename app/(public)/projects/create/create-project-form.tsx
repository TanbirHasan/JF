"use client";

import React, { useMemo, useState } from "react";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  Facebook,
  Home,
  Instagram,
  Trash2,
  Twitter,
  Upload,
} from "lucide-react";

import { Form } from "@/components/ui/form";
import FormInput from "@/components/ui/form/form-input";
import FormTextarea from "@/components/ui/form/form-textarea";
import { Button } from "@/components/ui/button";

import {
  createProjectSchema,
  type CreateProjectFormValues,
  projectStep1Schema,
  projectStep2Schema,
  projectStep3Schema,
  projectStep4Schema,
  projectStep5Schema,
  projectStep6Schema,
  rewardSchema,
} from "@/lib/projects/project-schema";

import useZodForm from "@/hooks/use-zod-form";
import { api } from "@/lib/api/client";
import { v4 as uuid } from "uuid";
import { useProjectDraftStore } from "@/lib/projects/project-draft-store";
import { useFormContext } from "react-hook-form";
import RichTextEditor from "@/components/ui/rich-text-editor";

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

interface UploadApiResponse {
  success: boolean;
  url: string;
}

interface ApiError {
  message?: string;
}

interface ProjectDraftStoreShape {
  data: Partial<CreateProjectFormValues>;
  currentStep: number;
  setStep: (step: number) => void;
  updateData: (values: Partial<CreateProjectFormValues>) => void;
  reset: () => void;
  projectImageUrls: string[];
  rewardImageUrls: Record<string, string>;
  setProjectImageUrls: (urls: string[]) => void;
  setRewardImageUrl: (rewardId: string, url: string) => void;
}

type CreateProjectWithImages = CreateProjectFormValues & {
  projectImageUrls: string[];
  rewardImageUrls: Record<string, string>;
};

const STEP_COUNT = 7;

const stepSchemas: Record<number, z.ZodTypeAny> = {
  1: projectStep1Schema,
  2: projectStep2Schema,
  3: projectStep3Schema,
  4: projectStep4Schema,
  5: projectStep5Schema,
  6: projectStep6Schema,
  7: createProjectSchema,
};

const stepTitles: Record<number, string> = {
  1: "Créer mon projet : Informations générales",
  2: "Créer mon projet : Détails",
  3: "Créer mon projet : Les récompenses",
  4: "Créer mon projet : Site web et réseaux sociaux",
  5: "Créer mon projet : Coordonnées",
  6: "Créer mon projet : Traductions",
  7: "Créer mon projet : Récapitulatif",
};

/* ------------------------------------------------------------------ */
/* Helper: upload to S3 via backend API                               */
/* ------------------------------------------------------------------ */

async function uploadFileToS3(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api<UploadApiResponse>("/upload", {
    method: "POST",
    body: formData,
  });

  if (!response.success || !response.url) {
    throw new Error("Échec du téléversement du fichier");
  }

  return response.url;
}

/* ------------------------------------------------------------------ */
/* Main Component                                                     */
/* ------------------------------------------------------------------ */

export default function CreateProjectForm() {
  const router = useRouter();

  const {
    data: draftData,
    currentStep,
    setStep,
    updateData,
    reset,
    projectImageUrls,
    rewardImageUrls,
    setProjectImageUrls,
  } = useProjectDraftStore() as ProjectDraftStoreShape;

  const [isUploadingProjectImages, setIsUploadingProjectImages] =
    useState<boolean>(false);

  const form = useZodForm<CreateProjectFormValues>({
    mode: "onChange",
    zodSchema: createProjectSchema,
    defaultValues: {
      // step 1
      videoUrl: "",
      name: "",
      category: "",
      shortDescription: "",
      continent: "",
      // step 2
      financialGoal: "",
      durationDays: "",
      socialImpact: "",
      context: "",
      projectPresentation: "",
      ownerPresentation: "",
      fundingTable: "",
      quote: "",
      faq: "",
      translationChoice: draftData.translationChoice ?? "no",

      // step 3
      rewards: [
        {
          id: uuid(),
          name: "",
          limitedQuantity: "",
          pledgedAmount: "",
          rewardDescription: "",
          shipping: "",
          expectedDelivery: "",
          longDescription: "",
        },
      ],
      // step 4
      websiteUrl: "",
      facebookUrl: "",
      twitterUrl: "",
      instagramUrl: "",
      // step 5
      status: "",
      accountHolder: "",
      street: "",
      postalCode: "",
      city: "",
      country: "",
      phone: "",
      iban: "",
      bic: "",
      // step 6
      trNameFr: "",
      trDescriptionFr: "",
      trContextFr: "",
      trProjectPresentationFr: "",
      trOwnerPresentationFr: "",
      trFundingTableFr: "",
      trQuoteFr: "",
      trFaqFr: "",
      trNameEn: "",
      trDescriptionEn: "",
      trContextEn: "",
      trProjectPresentationEn: "",
      trOwnerPresentationEn: "",
      trFundingTableEn: "",
      trQuoteEn: "",
      trFaqEn: "",
      // merge persisted draft
      ...draftData,
    },
  });

  const mutation = useMutation<unknown, ApiError, CreateProjectWithImages>({
    mutationFn: async (values: CreateProjectWithImages) => {
      // send JSON including image URLs
      return api<unknown>("/projects", {
        method: "POST",
        body: JSON.stringify(values),
      });
    },
    onSuccess: () => {
      reset();
      router.push("/dashboard"); // adjust route as needed
    },
  });

  const progressPercent = useMemo(
    () => Math.round((currentStep / STEP_COUNT) * 100),
    [currentStep]
  );

  const goToStep = async (nextStep: number) => {
    const values = form.getValues();

    if (nextStep > currentStep) {
      const schema = stepSchemas[currentStep];
      const result = schema.safeParse(values);

      if (!result.success) {
        result.error.issues.forEach((issue) => {
          const path = issue.path.join(".");
          form.setError(path as keyof CreateProjectFormValues, {
            message: issue.message,
          });
        });
        return;
      }
    }

    updateData(values);
    setStep(nextStep);
  };

  const handleNext = () => {
    if (currentStep < STEP_COUNT) {
      void goToStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      void goToStep(currentStep - 1);
    }
  };

  const handleSubmit = (values: CreateProjectFormValues) => {
    const payload: CreateProjectWithImages = {
      ...values,
      projectImageUrls,
      rewardImageUrls,
    };

    mutation.mutate(payload);
  };

  const handleProjectImagesChangeIndexed = async (
    event: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    if (!event.target.files?.length) return;

    const file = event.target.files[0];
    setIsUploadingProjectImages(true);

    try {
      const url = await uploadFileToS3(file);
      const updated = [...projectImageUrls];
      updated[index] = url;
      setProjectImageUrls(updated);
    } finally {
      setIsUploadingProjectImages(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCF5E9] flex justify-center py-10">
      <div className="w-full max-w-[1200px] bg-white rounded-4xl shadow-[0_18px_40px_rgba(0,0,0,0.06)] p-6 md:p-8 lg:p-10">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold text-[#3E2207]">
              {stepTitles[currentStep]}
            </h1>
            <p className="text-xs text-[#A27B57] mt-1">
              Page {currentStep} sur {STEP_COUNT} ({progressPercent}%)
            </p>
          </div>
          <Stepper currentStep={currentStep} />
        </div>

        {/* Form */}
        <Form formMethods={form} onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-white rounded-3xl px-6 py-6 md:px-8 md:py-8">
            {currentStep === 1 && (
              <Step1General
                projectImageUrls={projectImageUrls}
                isUploading={isUploadingProjectImages}
                onFileChange={handleProjectImagesChangeIndexed}
              />
            )}

            {currentStep === 2 && <Step2Details />}

            {currentStep === 3 && <Step3Rewards />}

            {currentStep === 4 && <Step4Social />}

            {currentStep === 5 && <Step5Bank />}

            {currentStep === 6 && <Step6Translations />}

            {currentStep === 7 && <Step7Recap />}
          </div>

          {/* Footer nav */}
          <div className="flex items-center justify-between pt-2">
            <p className="text-xs text-[#A27B57]">
              Page {currentStep} of {STEP_COUNT} ({progressPercent}%)
            </p>
            <div className="flex gap-3">
              <Button
                type="button"
                variant="ghost"
                className="rounded-full bg-[#E5E5E5] text-[#3E2207] px-6 py-2 text-sm disabled:opacity-40"
                onClick={handlePrevious}
                disabled={currentStep === 1 || mutation.isPending}
              >
                Précédent
              </Button>

              {currentStep < STEP_COUNT && (
                <Button
                  type="button"
                  className="rounded-full bg-[#F77A3D] hover:bg-[#f26c2a] text-white px-8 py-2 text-sm disabled:opacity-60"
                  onClick={handleNext}
                  disabled={mutation.isPending}
                >
                  Suivant
                </Button>
              )}

              {currentStep === STEP_COUNT && (
                <Button
                  type="submit"
                  className="rounded-full bg-[#F77A3D] hover:bg-[#f26c2a] text-white px-8 py-2 text-sm disabled:opacity-60"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? "Envoi en cours..." : "Terminer"}
                </Button>
              )}
            </div>
          </div>
        </Form>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stepper                                                            */
/* ------------------------------------------------------------------ */

function Stepper({ currentStep }: { currentStep: number }) {
  const steps = [1, 2, 3, 4, 5, 6, 7];

  return (
    <div className="relative w-2/4 mt-6">
      {/* Full grey line */}
      <div className="absolute top-2 left-0 right-0 h-0.5 bg-[#E5E5E5] z-0" />

      {/* Completed orange line */}
      <div
        className="absolute top-1.5 h-1 bg-[#F77A3D] z-10 transition-all duration-300"
        style={{
          width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
        }}
      />

      {/* Steps */}
      <div className="relative z-20 flex justify-between">
        {steps.map((step) => {
          const isDone = step < currentStep;
          const isActive = step === currentStep;

          // Colors based on status
          const bg = isActive
            ? "#F77A3D" // orange
            : isDone
            ? "#4A2B0D" // dark brown
            : "#D9D9D9"; // light grey

          return (
            <div key={step} className="flex flex-col items-center gap-1">
              {/* Dot */}
              <div
                className="w-4 h-4 rounded-full transition-all"
                style={{ backgroundColor: bg }}
              />

              {/* Step Number */}
              <span
                className={`text-[10px] ${
                  isActive
                    ? "text-[#F77A3D]"
                    : isDone
                    ? "text-[#4A2B0D]"
                    : "text-[#BFBFBF]"
                }`}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STEP 1                                                             */
/* ------------------------------------------------------------------ */

/* STEP 1 — UPDATED IMAGE UPLOAD SECTION (3 separate boxes) */

/* STEP 1 — Corrected + includes ALL previous form inputs + new 3 image boxes */

interface Step1Props {
  projectImageUrls: string[];
  isUploading: boolean;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>, index: number) => void;
}

function Step1General({
  projectImageUrls,
  isUploading,
  onFileChange,
}: Step1Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-8">
      {/* LEFT SIDE — KEEP EVERYTHING EXACTLY LIKE BEFORE */}
      <div className="space-y-4">
        <FormInput
          name="videoUrl"
          label="URL de la Vidéo"
          placeholder='Indiquez une URL adaptée à une intégration dans une "iframe"'
          className="bg-white border border-[#F77A3D] rounded-xl px-4 py-2 text-sm"
        />

        <div className="text-[11px] text-[#8E8E8E] space-y-1">
          <p className="font-semibold text-[#3E2207]">Type de Projet</p>
          <p>
            <span className="font-semibold">Crowdfunding :</span> vous souhaitez
            collecter une somme d&apos;argent.
          </p>
          <p>
            <span className="font-semibold">Timefunding :</span> vous souhaitez
            collecter des heures de bénévolat.
          </p>
          <p>
            <span className="font-semibold">Crowdtiming :</span> votre projet
            nécessite un financement et des bénévoles.
          </p>
        </div>

        <FormInput
          name="name"
          label="Nom"
          placeholder="Titre simple, court et précis"
          className="bg-white border border-[#E4E4E4] rounded-xl px-4 py-2 text-sm"
        />

        <FormInput
          name="category"
          label="Catégorie"
          placeholder="Dans quelle catégorie classez-vous votre projet ?"
          className="bg-white border border-[#E4E4E4] rounded-xl px-4 py-2 text-sm"
        />

        <FormTextarea
          name="shortDescription"
          label="Description"
          placeholder="Comment présenteriez-vous ce projet à un enfant de 5 ans ?"
          rows={3}
          className="bg-white border border-[#E4E4E4] rounded-xl px-4 py-2 text-sm"
        />

        <FormInput
          name="continent"
          label="Continent"
          placeholder="Dans quelle ville/pays se déroule le projet ?"
          className="bg-white border border-[#E4E4E4] rounded-xl px-4 py-2 text-sm"
        />
      </div>

      {/* RIGHT SIDE — EXACT FIGMA 3-BOX IMAGE UPLOAD */}
      <div className="space-y-3">
        <p className="text-xs font-semibold text-[#3E2207]">Image du Projet</p>
        <p className="text-[11px] text-[#8E8E8E] mb-2">
          Importez une image de bonne qualité représentant votre projet.
        </p>

        {/* 3 image boxes */}
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <label
              key={i}
              className="flex flex-col items-center justify-center border border-dashed 
                         border-[#D8D8D8] rounded-2xl bg-white h-[120px] cursor-pointer 
                         hover:border-[#F77A3D] transition"
            >
              {projectImageUrls[i] ? (
                <div className="text-[10px] text-[#6B6B6B] px-2 truncate">
                  {projectImageUrls[i]}
                </div>
              ) : (
                <>
                  <Upload className="w-5 h-5 text-[#F77A3D]" />
                  <span className="text-[10px] text-[#3E2207]">
                    {isUploading ? "Téléversement..." : "Téléverser"}
                  </span>
                </>
              )}

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => onFileChange(e, i)}
              />
            </label>
          ))}
        </div>

        <p className="text-[10px] text-[#B1B1B1] mt-3">
          Les formats acceptés sont : JPG, PNG, GIF ou BMP avec une taille de
          30Mo maximum.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STEP 2                                                             */
/* ------------------------------------------------------------------ */

function Step2Details() {
  return (
    <div className="space-y-5">
      <FormInput
        name="financialGoal"
        label="Objectif financier"
        placeholder="N'oubliez pas les 7% de commission Jamaafunding."
        className="bg-white border border-[#F77A3D] rounded-xl px-4 py-2 text-sm"
      />

      <FormInput
        name="durationDays"
        label="Durée en jours"
        placeholder="Durée de la levée de fonds"
        className="bg-white border border-[#E4E4E4] rounded-xl px-4 py-2 text-sm"
      />

      <FormTextarea
        name="socialImpact"
        label="Impact social"
        placeholder="Combien de personnes bénéficieront du projet ?"
        rows={3}
        className="bg-white border border-[#E4E4E4] rounded-xl px-4 py-2 text-sm"
      />

      <FormTextarea
        name="context"
        label="Contexte"
        rows={4}
        className="bg-white border border-[#E4E4E4] rounded-xl px-4 py-2 text-sm"
      />

      <FormTextarea
        name="projectPresentation"
        label="Présentation du projet"
        rows={4}
        className="bg-white border border-[#E4E4E4] rounded-xl px-4 py-2 text-sm"
      />

      <FormTextarea
        name="ownerPresentation"
        label="Présentation du porteur de projet"
        rows={4}
        className="bg-white border border-[#E4E4E4] rounded-xl px-4 py-2 text-sm"
      />

      <FormTextarea
        name="fundingTable"
        label="Tableau de financement"
        rows={4}
        className="bg-white border border-[#E4E4E4] rounded-xl px-4 py-2 text-sm"
      />

      <FormTextarea
        name="quote"
        label="Citation"
        rows={3}
        className="bg-white border border-[#E4E4E4] rounded-xl px-4 py-2 text-sm"
      />

      <FormTextarea
        name="faq"
        label="Foire aux questions"
        rows={4}
        className="bg-white border border-[#E4E4E4] rounded-xl px-4 py-2 text-sm"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STEP 3 – Rewards + reward images                                   */
/* ------------------------------------------------------------------ */

type RewardDraft = Omit<z.infer<typeof rewardSchema>, "id">;

const emptyRewardDraft: RewardDraft = {
  name: "",
  limitedQuantity: "",
  pledgedAmount: "",
  rewardDescription: "",
  shipping: "",
  expectedDelivery: "",
  longDescription: "",
};

/* ------------------------------------------------------------------ */
/* STEP 3 – Récompenses (multi-save, no file upload)                  */
/* ------------------------------------------------------------------ */

function Step3Rewards() {
  const { watch, getValues, setValue } =
    useFormContext<CreateProjectFormValues>();

  const [draft, setDraft] = React.useState<RewardDraft>(emptyRewardDraft);
  const [fieldErrors, setFieldErrors] = React.useState<
    Partial<Record<keyof RewardDraft, string>>
  >({});

  const savedRewards = watch("rewards") ?? [];

  const handleChange = (field: keyof RewardDraft, value: string) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleAddReward = () => {
    const candidate = { ...draft, id: uuid() };
    const result = rewardSchema.safeParse(candidate);

    if (!result.success) {
      const nextErrors: Partial<Record<keyof RewardDraft, string>> = {};
      result.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof RewardDraft;
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      });
      setFieldErrors(nextErrors);
      return;
    }

    const current = getValues("rewards") ?? [];
    setValue("rewards", [...current, result.data], {
      shouldDirty: true,
      shouldValidate: true,
    });

    // reset draft form
    setDraft(emptyRewardDraft);
    setFieldErrors({});
  };

  const handleDeleteReward = (id: string) => {
    const current = getValues("rewards") ?? [];
    const filtered = current.filter((reward) => reward.id !== id);
    setValue("rewards", filtered, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  return (
    <div className="space-y-6">
      {/* Top row: title left + saved rewards cards right */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm md:text-base font-semibold text-[#F77A3D]">
          Reward 1
        </h3>

        {savedRewards.length > 0 && (
          <div className="flex flex-wrap gap-2 justify-end max-w-xs">
            {savedRewards.map(
              (reward: { id: string; name: string; pledgedAmount: string }) => (
                <div
                  key={reward.id}
                  className="relative rounded-2xl bg-[#FFF4EB] border border-[#F5B489] px-3 py-2 min-w-[120px]"
                >
                  <button
                    type="button"
                    onClick={() => handleDeleteReward(reward.id)}
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#EB5A46] flex items-center justify-center"
                    aria-label="Supprimer cette contrepartie"
                  >
                    <Trash2 className="w-3 h-3 text-white" />
                  </button>
                  <p className="text-[11px] font-semibold text-[#3E2207] truncate">
                    {reward.name || "Sans titre"}
                  </p>
                  <p className="text-[10px] text-[#8E8E8E]">
                    {reward.pledgedAmount
                      ? `${reward.pledgedAmount} €`
                      : "Montant non défini"}
                  </p>
                </div>
              )
            )}
          </div>
        )}
      </div>

      {/* Main fields – layout mimics Figma */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Nom */}
        <div className="space-y-1">
          <label className="text-[11px] text-[#3E2207]">Nom</label>
          <input
            className="w-full rounded-xl border border-[#F77A3D] bg-white px-4 py-2 text-sm outline-none focus:border-[#f26c2a]"
            value={draft.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
          {fieldErrors.name && (
            <p className="text-[11px] text-red-500">{fieldErrors.name}</p>
          )}
        </div>

        {/* Quantité limitée */}
        <div className="space-y-1">
          <label className="text-[11px] text-[#3E2207]">
            Quantité limitée ? (en chiffres)
          </label>
          <input
            className="w-full rounded-xl border border-[#E4E4E4] bg-white px-4 py-2 text-sm outline-none focus:border-[#f26c2a]"
            value={draft.limitedQuantity ?? ""}
            onChange={(e) => handleChange("limitedQuantity", e.target.value)}
          />
        </div>

        {/* Montant engagé */}
        <div className="space-y-1">
          <label className="text-[11px] text-[#3E2207]">Montant engagé</label>
          <input
            className="w-full rounded-xl border border-[#E4E4E4] bg-white px-4 py-2 text-sm outline-none focus:border-[#f26c2a]"
            value={draft.pledgedAmount}
            onChange={(e) => handleChange("pledgedAmount", e.target.value)}
          />
          {fieldErrors.pledgedAmount && (
            <p className="text-[11px] text-red-500">
              {fieldErrors.pledgedAmount}
            </p>
          )}
        </div>

        {/* Description de la récompense */}
        <div className="space-y-1">
          <label className="text-[11px] text-[#3E2207]">
            Description de la récompense
          </label>
          <input
            className="w-full rounded-xl border border-[#E4E4E4] bg-white px-4 py-2 text-sm outline-none focus:border-[#f26c2a]"
            value={draft.rewardDescription}
            onChange={(e) => handleChange("rewardDescription", e.target.value)}
          />
          {fieldErrors.rewardDescription && (
            <p className="text-[11px] text-red-500">
              {fieldErrors.rewardDescription}
            </p>
          )}
        </div>

        {/* Livraison */}
        <div className="space-y-1">
          <label className="text-[11px] text-[#3E2207]">Livraison</label>
          <input
            className="w-full rounded-xl border border-[#E4E4E4] bg-white px-4 py-2 text-sm outline-none focus:border-[#f26c2a]"
            value={draft.shipping ?? ""}
            onChange={(e) => handleChange("shipping", e.target.value)}
          />
        </div>

        {/* Livraison prévue */}
        <div className="space-y-1">
          <label className="text-[11px] text-[#3E2207]">Livraison prévue</label>
          <input
            className="w-full rounded-xl border border-[#E4E4E4] bg-white px-4 py-2 text-sm outline-none focus:border-[#f26c2a]"
            value={draft.expectedDelivery ?? ""}
            onChange={(e) => handleChange("expectedDelivery", e.target.value)}
          />
        </div>
      </div>

      {/* Description longue */}
      <div className="mt-4 space-y-1">
        <label className="text-[11px] text-[#3E2207]">Description longue</label>
        <textarea
          className="w-full rounded-xl border border-[#E4E4E4] bg-white px-4 py-2 text-sm outline-none focus:border-[#f26c2a] min-h-[140px] resize-none"
          value={draft.longDescription ?? ""}
          onChange={(e) => handleChange("longDescription", e.target.value)}
        />
      </div>

      {/* Ajouter une contrepartie + */}
      <button
        type="button"
        onClick={handleAddReward}
        className="mt-6 w-full border border-dashed border-[#F5B489] rounded-3xl bg-[#FFF7F1] py-4 text-center text-sm text-[#F77A3D] font-medium"
      >
        Ajouter une contrepartie +
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STEP 4                                                             */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* STEP 4 – Site web et réseaux sociaux (Updated to match Figma)      */
/* ------------------------------------------------------------------ */

async function uploadLogoToS3(file: File): Promise<string> {
  const form = new FormData();
  form.append("file", file);

  const result = await api<{ success: boolean; url: string }>("/upload", {
    method: "POST",
    body: form,
  });

  if (!result.success) throw new Error("Logo upload failed");

  return result.url;
}

function Step4Social() {
  const { updateData, data } = useProjectDraftStore();

  const [uploadingLogo, setUploadingLogo] = useState(false);

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingLogo(true);

    try {
      const s3Url = await uploadLogoToS3(file);

      // Update Zustand + form state
      updateData({ logoUrl: s3Url });
    } finally {
      setUploadingLogo(false);
    }
  };

  return (
    <div className="space-y-8">
      <p className="text-[15px] text-[#7A7A7A] leading-relaxed">
        Indiquez votre site web ainsi que vos réseaux sociaux pour permettre aux
        éventuels donateurs de découvrir davantage votre univers.
      </p>

      <div className="grid grid-cols-[180px_1fr] gap-8 items-start">
        {/* Logo uploader */}
        <div>
          <p className="text-sm font-medium text-[#2D2D2D] mb-3">Logo</p>

          <label
            className="w-40 h-40 flex flex-col items-center justify-center gap-2
            border-2 border-dashed border-[#E8E8E8] rounded-lg bg-white cursor-pointer
            hover:border-[#F77A3D] hover:bg-[#FFFAF7] transition-colors"
          >
            <Upload className="w-6 h-6 text-[#F77A3D]" />
            <span className="text-xs text-[#F77A3D] font-medium">
              {uploadingLogo ? "Téléversement..." : "Téléverser"}
            </span>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleLogoUpload}
            />
          </label>

          {data.logoUrl && (
            <p className="text-[11px] text-[#999999] mt-2 truncate max-w-40">
              {data.logoUrl.split("/").pop()}
            </p>
          )}
        </div>

        {/* Social Inputs */}
        <div className="space-y-4">
          {/* Row 1 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <FormInput
                name="websiteUrl"
                label="URL de votre site web"
                placeholder=""
                startElement={
                  <div className="w-6 h-6 flex items-center justify-center bg-[#F77A3D] rounded">
                    <Home size={16} className="text-white" />
                  </div>
                }
                className="bg-white border-2 border-[#E0E0E0] rounded-xl pl-14 pr-4 py-3 text-sm w-full"
              />
            </div>

            <div>
              <FormInput
                name="facebookUrl"
                label="URL Facebook"
                placeholder=""
                startElement={
                  <div className="w-6 h-6 flex items-center justify-center bg-[#1877F2] rounded">
                    <Facebook size={16} className="text-white" />
                  </div>
                }
                className="bg-white border border-[#E0E0E0] rounded-xl pl-14 pr-4 py-3 text-sm w-full"
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <FormInput
                name="twitterUrl"
                label="URL Twitter"
                placeholder=""
                startElement={
                  <div className="w-6 h-6 flex items-center justify-center bg-black rounded">
                    <Twitter size={16} className="text-white" />
                  </div>
                }
                className="bg-white border border-[#E0E0E0] rounded-xl pl-14 pr-4 py-3 text-sm w-full"
              />
            </div>

            <div>
              <FormInput
                name="instagramUrl"
                label="URL Instagram"
                placeholder=""
                startElement={
                  <div className="w-6 h-6 flex items-center justify-center bg-linear-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] rounded">
                    <Instagram size={16} className="text-white" />
                  </div>
                }
                className="bg-white border border-[#E0E0E0] rounded-xl pl-14 pr-4 py-3 text-sm w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STEP 5                                                             */
/* ------------------------------------------------------------------ */

function Step5Bank() {
  return (
    <div className="space-y-5">
      <FormInput
        name="status"
        label="Statut"
        placeholder=""
        className="bg-white border-2 border-[#E0E0E0] rounded-xl px-4 py-3 text-sm w-full"
      />

      <div className="grid grid-cols-2 gap-x-6 gap-y-5">
        <FormInput
          name="accountHolder"
          label="Titulaire du compte"
          placeholder=""
          className="bg-white border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm w-full"
        />
        <FormInput
          name="street"
          label="Rue"
          placeholder=""
          className="bg-white border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm w-full"
        />

        <FormInput
          name="postalCode"
          label="Code postal"
          placeholder=""
          className="bg-white border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm w-full"
        />
        <FormInput
          name="city"
          label="Ville"
          placeholder=""
          className="bg-white border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm w-full"
        />

        <FormInput
          name="country"
          label="Pays"
          placeholder=""
          className="bg-white border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm w-full"
        />
        <FormInput
          name="phone"
          label="Téléphone"
          placeholder=""
          className="bg-white border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm w-full"
        />

        <FormInput
          name="iban"
          label="IBAN"
          placeholder=""
          className="bg-white border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm w-full"
        />
        <FormInput
          name="bic"
          label="BIC/SWIFT"
          placeholder=""
          className="bg-white border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm w-full"
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STEP 6                                                             */
/* ------------------------------------------------------------------ */

function Step6Translations() {
  const [activeLanguage, setActiveLanguage] = useState<"FR" | "EN">("FR");

  return (
    <div className="space-y-6">
      {/* Language Toggle */}
      <div className="inline-flex bg-[#F5F5F5] rounded-lg p-1">
        <button
          type="button"
          onClick={() => setActiveLanguage("FR")}
          className={`px-6 py-2 text-sm font-medium rounded-md transition-all ${
            activeLanguage === "FR"
              ? "bg-[#FFE4D1] text-[#F77A3D] shadow-sm"
              : "text-[#999999] hover:text-[#666666]"
          }`}
        >
          FR
        </button>
        <button
          type="button"
          onClick={() => setActiveLanguage("EN")}
          className={`px-6 py-2 text-sm font-medium rounded-md transition-all ${
            activeLanguage === "EN"
              ? "bg-[#FFE4D1] text-[#F77A3D] shadow-sm"
              : "text-[#999999] hover:text-[#666666]"
          }`}
        >
          EN
        </button>
      </div>

      {/* FR Content */}
      {activeLanguage === "FR" && (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
              Nom
            </label>
            <p className="text-xs text-[#7A7A7A] mb-3">
              Afin de faciliter la compréhension de nos visiteurs par rapport à
              votre projet, son titre doit être simple, court et précis
            </p>
            <FormInput
              name="trNameFr"
              placeholder=""
              className="bg-white border-2 border-[#E0E0E0] rounded-xl px-4 py-3 text-sm w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
              Description
            </label>
            <p className="text-xs text-[#7A7A7A] mb-3">
              Comment présenteriez-vous ce projet à une enfant de 5 ans ?
            </p>
            <FormTextarea
              name="trDescriptionFr"
              placeholder=""
              rows={4}
              className="bg-white border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
              Contexte
            </label>
            <p className="text-xs text-[#7A7A7A] mb-3">
              Donnez des éléments factuels sur la situation actuelle et pourquoi
              une action est nécessaire.
            </p>
            <RichTextEditor name="trContextFr" placeholder="" />
            <button
              type="button"
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#E8E8E8] hover:bg-[#DCDCDC] text-[#2D2D2D] text-sm font-medium rounded-lg transition-colors"
            >
              Traduction par Yandex
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12h8M12 8l4 4-4 4" />
              </svg>
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
              Présentation du porteur de projet
            </label>
            <p className="text-xs text-[#7A7A7A] mb-3">
              C&apos;est le moment de parler de vous
            </p>
            <RichTextEditor name="trProjectOwnerFr" placeholder="" />
            <button
              type="button"
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#E8E8E8] hover:bg-[#DCDCDC] text-[#2D2D2D] text-sm font-medium rounded-lg transition-colors"
            >
              Traduction par Yandex
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12h8M12 8l4 4-4 4" />
              </svg>
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
              Tableau de financement
            </label>
            <p className="text-xs text-[#7A7A7A] mb-3">
              Expliquez comment seront utilisés les fonds collectés
            </p>
            <RichTextEditor name="trFundingTableFr" placeholder="" />
            <button
              type="button"
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#E8E8E8] hover:bg-[#DCDCDC] text-[#2D2D2D] text-sm font-medium rounded-lg transition-colors"
            >
              Traduction par Yandex
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12h8M12 8l4 4-4 4" />
              </svg>
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
              Citation
            </label>
            <p className="text-xs text-[#7A7A7A] mb-3">
              Cette phrase sera mise en avant dans la présentation du projet
            </p>
            <RichTextEditor name="trQuoteFr" placeholder="" />
            <button
              type="button"
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#E8E8E8] hover:bg-[#DCDCDC] text-[#2D2D2D] text-sm font-medium rounded-lg transition-colors"
            >
              Traduction par Yandex
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12h8M12 8l4 4-4 4" />
              </svg>
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
              Faire aux questions
            </label>
            <p className="text-xs text-[#7A7A7A] mb-3">
              Une liste de questions & réponses
            </p>
            <RichTextEditor name="trFaqFr" placeholder="" />
            <button
              type="button"
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#E8E8E8] hover:bg-[#DCDCDC] text-[#2D2D2D] text-sm font-medium rounded-lg transition-colors"
            >
              Traduction par Yandex
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12h8M12 8l4 4-4 4" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* EN Content */}
      {activeLanguage === "EN" && (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
              Nom
            </label>
            <p className="text-xs text-[#7A7A7A] mb-3">
              Afin de faciliter la compréhension de nos visiteurs par rapport à
              votre projet, son titre doit être simple, court et précis
            </p>
            <FormInput
              name="trNameEn"
              placeholder=""
              className="bg-white border-2 border-[#F77A3D] rounded-xl px-4 py-3 text-sm w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
              Description
            </label>
            <p className="text-xs text-[#7A7A7A] mb-3">
              Comment présenteriez-vous ce projet à une enfant de 5 ans ?
            </p>
            <FormTextarea
              name="trDescriptionEn"
              placeholder=""
              rows={4}
              className="bg-white border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
              Contexte
            </label>
            <p className="text-xs text-[#7A7A7A] mb-3">
              Donnez des éléments factuels sur la situation actuelle et pourquoi
              une action est nécessaire.
            </p>
            <RichTextEditor name="trContextEn" placeholder="" />
            <button
              type="button"
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#E8E8E8] hover:bg-[#DCDCDC] text-[#2D2D2D] text-sm font-medium rounded-lg transition-colors"
            >
              Traduction par Yandex
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12h8M12 8l4 4-4 4" />
              </svg>
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
              Présentation du porteur de projet
            </label>
            <p className="text-xs text-[#7A7A7A] mb-3">
              C&apos;est le moment de parler de vous
            </p>
            <RichTextEditor name="trProjectOwnerEn" placeholder="" />
            <button
              type="button"
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#E8E8E8] hover:bg-[#DCDCDC] text-[#2D2D2D] text-sm font-medium rounded-lg transition-colors"
            >
              Traduction par Yandex
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12h8M12 8l4 4-4 4" />
              </svg>
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
              Tableau de financement
            </label>
            <p className="text-xs text-[#7A7A7A] mb-3">
              Expliquez comment seront utilisés les fonds collectés
            </p>
            <RichTextEditor name="trFundingTableEn" placeholder="" />
            <button
              type="button"
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#E8E8E8] hover:bg-[#DCDCDC] text-[#2D2D2D] text-sm font-medium rounded-lg transition-colors"
            >
              Traduction par Yandex
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12h8M12 8l4 4-4 4" />
              </svg>
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
              Citation
            </label>
            <p className="text-xs text-[#7A7A7A] mb-3">
              Cette phrase sera mise en avant dans la présentation du projet
            </p>
            <RichTextEditor name="trQuoteEn" placeholder="" />
            <button
              type="button"
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#E8E8E8] hover:bg-[#DCDCDC] text-[#2D2D2D] text-sm font-medium rounded-lg transition-colors"
            >
              Traduction par Yandex
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12h8M12 8l4 4-4 4" />
              </svg>
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-2">
              Faire aux questions
            </label>
            <p className="text-xs text-[#7A7A7A] mb-3">
              Une liste de questions & réponses
            </p>
            <RichTextEditor name="trFaqEn" placeholder="" />
            <button
              type="button"
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#E8E8E8] hover:bg-[#DCDCDC] text-[#2D2D2D] text-sm font-medium rounded-lg transition-colors"
            >
              Traduction par Yandex
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12h8M12 8l4 4-4 4" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STEP 7                                                             */
/* ------------------------------------------------------------------ */

function Step7Recap() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16">
      <p className="text-base text-[#2D2D2D] leading-relaxed">
        Votre projet est maintenant prêt à être soumis.
      </p>
      <p className="text-base text-[#2D2D2D] leading-relaxed mt-1">
        Cliquez sur terminer pour le soumettre à nos équipes.
      </p>
    </div>
  );
}
