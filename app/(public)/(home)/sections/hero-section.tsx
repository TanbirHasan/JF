"use client";

import Image from "next/image";
import { HandCoins, Clock } from "lucide-react";

import heroBg from "@/assets/home/hero-bg.png";
import paw from "@/assets/home/paw-small.png";
import handlove from "@/assets/home/hand-love.png";
import image01 from "@/assets/home/01.png";
import image02 from "@/assets/home/02.png";
import image03 from "@/assets/home/03.png";
import image04 from "@/assets/home/04.png";
import image05 from "@/assets/home/05.png";
import image06 from "@/assets/home/06.png";
import image07 from "@/assets/home/07.png";

const TILE_W = "w-[140px] sm:w-[160px] lg:w-[190px]";
const TILE_H = "h-[200px] sm:h-[230px] lg:h-[260px]";

const images = [image01, image02, image03, image04, image05, image06, image07];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-section-bg py-12 md:py-16">
      <div className="relative z-10 text-center px-4 mb-8 md:mb-12">
        <div className="inline-flex items-center gap-2 rounded-full bg-white pr-2 shadow-sm border border-gray-100">
          <div className="flex items-center justify-center bg-[#2196F3] px-6 py-1 rounded-full">
            <Image src={paw} width={18} height={10} alt="paw" />
          </div>
          <span className="text-sm font-normal text-brown-deep">
            Heureux de vous accueillir
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-brown-deep leading-tight px-4">
          Jamaafunding, c&apos;est plus <br className="hidden md:block" />{" "}
          qu&apos;une plateforme
        </h1>
        <p className="mt-4 text-[#544231] text-sm sm:text-base md:text-lg px-4">
          Donnez du temps et de l&apos;argent pour des projets qui vous tiennent
          à cœur
        </p>
      </div>

      <div className="relative mt-8 md:mt-12 flex items-center justify-center px-4">
        <div className="absolute inset-0">
          <Image
            src={heroBg}
            alt="Hero background"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] rounded-full bg-white/60 blur-3xl"></div>
        </div>

        <div className="relative z-0 grid grid-cols-2 md:grid-cols-5 gap-x-3 sm:gap-x-4 gap-y-6 sm:gap-y-8 md:gap-y-10 pt-20">
          {Array.from({ length: 10 }).map((_, i) => {
            const col = (i % 5) + 1;
            const isRaisedDesktop = col === 2 || col === 4;
            const showOnMobile = i < 2;
            const isRaisedMobile = i === 1;

            const raise = isRaisedDesktop
              ? "md:-translate-y-6 lg:-translate-y-8"
              : "md:translate-y-0";
            const mobileRaise = isRaisedMobile
              ? "-translate-y-4 sm:-translate-y-6"
              : "translate-y-0";

            const imageSrc = i < 7 ? images[i] : null;

            return (
              <div
                key={i}
                className={[
                  "rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.06)] relative backdrop-blur-sm",
                  TILE_W,
                  TILE_H,
                  mobileRaise,
                  raise,
                  showOnMobile ? "block" : "hidden md:block",
                ].join(" ")}
              >
                {imageSrc ? (
                  <Image
                    src={imageSrc}
                    alt={`Project image ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 20vw, 190px"
                  />
                ) : (
                  <div className="w-full h-full bg-white/30" />
                )}
              </div>
            );
          })}
        </div>

        <div className="pointer-events-none absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 hidden md:block z-20">
          <div className="pointer-events-auto flex items-center gap-3 lg:gap-4">
            <button className="rounded-full bg-primary px-4 lg:px-6 py-2.5 lg:py-3 text-white text-xs lg:text-sm font-semibold shadow-md transition flex items-center gap-2">
              Contribuer financièrement
              <HandCoins className="w-4 h-4 lg:w-5 lg:h-5" />
            </button>
            <button className="rounded-full border border-primary bg-white px-4 lg:px-6 py-2.5 lg:py-3 text-xs lg:text-sm font-semibold text-primary shadow-md hover:bg-[#FFF6EF] transition flex items-center gap-2">
              Donner de son temps
              <Image src={handlove} width={18} height={10} alt="hand-love" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile buttons */}
      <div className="relative z-10 md:hidden mt-8 px-4 flex flex-col gap-3">
        <button className="w-full rounded-full bg-primary px-6 py-3 text-white text-sm font-semibold shadow-md transition flex items-center justify-center gap-2">
          Contribuer financièrement
          <HandCoins className="w-4 h-4" />
        </button>
        <button className="w-full rounded-full border border-primary bg-white px-6 py-3 text-sm font-semibold text-primary shadow-md hover:bg-[#FFF6EF] transition flex items-center justify-center gap-2">
          Donner de son temps
          <Clock className="w-4 h-4" />
        </button>
      </div>

      <div className="hidden md:block">
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-64 bg-white
               rounded-t-[80%] transform scale-y-[1.5] origin-bottom -mb-52 z-0
               shadow-[0_4px_241.1px_0_#F27A3A8F]"
        ></div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white z-10"></div>
      </div>
    </section>
  );
}
