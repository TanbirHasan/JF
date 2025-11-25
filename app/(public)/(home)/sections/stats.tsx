"use client";

import Image from "next/image";
import { Briefcase, TrendingUp } from "lucide-react";

import pr1 from "@/assets/home/jamafunding_pr_one.png";
import pr2 from "@/assets/home/jamafunding_pr_two.png";
import chart from "@/assets/home/chart.png";

import userOne from "@/assets/home/userOne.png";
import userTwo from "@/assets/home/userTwo.png";

export default function JamaaStatsSection() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-semibold text-brown-deep text-center mb-14 leading-tight">
          Jamaafunding, c’est plus <br /> qu’une plateforme
        </h2>

        <div
          className="
    grid
    grid-cols-1
    md:grid-cols-3
    md:grid-rows-2
    gap-y-7    
    gap-x-4     
    place-items-center
  "
        >
          <div className="rounded-3xl p-2 bg-white shadow-[0_20px_45px_rgba(0,0,0,0.12)] w-full max-w-[380px] border-2 border-[#F77A3D]">
            <div className="rounded-3xl overflow-hidden h-[170px] md:h-[190px]">
              <Image src={pr1} alt="" className="w-full h-full object-cover" />
            </div>
          </div>

          <div
            className="
              bg-primary rounded-3xl
              pt-8 px-8 w-full max-w-[450px] h-full
              shadow-[0_20px_45px_rgba(0,0,0,0.12)]
              row-span-2
              flex flex-col justify-start
              text-white
            "
          >
            <TrendingUp className="w-9 h-9 mb-5 opacity-95" />

            <p className="text-lg opacity-95">Certains projets dépassent</p>
            <h3 className="text-6xl font-bold leading-none mb-1">500%</h3>
            <p className="opacity-90 mb-6">de financement</p>

            <div className="mt-auto">
              <Image src={chart} alt="" className="rounded-3xl w-full" />
            </div>
          </div>

          <div className="bg-accent text-white rounded-3xl p-8 h-[190px] max-w-[380px] w-full flex flex-col justify-center shadow-[0_20px_45px_rgba(0,0,0,0.12)]">
            <div className="flex mb-4">
              {[userOne, userTwo, userOne, userTwo].map((img, idx) => (
                <div
                  key={idx}
                  className="w-11 h-11 rounded-full overflow-hidden border-2 border-white -ml-3 first:ml-0"
                >
                  <Image src={img} alt="avatar" width={44} height={44} />
                </div>
              ))}
            </div>

            <h3 className="text-4xl font-bold leading-none">+5000</h3>
            <p className="mt-1 opacity-90 text-sm">contributeurs</p>
          </div>

          <div className="bg-info text-white rounded-3xl p-8 h-[190px] w-full max-w-[380px] flex flex-col justify-center shadow-[0_20px_45px_rgba(0,0,0,0.12)]">
            <Briefcase className="w-9 h-9 mb-6 opacity-95" />
            <h3 className="text-4xl font-bold leading-none">+200</h3>
            <p className="mt-1 opacity-90 text-sm">projets financés</p>
          </div>

          <div className="rounded-3xl p-2 bg-white shadow-[0_20px_45px_rgba(0,0,0,0.12)] w-full max-w-[380px] border-2 border-[#F77A3D]">
            <div className="rounded-3xl overflow-hidden h-[170px] md:h-[190px]">
              <Image src={pr2} alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
