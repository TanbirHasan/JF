"use client";

import Image from "next/image";

import leaf from "@/assets/home/Leaf.png";
import setting from "@/assets/home/settings.png";
import heart from "@/assets/home/heart.png";
import user from "@/assets/home/profile.png";
import leaves from "@/assets/home/leaves.png";
import hat from "@/assets/home/Graduation_Hat.png";
import paw from "@/assets/home/paw.png";

export default function HubSection() {
  return (
    <section className="relative w-full bg-white py-16 md:py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative">
          <div className="block md:hidden">
            <div className="border border-solid border-[#E2E2E2BF] bg-white p-2 absolute top-0 left-6 w-16 h-16 rounded-3xl shadow-lg flex items-center justify-center transform -translate-y-8">
              <div className="bg-primary w-full h-full rounded-[18px] flex items-center justify-center">
                <Image
                  src={heart}
                  alt="Health Icon"
                  className="w-8 h-8 object-contain"
                  sizes="64px"
                />
              </div>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="border border-solid border-[#E2E2E2BF] bg-white p-1.5 absolute top-0 left-10 w-20 h-20 lg:w-24 lg:h-24 rounded-[18px] shadow-lg flex items-center justify-center transform md:-translate-x-4 md:-translate-y-8 lg:-translate-x-16 lg:-translate-y-12">
              <div className="bg-primary w-full h-full rounded-[18px] flex items-center justify-center">
                <Image
                  src={heart}
                  alt="Health Icon"
                  className="w-10 h-10 object-contain"
                  sizes="(max-width:768px) 64px, (max-width:1200px) 80px, 96px"
                />
              </div>
            </div>
          </div>

   
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-10 h-10 md:w-12 md:h-12 transform -translate-y-12 md:-translate-y-16">
            <Image
              src={paw}
              alt="Nature Icon"
              className="w-full h-full object-contain"
              sizes="(max-width:768px) 40px, (max-width:1200px) 72px, 80px"
            />
          </div>


          <div className="block md:hidden">
            <div className="border border-solid border-[#E2E2E2BF] bg-white p-2 absolute top-0 right-6 w-16 h-16 rounded-3xl shadow-lg flex items-center justify-center transform -translate-y-8">
              <div className="bg-accent w-full h-full rounded-2xl flex items-center justify-center">
                <Image
                  src={leaf}
                  alt="Education Icon"
                  className="w-6 h-6 object-contain"
                  sizes="64px"
                />
              </div>
            </div>
          </div>


          <div className="hidden md:block">
            <div className="border border-solid border-[#E2E2E2BF] bg-white p-1.5 absolute top-0 left-3/4 w-18 h-18 rounded-[18px] shadow-lg flex items-center justify-center transform md:translate-x-4 md:-translate-y-8 lg:translate-x-16 lg:-translate-y-12">
              <div className="bg-violet-500 w-full h-full rounded-[18px] flex items-center justify-center">
                <Image
                  src={leaf}
                  alt="Education Icon"
                  className="w-6 h-6 object-contain"
                  sizes="(max-width:768px) 64px, (max-width:1200px) 80px, 96px"
                />
              </div>
            </div>
          </div>


          <div className="hidden md:block">
            <div className="border border-solid border-[#E2E2E2BF] bg-white p-1.5 absolute top-0 right-0 w-20 h-20 lg:w-24 lg:h-24 rounded-[18px] shadow-lg flex items-center justify-center transform md:translate-x-4 md:-translate-y-8 lg:translate-x-16 lg:-translate-y-12">
              <div className="bg-primary w-full h-full rounded-[18px] flex items-center justify-center">
                <Image
                  src={hat}
                  alt="Education Icon"
                  className="w-10 h-10 object-contain"
                  sizes="(max-width:768px) 64px, (max-width:1200px) 80px, 96px"
                />
              </div>
            </div>
          </div>


          <div className="hidden md:block">
            <div className="border border-solid border-[#E2E2E2BF] bg-white p-1.5 absolute top-2/3 -translate-y-1/2 left-2 lg:left-0 w-20 h-20 lg:w-26 lg:h-26 rounded-[18px] shadow-lg flex items-center justify-center transform md:translate-x-0 lg:-translate-x-20">
              <div className="bg-secondary-normal w-full h-full rounded-[18px] flex items-center justify-center">
                <Image
                  src={user}
                  alt="Community Icon"
                  className="w-12 h-12 object-contain"
                  sizes="(max-width:768px) 64px, (max-width:1200px) 80px, 96px"
                />
              </div>
            </div>
          </div>

        
          <div className="hidden md:block">
            <div className="border border-solid border-[#E2E2E2BF] bg-white p-1.5 absolute top-3/4 -translate-y-1/2 right-2 lg:right-8 w-20 h-20 lg:w-24 lg:h-24 rounded-[18px] shadow-lg flex items-center justify-center transform md:translate-x-0 lg:translate-x-20">
              <div className="bg-secondary-normal w-full h-full rounded-[18px] flex items-center justify-center">
                <Image
                  src={leaves}
                  alt="Agriculture Icon"
                  className="w-10 h-10 object-contain"
                  sizes="(max-width:768px) 64px, (max-width:1200px) 80px, 96px"
                />
              </div>
            </div>
          </div>

  
          <div className="block md:hidden">
            <div className="border border-solid border-[#E2E2E2BF] bg-white p-2 absolute bottom-0 left-6 w-16 h-16 rounded-3xl shadow-lg flex items-center justify-center transform translate-y-8">
              <div className="bg-secondary-normal w-full h-full rounded-2xl flex items-center justify-center">
                <Image
                  src={leaves}
                  alt="Agriculture Icon"
                  className="w-8 h-8 object-contain"
                  sizes="64px"
                />
              </div>
            </div>
          </div>

       
          <div className="block md:hidden">
            <div className="border border-solid border-[#E2E2E2BF] bg-white p-2 absolute bottom-0 right-6 w-16 h-16 rounded-3xl shadow-lg flex items-center justify-center transform translate-y-8">
              <div className="bg-primary w-full h-full rounded-2xl flex items-center justify-center">
                <Image
                  src={hat}
                  alt="Education Icon"
                  className="w-8 h-8 object-contain"
                  sizes="64px"
                />
              </div>
            </div>
          </div>

       
          <div className="hidden md:block">
            <div className="border border-solid border-[#E2E2E2BF] bg-white p-1.5 absolute bottom-0 left-1/4 -translate-x-1/2 w-18 h-18 lg:w-20 lg:h-20 rounded-[18px] shadow-lg flex items-center justify-center transform md:translate-y-8 lg:translate-y-12">
              <div className="bg-primary w-full h-full rounded-[18px] flex items-center justify-center">
                <Image
                  src={setting}
                  alt="Tools Icon"
                  className="w-10 h-10 object-contain"
                  sizes="(max-width:768px) 56px, (max-width:1200px) 72px, 80px"
                />
              </div>
            </div>
          </div>


          <div className="text-center py-12 md:py-16 px-8 md:px-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl text-brown-deep leading-tight">
              <span className="block font-bold">
                Jamaafunding, c&apos;est plus qu&apos;une plateforme :
              </span>
              <span className="block font-semibold mt-1">
                c&apos;est un hub où la diaspora, les citoyens et les
                <br className="hidden sm:block" />
                entrepreneurs africains bâtissent le futur
                <br className="hidden sm:block" />
                ensemble.
              </span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
