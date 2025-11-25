"use client";

import { GraduationCap, HandCoins, Clock } from "lucide-react";
import Image, { StaticImageData } from "next/image";

// Curves (desktop)
import topCurve from "@/assets/home/top-curve.png";
import lineCurve from "@/assets/home/straight-curve.png";
import blueCurve from "@/assets/home/blue-curve.png";
import iconCurve from "@/assets/home/curveIcon.png";

// TEMP AVATAR
import userImage from "@/assets/home/userOne.png";

/* ---------------------------------------- */
/* TYPES */
/* ---------------------------------------- */
interface DonationUser {
  name: string;
  image: StaticImageData;
}

interface DonationCardProps {
  type: "money" | "time";
  amount: string;
  users: DonationUser[];
}

/* ---------------------------------------- */
/* HOW IT WORKS CARD (STEP 1 CARDS) */
/* ---------------------------------------- */
function HowItWorksCard() {
  return (
    <div className="bg-white rounded-3xl shadow-[0_12px_30px_rgba(0,0,0,0.06)] px-6 py-8 w-full max-w-[340px] relative z-20">
      <div className="w-14 h-14 rounded-2xl bg-white shadow-[0_6px_20px_rgba(0,0,0,0.06)] flex items-center justify-center mb-5">
        <GraduationCap className="w-7 h-7 text-[#F7793D]" />
      </div>

      <h3 className="text-lg font-semibold text-[#3E2207] mb-3">
        Les étoiles de la confiance
      </h3>

      <p className="text-sm text-[#6B5A4A] mb-5">
        Des outils éducatifs/cartes positives pour aider chaque enfant à croire
        en lui, s&apos;aimer tel qu&apos;il est et faire briller sa confiance.
      </p>

      {/* Progress (1) */}
      <div className="bg-white rounded-2xl border border-[#F1E3D4] px-4 py-3 flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 w-full">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FDE4D4]">
            <span className="w-2 h-2 rounded-full bg-[#F7793D]" />
          </span>

          <div className="flex-1 h-1.5 rounded-full bg-[#F4F0EB] overflow-hidden">
            <div className="h-full w-[17%] bg-[#F7793D]" />
          </div>
        </div>
        <span className="text-xs font-semibold text-[#3E2207] ml-2">17%</span>
      </div>

      {/* Progress (2) */}
      <div className="bg-white rounded-2xl border border-[#F1E3D4] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 w-full">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FDE4D4]">
            <span className="w-2 h-2 rounded-full bg-[#F7793D]" />
          </span>

          <div className="flex-1 h-1.5 rounded-full bg-[#F4F0EB] overflow-hidden">
            <div className="h-full w-full bg-[#F7793D]" />
          </div>
        </div>
        <span className="text-xs font-semibold text-[#3E2207] ml-2">100%</span>
      </div>
    </div>
  );
}

/* ---------------------------------------- */
/* DONATION CARD */
/* ---------------------------------------- */
function DonationCard({ type, amount, users }: DonationCardProps) {
  const isTime = type === "time";

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm w-full">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {isTime ? (
            <Clock className="w-5 h-5 text-[#F7793D]" strokeWidth={2.2} />
          ) : (
            <HandCoins className="w-5 h-5 text-[#1FAB5C]" strokeWidth={2.2} />
          )}
          <span className="text-[15px] font-semibold text-[#3E2207]">
            {isTime ? "Dons de temps" : "Dons d’argent"}
          </span>
        </div>

        <span
          className={`text-2xl font-bold ${
            isTime ? "text-[#F7793D]" : "text-[#1FAB5C]"
          }`}
        >
          {amount}
        </span>
      </div>

      {/* USERS */}
      <div className="flex flex-col gap-3">
        {users.map((user, index) => (
          <div
            key={index}
            className="flex items-center gap-3 bg-[#F7EFE5] px-4 py-3 rounded-full"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden shadow-md border-2 border-white">
              <Image
                src={user.image}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[15px] font-semibold text-[#3E2207]">
              {user.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HowItWorksSection() {
  return (
    <section className="w-full bg-[#FFF6EC] py-20 relative overflow-visible">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="hidden md:block">
          {/* TITLE */}
          <h2 className="text-3xl md:text-4xl font-bold text-brown-deep text-center mb-2">
            Comment ça marche
          </h2>
          <p className="text-center text-brown-deep font-medium mb-10">
            Jamaafunding, c’est plus qu’une plateforme
          </p>

          {/* STEP 1 BOX */}
          <div className="flex justify-center mb-0 relative z-30">
            <div className="bg-white border border-[#FBC4A3] rounded-[28px] shadow px-10 py-4 inline-flex flex-col items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-sm font-semibold">
                1
              </div>
              <p className="text-brown-deep font-semibold">Choisir un projet</p>
            </div>
          </div>

          {/* Curves */}
          <div className="relative w-full -mt-2 mb-0 pointer-events-none">
            <div className="relative w-full max-w-[1150px] mx-auto">
              <Image src={topCurve} alt="curves" className="w-full h-auto" />
            </div>
          </div>

          {/* Step 1 cards */}
          <div className="flex items-start justify-between gap-10 -mt-4 relative z-20 mb-8">
            <HowItWorksCard />
            <HowItWorksCard />
            <HowItWorksCard />
          </div>

          {/* line */}
          <div className="relative w-full mb-0 pointer-events-none">
            <div className="relative w-full max-w-[200px] mx-auto -mt-4">
              <Image src={lineCurve} alt="line" className="w-full h-auto" />
            </div>
          </div>

          {/* STEP 2 BOX */}
          <div className="flex justify-center -mt-4 mb-0 relative z-30">
            <div className="bg-white border-2 border-[#4A9FFF] rounded-[28px] shadow px-10 py-4 flex flex-col items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#4A9FFF] text-white flex items-center justify-center text-sm font-semibold">
                2
              </div>
              <p className="text-brown-deep font-semibold text-center">
                Donner de son temps
                <br />
                ou de l&apos;argent
              </p>
            </div>
          </div>

          {/* blue curves */}
          <div className="relative w-full -mt-2 mb-0 pointer-events-none">
            <div className="relative w-full max-w-[800px] mx-auto">
              <Image src={blueCurve} alt="curves" className="w-full h-auto" />
            </div>
          </div>

          {/* donation cards */}
          <div className="flex justify-center gap-20 -mt-4 relative z-20 mb-8">
            <DonationCard
              type="money"
              amount="1000€"
              users={[
                { name: "George K.", image: userImage },
                { name: "Joseph K.", image: userImage },
              ]}
            />

            <DonationCard
              type="time"
              amount="2 h"
              users={[
                { name: "Melvin K.", image: userImage },
                { name: "Nikita K.", image: userImage },
              ]}
            />
          </div>

          {/* icon curve */}
          <div className="relative w-full mb-0 pointer-events-none">
            <div className="relative w-full max-w-[800px] mx-auto -mt-8">
              <Image
                src={iconCurve}
                alt="curve icons"
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* STEP 3 BOX */}
          <div className="flex justify-center -mt-12 relative z-30">
            <div className="bg-white border-2 border-[#9D6FFF] rounded-[28px] shadow px-10 py-4 flex flex-col items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-accent text-white flex items-center justify-center text-sm font-semibold">
                3
              </div>
              <p className="text-brown-deep font-semibold">Voir l’impact</p>
            </div>
          </div>
        </div>

        <div className="flex md:hidden flex-col items-center w-full px-6 relative">
          <h2 className="text-2xl font-bold text-brown-deep text-center mb-2">
            Comment ça marche
          </h2>
          <p className="text-center text-brown-deep font-medium mb-8">
            Jamaafunding, c’est plus qu’une plateforme
          </p>

          <div className="bg-white border border-[#FBC4A3] rounded-[28px] shadow px-8 py-4 mb-6 w-full max-w-[320px]">
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-semibold mx-auto mb-2">
              1
            </div>
            <p className="text-brown-deep text-center font-semibold">
              Choisir un projet
            </p>
          </div>

          {/* arrow */}
          <div className="w-0.5 h-16 bg-linear-to-b from-[#FBC4A3] to-[#F7793D] relative mb-6">
            <span
              className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-0 h-0 
              border-l-4 border-r-4 border-t-[6px] 
              border-transparent"
            />
          </div>

          {/* Card 1 */}
          <div className="bg-white rounded-3xl shadow p-6 mb-10 w-full max-w-[340px] border border-[#FBC4A3]">
            <HowItWorksCard />
          </div>

          {/* arrow */}
          <div className="w-0.5 h-16 bg-linear-to-b from-[#F7793D] to-[#4A9FFF] relative mb-6">
            <span
              className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-0 h-0 
              border-l-4 border-r-4 border-t-[6px] 
              border-transparent border-t-[#4A9FFF]"
            />
          </div>

          {/* STEP 2 BOX */}
          <div className="bg-white border-2 border-[#4A9FFF] rounded-[28px] shadow px-8 py-4 mb-6 w-full max-w-[320px]">
            <div className="w-8 h-8 rounded-full bg-[#4A9FFF] text-white flex items-center justify-center text-sm font-semibold mx-auto mb-2">
              2
            </div>
            <p className="text-[#3E2207] text-center font-semibold">
              Donner de son temps
              <br />
              ou de l&apos;argent
            </p>
          </div>

          {/* Donation Card Combined */}
          <div className="bg-[#E3EDFF] rounded-4xl shadow p-5 w-full mb-10 max-w-[380px]">
            <DonationCard
              type="money"
              amount="1000€"
              users={[
                { name: "George K.", image: userImage },
                { name: "Joseph K.", image: userImage },
              ]}
            />

            <div className="h-px w-full bg-[#D0D9E8] my-4" />

            <DonationCard
              type="time"
              amount="2 h"
              users={[
                { name: "Melvin K.", image: userImage },
                { name: "Nikita K.", image: userImage },
              ]}
            />
          </div>

          {/* small icons */}
          <div className="flex items-center justify-center gap-14 mb-6">
            <div className="w-10 h-10 rounded-full bg-white shadow border border-[#F7793D] flex items-center justify-center">
              <HandCoins className="w-5 h-5 text-[#F7793D]" />
            </div>
            <div className="w-10 h-10 rounded-full bg-white shadow border border-[#1FAB5C] flex items-center justify-center">
              <HandCoins className="w-5 h-5 text-[#1FAB5C]" />
            </div>
          </div>

          {/* arrow */}
          <div className="w-0.5 h-14 bg-linear-to-b from-[#4A9FFF] to-[#9D6FFF] mb-6"></div>

          {/* STEP 3 */}
          <div className="bg-white border-2 border-[#9D6FFF] rounded-[28px] shadow px-8 py-4 w-full max-w-[320px] mb-10">
            <div className="w-8 h-8 rounded-full bg-[#9D6FFF] text-white flex items-center justify-center text-sm font-semibold mx-auto mb-2">
              3
            </div>
            <p className="text-[#3E2207] text-center font-semibold">
              Voir l’impact
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
