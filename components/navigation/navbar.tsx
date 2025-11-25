"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  User,
  Home,
  Briefcase,
  Users,
  BookOpen,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { useAuthStore } from "@/lib/auth/store";
import { api } from "@/lib/api/client";

import { useMutation } from "@tanstack/react-query";

export default function Navbar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const user = useAuthStore((s) => s.user);
  const clearUser = useAuthStore((s) => s.clearUser);

  const isAuthenticated = !!user;

  const logoutMutation = useMutation({
    mutationFn: async () => {
      return api("/auth/logout", { method: "POST" });
    },

    onSuccess: () => {
      clearUser();
      setOpen(false);
      router.push("/");
    },
  });

  const handleLogout = () => logoutMutation.mutate();

  return (
    <>
      <nav className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="shrink-0">
              <Link href="/">
                <Image
                  src="/logo.png"
                  alt="Jamaa Funding"
                  width={140}
                  height={48}
                  priority
                />
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/"
                className="text-gray-900 hover:text-[#FF6B35] text-sm font-medium transition-colors"
              >
                Accueil
              </Link>

              <Link
                href="/projets"
                className="flex items-center text-gray-900 hover:text-[#FF6B35] text-sm font-medium transition-colors"
              >
                Explorer les projets
                <ChevronDown className="ml-1 h-4 w-4" />
              </Link>

              <Link
                href="/concept"
                className="text-gray-900 hover:text-[#FF6B35] text-sm font-medium transition-colors"
              >
                Le concept
              </Link>

              <Link
                href="/communaute"
                className="text-gray-900 hover:text-[#FF6B35] text-sm font-medium transition-colors"
              >
                Rejoindre la communauté
              </Link>
            </div>

            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <Sheet open={open} onOpenChange={setOpen}>
                  <SheetTrigger asChild>
                    <Avatar className="w-9 h-9 md:w-10 md:h-10 cursor-pointer border-2 border-[#FF6B35] hover:border-[#FF5722] transition-colors">
                      <AvatarFallback className="bg-[#FF6B35] text-white font-semibold">
                        {user.first_name
                          ? user.first_name[0].toUpperCase()
                          : user.username[0].toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </SheetTrigger>

                  <SheetContent className="w-[300px] sm:w-[350px]">
                    <SheetTitle className="sr-only">Profile Menu</SheetTitle>

                    <SheetHeader className="items-center text-center border-b pb-6">
                      <Avatar className="w-20 h-20 border-4 border-[#FF6B35] mb-4">
                        <AvatarFallback className="bg-[#FF6B35] text-white text-2xl font-bold">
                          {user.first_name
                            ? user.first_name[0].toUpperCase()
                            : user.username[0].toUpperCase()}
                        </AvatarFallback>
                      </Avatar>

                      <h3 className="text-lg font-semibold text-gray-900">
                        {user.first_name} {user.last_name}
                      </h3>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </SheetHeader>

                    <div className="py-6 space-y-1">
                      <SheetClose asChild>
                        <Link
                          href="/"
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <Home className="w-5 h-5 text-gray-600" />
                          <span className="text-gray-700 font-medium">
                            Accueil
                          </span>
                        </Link>
                      </SheetClose>

                      <SheetClose asChild>
                        <Link
                          href="/profile"
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <User className="w-5 h-5 text-gray-600" />
                          <span className="text-gray-700 font-medium">
                            Mon Profil
                          </span>
                        </Link>
                      </SheetClose>

                      <div className="border-t my-4"></div>

                      <button
                        onClick={handleLogout}
                        disabled={logoutMutation.isPending}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 transition-colors text-red-600 font-medium disabled:opacity-50"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                          />
                        </svg>

                        {logoutMutation.isPending
                          ? "Déconnexion..."
                          : "Se déconnecter"}
                      </button>
                    </div>
                  </SheetContent>
                </Sheet>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="bg-[#FF6B35] hover:bg-[#FF5722] text-white px-4 md:px-6 py-2 md:py-2.5 rounded-full text-sm font-medium transition-colors shadow-sm"
                  >
                    Se connecter
                  </Link>
                </>
              )}

              <div className="md:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <button
                      type="button"
                      className="text-gray-900 hover:text-[#FF6B35] p-2"
                    >
                      <Menu className="h-6 w-6" />
                    </button>
                  </SheetTrigger>

                  <SheetContent side="right" className="w-[300px]">
                    <SheetTitle className="sr-only">Menu Mobile</SheetTitle>

                    <div className="flex flex-col gap-4 mt-8">
                      <SheetClose asChild>
                        <Link
                          href="/"
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <Home className="w-5 h-5 text-gray-600" />
                          <span className="text-gray-700 font-medium">
                            Accueil
                          </span>
                        </Link>
                      </SheetClose>

                      <SheetClose asChild>
                        <Link
                          href="/projets"
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <Briefcase className="w-5 h-5 text-gray-600" />
                          <span className="text-gray-700 font-medium">
                            Explorer les projets
                          </span>
                        </Link>
                      </SheetClose>

                      <SheetClose asChild>
                        <Link
                          href="/concept"
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <BookOpen className="w-5 h-5 text-gray-600" />
                          <span className="text-gray-700 font-medium">
                            Le concept
                          </span>
                        </Link>
                      </SheetClose>

                      <SheetClose asChild>
                        <Link
                          href="/communaute"
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <Users className="w-5 h-5 text-gray-600" />
                          <span className="text-gray-700 font-medium">
                            Rejoindre la communauté
                          </span>
                        </Link>
                      </SheetClose>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="h-16 md:h-20"></div>
    </>
  );
}
