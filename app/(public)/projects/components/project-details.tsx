"use client";

import React from "react";
import Image from "next/image";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Chrome,
  Youtube,
  Bookmark,
} from "lucide-react";

import hero from "@/assets/projects/project-details-hero.png";
import handlove from "@/assets/common/hand-love-green.png";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ProjectDetailsPage = () => {
  return (
    <div className="min-h-screen bg-[#FFF8F3]">
      <div className="container-max">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1F2937] mb-4 sm:mb-6 md:mb-8 px-4 lg:px-0">
          La télémédecine en Afrique
        </h1>

        <div className="grid gap-6 lg:gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(360px,1fr)] items-start mb-8 px-4 lg:px-0">
          <div className="w-full">
            <div className="overflow-hidden rounded-2xl sm:rounded-3xl shadow-[0_18px_40px_rgba(0,0,0,0.08)]">
              <Image
                src={hero}
                alt="Project image"
                width={960}
                height={540}
                className="w-full object-cover h-[220px] sm:h-[300px] md:h-[420px] lg:h-[480px]"
              />
            </div>
          </div>

          <aside className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-5 sm:p-6 md:p-8 flex flex-col lg:sticky lg:top-6">
            <div className="flex items-center gap-3 mb-6">
              <Image src={handlove} width={20} height={20} alt="hand-love" />
              <div className="flex-1 h-1 bg-[#E5E7EB] rounded-full overflow-hidden">
                <div className="h-full w-[35%] bg-secondary rounded-full" />
              </div>
              <span className="text-[#1F2937] font-bold text-base shrink-0">
                120%
              </span>
            </div>

            <p className="text-[32px] sm:text-[36px] md:text-[40px] font-bold text-secondary leading-none mb-2">
              34.255 €
            </p>
            <p className="text-sm text-brown-deep mb-5 sm:mb-7">
              engagés sur un objectif de 5.255 €
            </p>

            <div className="flex items-center gap-4 sm:gap-5 mb-5 sm:mb-7">
              <div>
                <p className="text-[24px] sm:text-[28px] md:text-[32px] font-bold text-secondary leading-none mb-1">
                  69
                </p>
                <p className="text-xs sm:text-sm text-brown-deep">
                  contributeurs
                </p>
              </div>
              <div>
                <p className="text-[24px] sm:text-[28px] md:text-[32px] font-bold text-secondary leading-none mb-1">
                  23
                </p>
                <p className="text-xs sm:text-sm text-brown-deep">
                  jours avant la fin
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <button className="flex-1 rounded-full bg-primary text-white py-3 sm:py-3.5 px-4 sm:px-6 text-center font-semibold text-sm sm:text-base hover:bg-[#EA580C] transition-colors">
                Je soutiens ce projet
              </button>
              <button className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-primary flex items-center justify-center text-[#F97316] hover:bg-[#FFF7ED] transition">
                <Bookmark className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-4 sm:gap-5 text-[#F97316] mb-5">
              <Facebook className="w-5 h-5 hover:opacity-70 cursor-pointer transition" />
              <Twitter className="w-5 h-5 hover:opacity-70 cursor-pointer transition" />
              <Instagram className="w-5 h-5 hover:opacity-70 cursor-pointer transition" />
              <Linkedin className="w-5 h-5 hover:opacity-70 cursor-pointer transition" />
              <Chrome className="w-5 h-5 hover:opacity-70 cursor-pointer transition" />
              <Youtube className="w-5 h-5 hover:opacity-70 cursor-pointer transition" />
            </div>

            <p className="text-center text-xs text-[#6B7280] leading-relaxed">
              Tout ou rien. Ce projet ne sera financé que si l&apos;objectif de
              financement est atteint avant le jeu. 9 octobre 2025 13h56 CEST.
            </p>
          </aside>
        </div>

        <div className="px-4 lg:px-0">
          <Tabs defaultValue="projet" className="w-full">
            <TabsList
              className="
      w-full sm:w-auto sm:max-w-[500px] bg-[#F5F5F5] 
      rounded-xl sm:rounded-2xl 
      h-auto sm:h-14 
      flex flex-col sm:flex-row items-stretch sm:items-center 
      p-1.5 sm:px-2
      gap-1.5 sm:gap-2
    "
            >
              <TabsTrigger
                value="projet"
                className="
        data-[state=active]:bg-section-bg
        data-[state=active]:text-primary
        data-[state=active]:border
        data-[state=active]:border-primary
        data-[state=active]:shadow-none

        text-brown-deep
        rounded-lg sm:rounded-xl
        px-4 sm:px-6
        py-2.5 sm:py-2
        text-sm sm:text-base
        font-semibold
        transition-all
      "
              >
                Projet
              </TabsTrigger>

              <TabsTrigger
                value="faq"
                className="
        data-[state=active]:bg-section-bg
        data-[state=active]:text-primary
        data-[state=active]:border
        data-[state=active]:border-primary
        data-[state=active]:shadow-none

        text-brown-deep
        rounded-lg sm:rounded-xl
        px-4 sm:px-6
        py-2.5 sm:py-2
        text-sm sm:text-base
        font-semibold
        transition-all
      "
              >
                FAQ
              </TabsTrigger>

              <TabsTrigger
                value="commentaires"
                className="
        data-[state=active]:bg-section-bg
        data-[state=active]:text-primary
        data-[state=active]:border
        data-[state=active]:border-primary
        data-[state=active]:shadow-none

        text-brown-deep
        rounded-lg sm:rounded-xl
        px-4 sm:px-6
        py-2.5 sm:py-2
        text-sm sm:text-base
        font-semibold
        transition-all
      "
              >
                Commentaires
              </TabsTrigger>
            </TabsList>

            <TabsContent value="projet">
              <div className="grid gap-8 lg:grid-cols-[1fr_400px] items-start">
                <section>
                  {/* Content sections */}
                  <div className="space-y-6 sm:space-y-8 text-sm sm:text-base leading-relaxed text-[#374151]">
                    <section>
                      <h2 className="text-lg sm:text-xl font-bold text-[#1F2937] mb-2 sm:mb-3">
                        À propos du projet
                      </h2>
                      <p>
                        Mi tristique elit id tristique iaculis ac diam sem. Vel
                        atem suspendisse morbi estelend faucibus eget vestibulum
                        felis. Dui faucibus malesuada sit dictum. Sit fusce
                        aliquam enim diam. Morbi posuere volutpat arcu velit
                        etiam aliquet, vitae hendrerit. At fringilla vitae velit
                        eget.
                      </p>
                      <p className="mt-4">
                        Eget elit in arcu in, lacinia pharetra, curabitur. Eget
                        in volutpat ac cursus vitae vel, sed laoreet. Porttitor
                        lorem arcu quis ligula magna ac augue urna tincidunt, id
                        lorem. Accumsan velit fringilla in et vel eget mauris
                        diam cursus. Elegestas amet nunc et sit placerat cras
                        sit nisi sed mauris ullamcorper.
                      </p>
                    </section>

                    <section>
                      <h2 className="text-lg sm:text-xl font-bold text-[#1F2937] mb-2 sm:mb-3">
                        Le porteur de projet
                      </h2>
                      <p>
                        Morbi sed imperdiet in, quisque lacus sit et faucibus.
                        Tellus id scelerisque vitae tristique ultrices. Duis et
                        pharetra at risus lectus nisl. Malesuada egestas sed
                        cursus mauris feugiat pharetra arcu quam. Nunc tempor
                        nisl est elit arcu aliquam velit.
                      </p>
                      <p className="mt-4">
                        Odio nisi sagittis, morbi feugiat lorem vitae feugiat
                        fusce aliquam. Nec elementum orci urna dictum eget
                        vestibulum. Dictum aliquam sed feugiat, consequat mauris
                        praesent elementum nec odio quam massa. Venenatis
                        ultrices lorem pretend quaum cursus.
                      </p>
                    </section>

                    <section>
                      <h2 className="text-lg sm:text-xl font-bold text-[#1F2937] mb-2 sm:mb-3">
                        Nos besoins
                      </h2>
                      <p>
                        To enhance user experience, we&apos;re integrating a
                        secure, user-friendly interface that pulls data where
                        necessary while keeping donors informed. Each
                        contribution goes directly toward building local
                        telemedicine hubs and training staff on the ground.
                      </p>
                      <p className="mt-4">
                        Incorporating analytics tools will provide insights into
                        user engagement, allowing for data-driven decisions to
                        maximize functionalities and optimize each interaction.
                      </p>
                    </section>

                    <section>
                      <h2 className="text-lg sm:text-xl font-bold text-[#1F2937] mb-2 sm:mb-3">
                        Impact social
                      </h2>
                      <p>
                        Establishing telemedicine points in remote villages will
                        create faster interactions between individual usage
                        needs and medical response, dramatically improving
                        health outcomes in areas with low access to traditional
                        hospitals.
                      </p>
                    </section>
                  </div>
                </section>

                <aside className="lg:sticky lg:top-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#F97316] mb-4 sm:mb-6">
                    Les récompenses !
                  </h2>

                  <div className="space-y-4 sm:space-y-5">
                    <RewardCard featured />
                    <RewardCard />
                  </div>
                </aside>
              </div>
            </TabsContent>

            <TabsContent value="faq">
              <div className="space-y-6 text-sm sm:text-base text-[#374151]">
                <p>FAQ content will be displayed here.</p>
              </div>
            </TabsContent>

            <TabsContent value="commentaires">
              <div className="space-y-6 text-sm sm:text-base text-[#374151]">
                <p>Comments will be displayed here.</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

interface RewardCardProps {
  featured?: boolean;
}

const RewardCard = ({ featured }: RewardCardProps) => {
  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-[#F97316] flex flex-col overflow-hidden">
      <div className="relative w-full h-36 sm:h-44 overflow-hidden mb-3 sm:mb-4">
        <Image
          src={hero}
          alt="Reward"
          width={400}
          height={176}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4 sm:p-5">
        {featured && (
          <span className="inline-flex w-max items-center gap-1.5 rounded bg-[#E0F2FE] px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs font-semibold text-[#0284C7] mb-3 sm:mb-4">
            <svg
              className="w-3.5 h-3.5 sm:w-4 sm:h-4"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Featured
          </span>
        )}

        <h3 className="text-lg sm:text-xl font-semibold text-primary mb-2 sm:mb-3">
          Pour 0 € ou plus
        </h3>

        <p className="text-xs sm:text-sm text-brown-deep leading-relaxed mb-4 sm:mb-6">
          Pour toute participation, qu&apos;importe sa forme (don de temps,
          d&apos;argent, diffusion de la campagne sur les réseaux sociaux),
          toute l&apos;équipe Jamaa vous est entièrement reconnaissante. Votre
          participation est une valeur précieuse.
        </p>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#1F2937] mb-1">
              Livraison :
            </p>
            <p className="text-xs sm:text-sm text-brown-deep">
              Dans le monde entier
            </p>
          </div>
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#1F2937] mb-1">
              Livraison prévue :
            </p>
            <p className="text-xs sm:text-sm text-brown-deep">sept 2026</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 pt-3 sm:pt-4 border-t border-gray-200">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#1F2937] mb-1">
              Backers
            </p>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-bold text-[#1F2937]">
                1281
              </span>
              <div className="flex -space-x-2">
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-300 border-2 border-white"></div>
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-400 border-2 border-white"></div>
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-300 border-2 border-white"></div>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="w-full sm:w-auto rounded-full bg-[#F97316] px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-white hover:bg-[#EA580C] transition-colors shadow-md"
          >
            Détails
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;
