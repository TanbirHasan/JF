"use client";

import React from "react";
import Link from "next/link";
import Image, { StaticImageData } from "next/image";

import art from "@/assets/projects/art.png";
import development from "@/assets/projects/development.png";
import football from "@/assets/projects/football.png";
import leaf from "@/assets/projects/leaf.png";
import love from "@/assets/projects/love.png";
import users from "@/assets/projects/users.png";
import smiley from "@/assets/projects/smiley.png";
import spoon from "@/assets/projects/spoon.png";
import tool from "@/assets/projects/tool.png";
import projects from "@/assets/projects/projects.png";

import { ArrowUpRight } from "lucide-react";

interface Category {
  id: string;
  icon: StaticImageData;
  name: string;
}

const categories: Category[] = [
  { id: "1", icon: art, name: "Art" },
  { id: "2", icon: spoon, name: "Alimentaire" },
  { id: "3", icon: leaf, name: "Environnement" },
  { id: "4", icon: users, name: "Social" },
  { id: "5", icon: tool, name: "Artisanat" },
  { id: "6", icon: football, name: "Sport" },
  { id: "7", icon: smiley, name: "Loisirs" },
  { id: "8", icon: development, name: "Développement" },
  { id: "9", icon: love, name: "Santé" },
];

const CategoryCard = ({ category }: { category: Category }) => {
  return (
    <Link href={`/projects/${category.name.toLowerCase()}`} passHref>
      <button className="flex items-center gap-4 bg-white rounded-2xl cursor-pointer p-4 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 w-full group">
        {/* Neumorphic Double-Border Icon Box */}
        <div
          className="
            relative w-14 h-14 rounded-2xl bg-white flex items-center justify-center
            shadow-[0_4px_12px_rgba(0,0,0,0.08),0_-2px_6px_rgba(255,255,255,0.85)]
            border border-[#EFEFEF]
          "
        >
          {/* Inner border */}
          <div
            className="
              absolute inset-[3px] rounded-xl
              border border-[#E6E6E6]
            "
          ></div>

          <Image
            src={category.icon}
            alt={category.name}
            width={32}
            height={32}
            className="relative z-10 object-contain w-7 h-7"
          />
        </div>

        {/* Category name */}
        <span className="text-base font-medium text-gray-900 text-left">
          {category.name}
        </span>
      </button>
    </Link>
  );
};

const CategoriesSection = () => {
  return (
    <section className="w-full bg-gray-50">
      <div className="container-max">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <Image src={projects} alt="Projects Icon" width={25} height={25} />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Les projets
            </h2>
          </div>

          {/* View All */}
          <button className="flex items-center gap-2 px-6 py-2.5 border-2 border-orange-500 text-orange-500 rounded-xl font-medium hover:bg-orange-50 transition-colors">
            <span>Tous les projects</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
