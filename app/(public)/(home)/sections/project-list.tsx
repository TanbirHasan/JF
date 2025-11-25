"use client";

import ProjectCard from "@/components/ui/project-card-icon";


import graduateCap from "@/assets/home/graduate-cap.png";
import light from "@/assets/home/light-icon.png";
import store from "@/assets/home/home-icon.png";

import Image from "next/image";

export default function ProjectListSection() {
  return (
    <section className="container-max">
      <div className="flex items-center gap-2 mb-8">
        <Image src={graduateCap} width={30} height={16} alt="paw" />
        <h2 className="text-3xl font-bold flex items-center gap-2">
          Projets à la une
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ProjectCard
          icon={graduateCap}
          category="Social"
          place="Le Mesnil-St-De..., FR"
          title="Les etoiles de la confiance"
          description="Des outils éducatifs/cartes positives pour aider chaque enfant à croire en lui."
          progress1={17}
          status="countdown"
          countdownText="31j 07h 14m 27s"
          bgColor="bg-section-bg"
          variant="orange"
        />

        <ProjectCard
          icon={light}
          category="Environnement"
          place="Pantin, FR"
          title="Lanterne Verte"
          description="Dans plusieurs quartiers périphériques les habitants vivent sans éclairage public."
          progress1={100}
          progress2={120}
          status="finished"
          bgColor="bg-[#EAF6EF]"
          variant="green"
        />

        <ProjectCard
          icon={store}
          category="Alimentaire"
          place="Kinshasa, CD"
          title="Mappa boulanger"
          description="Nous allons créer une boulangerie où les gens pourront se procurer du bon pain."
          progress1={100}
          status="finished"
          bgColor="bg-[#EAF6EF]"
          variant="green"
        />
      </div>
    </section>
  );
}
