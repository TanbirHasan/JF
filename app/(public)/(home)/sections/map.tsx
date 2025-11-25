"use client";

import React from "react";
import Image from "next/image";
import { Globe, ArrowUpRight } from "lucide-react";
import map from "@/assets/home/map.png";

const MapSection = () => {
  return (
    <section className="w-full bg-orange-50 py-12 px-4 md:px-6 lg:px-8">
      <div className="container-max">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <Globe className="w-7 h-7 text-orange-500" />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              La carte aux projets
            </h2>
          </div>

          {/* View All Button */}
          <button className="flex items-center gap-2 px-6 py-2.5 border-2 border-orange-500 text-orange-500 rounded-xl font-medium hover:bg-orange-100 transition-colors">
            <span>Tous les projets</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        {/* Map Container */}
        <div className="relative w-full overflow-hidden p-6 md:p-8">
          <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px]">
            <Image
              src={map}
              alt="Carte mondiale des projets"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
