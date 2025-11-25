"use client";

import { z } from "zod";
import { useState, Suspense } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

import { Form } from "@/components/ui/form";
import FormInput from "@/components/ui/form/form-input";
import FormCheckbox from "@/components/ui/form/form-checkbox";
import useZodForm from "@/hooks/use-zod-form";

import authBoth from "@/assets/auth/auth-both.png";
import google from "@/assets/social/google.png";
import facebook from "@/assets/social/facebook.png";
import { Button } from "@/components/ui/button";

import { api } from "@/lib/api/client";
import { useAuthStore, User } from "@/lib/auth/store";
import { useMutation } from "@tanstack/react-query";

import { auth, googleProvider, facebookProvider } from "@/lib/firebase/client";
import { signInWithPopup } from "firebase/auth";

// --------------------------------------
// Zod Validation Schemas
// --------------------------------------
const loginSchema = z.object({
  username: z.string().min(1, "Email or username is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const registrationSchema = z
  .object({
    username: z.string().email("Please enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z
      .string()
      .min(6, "Password must be at least 6 characters"),
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    acceptTerms: z.boolean().refine((v) => v === true, {
      message: "You must accept the terms and conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

interface LoginResponse {
  user: User;
}
type LoginProps = z.infer<typeof loginSchema>;
type RegistrationProps = z.infer<typeof registrationSchema>;
type ApiError = { message?: string };

// Separate component that uses useSearchParams
function AuthFormContent() {
  const [activeTab, setActiveTab] = useState<"connexion" | "inscription">(
    "inscription"
  );

  const loginForm = useZodForm({
    mode: "onChange",
    zodSchema: loginSchema,
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const registrationForm = useZodForm({
    mode: "onChange",
    zodSchema: registrationSchema,
    defaultValues: {
      username: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
      acceptTerms: false,
    },
  });

  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/dashboard";

  const setUser = useAuthStore((s) => s.setUser);

  // --------------------------------------
  // Manual Login Mutation
  // --------------------------------------
  const loginMutation = useMutation<LoginResponse, ApiError, LoginProps>({
    mutationFn: async (data: LoginProps) => {
      return api<LoginResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          username: data.username,
          password: data.password,
        }),
      });
    },
    onSuccess: (response) => {
      setUser(response.user);
      router.push(next);
    },
  });

  // --------------------------------------
  // Manual Registration Mutation
  // --------------------------------------
  const registerMutation = useMutation({
    mutationFn: async (data: RegistrationProps) => {
      const payload = {
        username: data.username,
        password: data.password,
        first_name: data.firstName,
        last_name: data.lastName,
      };

      return api("/auth/register", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },

    onSuccess: () => {
      setActiveTab("connexion");
      loginForm.setValue("username", registrationForm.getValues().username);
    },
  });

  const handleLoginSubmit = (data: LoginProps) => {
    loginMutation.mutate(data);
  };

  const handleRegistrationSubmit = (data: RegistrationProps) => {
    registerMutation.mutate(data);
  };

  // ---------------------------------------------------------------------
  // 🚀 SOCIAL LOGIN — GOOGLE
  // ---------------------------------------------------------------------
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const idToken = await result.user.getIdToken();

      const user = await api<User>("/auth/social", {
        method: "POST",
        body: JSON.stringify({ idToken }),
      });

      setUser(user);
      router.push(next);
    } catch (err) {
      console.error("Google Login Error:", err);
    }
  };

  // ---------------------------------------------------------------------
  // 🚀 SOCIAL LOGIN — FACEBOOK
  // ---------------------------------------------------------------------
  const handleFacebookLogin = async () => {
    try {
      const result = await signInWithPopup(auth, facebookProvider);
      const idToken = await result.user.getIdToken();

      const user = await api<User>("/auth/social", {
        method: "POST",
        body: JSON.stringify({ idToken }),
      });

      setUser(user);
      router.push(next);
    } catch (err) {
      console.error("Facebook Login Error:", err);
    }
  };

  // ---------------------------------------------------------------------
  // UI Rendering
  // ---------------------------------------------------------------------
  return (
    <div className="min-h-screen flex items-center justify-center w-full py-16 bg-[#FCF5E9]">
      <div className="flex flex-col lg:flex-row w-full max-w-[1440px] items-center justify-between gap-10">
        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-md p-5 w-full max-w-md">
            <h2 className="text-2xl font-medium text-[#3E2207] mb-3">
              Welcome to Jamaafunding
            </h2>
            <p className="text-sm text-[#3E2207] font-medium mb-2">
              Connect via Google or Facebook
            </p>

            <div className="flex gap-2 mb-5">
              <Button
                onClick={handleGoogleLogin}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#DD4B39] text-white text-sm font-medium rounded-md transition"
              >
                Google{" "}
                <Image src={google} width={12} height={12} alt="social-icon" />
              </Button>

              <Button
                onClick={handleFacebookLogin}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#3B5998] text-white text-sm font-medium rounded-md transition"
              >
                Facebook{" "}
                <Image
                  src={facebook}
                  width={12}
                  height={12}
                  alt="social-icon"
                />
              </Button>
            </div>

            <div className="border border-solid p-3 rounded-xl border-[#E8E8E8]/80">
              {/* Tabs */}
              <div className="flex bg-[#F6F6F6] rounded-lg mb-5 p-1">
                <Button
                  type="button"
                  onClick={() => setActiveTab("connexion")}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition bg-transparent shadow-none border-none ${
                    activeTab === "connexion"
                      ? "bg-[#FFD9C3] border border-solid border-primary text-primary"
                      : "text-[#8E8E8E]"
                  }`}
                >
                  Connexion
                </Button>

                <Button
                  type="button"
                  onClick={() => setActiveTab("inscription")}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition bg-transparent shadow-none border-none ${
                    activeTab === "inscription"
                      ? "bg-[#FFD9C3] border border-solid border-primary text-primary"
                      : "text-[#8E8E8E]"
                  }`}
                >
                  Inscription
                </Button>
              </div>

              {/* Tab Contents */}
              <div className="relative">
                {/* LOGIN TAB */}
                <div
                  className={`transition-opacity duration-300 ${
                    activeTab === "connexion"
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none absolute inset-0"
                  }`}
                >
                  <Form
                    formMethods={loginForm}
                    onSubmit={handleLoginSubmit}
                    className="space-y-3"
                  >
                    <FormInput
                      label="Nom d'utilisateur"
                      name="username"
                      placeholder="Enter your name"
                      className="text-sm px-2 py-2 w-full rounded-lg bg-[#F1F1F1] placeholder:text-[#A7A7A7]"
                    />

                    <FormInput
                      label="Mot de passe"
                      name="password"
                      type="password"
                      placeholder="Enter your password"
                      className="text-sm px-2 py-2 w-full rounded-lg bg-[#F1F1F1] placeholder:text-[#A7A7A7]"
                    />

                    {loginMutation.isError && (
                      <p className="text-xs text-red-600">
                        {(loginMutation.error as ApiError)?.message ??
                          "Login failed"}
                      </p>
                    )}

                    <Button
                      type="submit"
                      disabled={loginMutation.isPending}
                      className="w-full py-2.5 bg-primary hover:bg-primary/90 text-white text-sm font-semibold rounded-full transition disabled:opacity-70"
                    >
                      {loginMutation.isPending
                        ? "Connexion en cours..."
                        : "Connexion"}
                    </Button>
                  </Form>
                </div>

                {/* REGISTRATION TAB */}
                <div
                  className={`transition-opacity duration-300 ${
                    activeTab === "inscription"
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none absolute inset-0"
                  }`}
                >
                  <Form
                    formMethods={registrationForm}
                    onSubmit={handleRegistrationSubmit}
                    className="space-y-3"
                  >
                    <FormInput
                      label="Adresse e-mail"
                      name="username"
                      type="email"
                      placeholder="Enter your email"
                      className="text-sm px-2 py-2 w-full rounded-lg bg-[#F1F1F1] placeholder:text-[#A7A7A7]"
                    />

                    <FormInput
                      label="Mot de passe"
                      name="password"
                      type="password"
                      placeholder="Enter your password"
                      className="text-sm px-2 py-2 w-full rounded-lg bg-[#F1F1F1] placeholder:text-[#A7A7A7]"
                    />

                    <FormInput
                      label="Répéter le mot de passe"
                      name="confirmPassword"
                      type="password"
                      placeholder="Enter your password"
                      className="text-sm px-2 py-2 w-full rounded-lg bg-[#F1F1F1] placeholder:text-[#A7A7A7]"
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <FormInput
                        label="Prénom"
                        name="firstName"
                        className="text-sm px-2 py-2 w-full rounded-lg bg-[#F1F1F1] placeholder:text-[#A7A7A7]"
                      />

                      <FormInput
                        label="Nom"
                        name="lastName"
                        className="text-sm px-2 py-2 w-full rounded-lg bg-[#F1F1F1] placeholder:text-[#A7A7A7]"
                      />
                    </div>

                    <FormCheckbox
                      name="acceptTerms"
                      label="J'ai lu et m'engage à respecter les CGU"
                    />

                    {registerMutation.isError && (
                      <p className="text-xs text-red-600">
                        {(registerMutation.error as ApiError)?.message ??
                          "Registration failed"}
                      </p>
                    )}

                    {registerMutation.isSuccess && (
                      <p className="text-xs text-green-600">
                        Votre compte a été créé avec succès. Vous pouvez
                        maintenant vous connecter.
                      </p>
                    )}

                    <Button
                      type="submit"
                      disabled={registerMutation.isPending}
                      className="w-full py-2.5 bg-primary hover:bg-primary/90 text-white text-sm font-semibold rounded-full transition disabled:opacity-70"
                    >
                      {registerMutation.isPending
                        ? "Inscription en cours..."
                        : "Inscription"}
                    </Button>
                  </Form>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hidden md:flex w-full lg:w-1/2 relative items-center justify-end">
          <Image
            src={authBoth}
            alt="Community images collage"
            width={760}
            height={725}
            priority
          />
        </div>
      </div>
    </div>
  );
}

// Main export wrapped in Suspense
export default function AuthForm() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FCF5E9]">
          <div className="text-center">Loading...</div>
        </div>
      }
    >
      <AuthFormContent />
    </Suspense>
  );
}
