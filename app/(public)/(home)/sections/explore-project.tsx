"use client";
import { Search } from "lucide-react";
import Image from "next/image";
import exploreKids from "@/assets/home/explore-projects.png";
import explorePaw from "@/assets/home/explore-paw.png";
import exploreBg from "@/assets/home/explore_bg.png";
import exploreVector from "@/assets/home/explore-vector.png";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ExploreProject() {
  const svgPath = "M 21 0 Q 25 60 0 100 L 100 100 L 100 0 Z";

  return (
    <section>
      <div className="flex justify-between items-center mb-10 flex-wrap gap-4">
        <h2 className="text-3xl md:text-4xl font-bold text-deep-brown">
          Explorer les projets
        </h2>

        <div className="flex gap-3 min-w-min">
          <div className="relative flex items-center border border-[#E1D6D0] rounded-lg overflow-hidden bg-white">
            <Input
              type="text"
              placeholder="Rechercher un projet..."
              className="pl-4 pr-10 py-3 w-64 border-none focus:outline-none focus:ring-0 placeholder:text-deep-brown"
            />
            <Search className="absolute right-3 w-5 h-5 text-primary cursor-pointer" />
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="relative rounded-4xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="absolute inset-0 z-0">
            <Image
              src={exploreBg}
              alt="Background pattern"
              fill
              className="object-cover"
            />
          </div>

          <div className="absolute top-0 left-0 h-full w-[620px] z-10 pointer-events-none">
            <Image
              src={exploreKids}
              alt="Kids"
              fill
              className="object-cover object-[center_30%]"
              priority
            />
          </div>

          <div className="absolute top-0 left-[40%] -translate-x-1/2 h-full right-20 w-full z-20 pointer-events-none">
            <Image
              src={exploreVector}
              alt="Curve Vector"
              fill
              className="object-contain"
            />
          </div>

          <div className="relative w-full lg:w-[45%] h-64 lg:h-[360px]"></div>

          <div className="relative w-full lg:w-[55%] overflow-hidden z-30">
            <svg
              className="absolute top-0 left-0 w-full h-full z-0"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path d={svgPath} fill="currentColor" className="text-primary" />
            </svg>

            <div className="relative p-8 lg:p-12 text-white z-30">
              <div className="absolute right-0 z-10 opacity-80">
                <Image
                  src={explorePaw}
                  alt="Paw pattern"
                  width={350}
                  height={350}
                />
              </div>

              <div className="relative z-30 pl-[120px]">
                <h3 className="text-3xl font-bold mb-4">
                  Heureux de vous accueillir
                </h3>

                <p className="mb-8 leading-relaxed text-base max-w-lg">
                  Jameafunding est un site de financement participatif pas comme
                  les autres. En plus de l&apos;argent, vous pouvez également
                  donner de votre temps en participant sur place à des
                  opérations de bénévolat disponibles sur certains projets.
                </p>

                <div className="flex flex-wrap gap-4">
                  <Button className="px-6 py-2.5 bg-white text-primary rounded-lg font-medium hover:bg-orange-50 transition-colors">
                    Concept
                  </Button>
                  <Button className="px-6 py-2.5 bg-white text-primary rounded-lg font-medium hover:bg-orange-50 transition-colors">
                    Découvrir
                  </Button>
                  <Button className="px-6 py-2.5 bg-white text-primary rounded-lg font-medium hover:bg-orange-50 transition-colors">
                    Lancer un projet !
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
