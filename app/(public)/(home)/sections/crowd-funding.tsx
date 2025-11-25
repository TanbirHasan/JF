import {
  DollarSign,
  Users,
  HandCoins,
  HeartHandshake,
} from "lucide-react";
import Image from "next/image";

import semiEarth from "@/assets/home/semi-earth.png";
import semiEarthVector from "@/assets/home/semi-earth-vector.png";
import groupHand from "@/assets/home/group-hand.png";

const cards = [
  {
    title: "AIDER LE MONDE",
    subtitle:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    image: semiEarth,
    bgGradient: "linear-gradient(180deg, #1F8CFF -6.29%, #0059B8 100%)",
    borderGradient:
      "linear-gradient(331.74deg, #003A77 8.04%, rgba(0, 58, 119, 0) 93.17%)",
    shadow: "0px 4px 24px 0px #094BC7B2",
    borderColor: "#003A77",
  },
  {
    title: "CRÉER UNE CAMPAGNE",
    subtitle:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    image: groupHand,
    bgGradient:
      "linear-gradient(180deg, #F27A3A 0.1%, rgba(242, 122, 58, 0) 100%)",
    borderGradient:
      "linear-gradient(331.74deg, #F27A3A 8.04%, rgba(242, 122, 58, 0) 93.17%)",
    shadow: "0px 4px 24px 0px #F27A3AA8",
    borderColor: "#F27A3A",
  },
];

export default function CrowdfundingDashboard() {
  return (
    <div className="min-h-screen bg-linear-to-br from-orange-50 via-amber-50 to-orange-100 flex flex-col items-center justify-center p-4 md:p-8 gap-8">
      {/* Main Dashboard Card */}
      <section className="w-full bg-[#FFF8EE] py-16 px-4 flex justify-center">
        {/* Outer soft border + shadow */}
        <div className="max-w-[850px] w-full">
          <div className="bg-[#FDEBD4] rounded-[34px] p-3 shadow-[0_22px_45px_rgba(0,0,0,0.08)]">
            {/* Inner white card */}
            <div className="bg-white rounded-[28px] overflow-hidden">
              {/* TOP ORANGE / GREEN CURVES */}
              <div className="relative bg-[#F27A3A] pt-10 pb-24 px-8 overflow-hidden">
                {/* Orange base (so the curve merges nicely at edges) */}
                <div className="absolute inset-0 bg-[#F27A3A]" />

                {/* Green curve */}
                <svg
                  className="absolute -bottom-0.5 left-0 w-full h-[110px] z-5"
                  viewBox="0 0 100 40"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,18 C25,38 75,38 100,18 L100,40 L0,40 Z"
                    fill="#2E8B57"
                  />
                </svg>

                {/* Orange curve over green (gives the “lip” effect) */}
                <svg
                  className="absolute -bottom-2 left-0 w-full h-[120px] z-4"
                  viewBox="0 0 100 40"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,10 C25,33 75,33 100,10 L100,40 L0,40 Z"
                    fill="#F27A3A"
                  />
                </svg>

                {/* FLOATING ICON CHIPS */}
                {/* Top-left */}
                <div className="absolute top-6 left-6 z-10 flex items-center justify-center w-14 h-14 rounded-full bg-white shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                  <HandCoins className="w-6 h-6 text-[#2E8B57]" />
                </div>

                {/* Top-center square logo placeholder */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center w-14 h-14 rounded-2xl bg-white shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                  {/* simple 3-bar mark */}
                  <div className="flex gap-1">
                    <span className="w-1.5 h-4 rounded-full bg-[#2E8B57]" />
                    <span className="w-1.5 h-4 rounded-full bg-[#F27A3A]" />
                    <span className="w-1.5 h-4 rounded-full bg-[#F2C94C]" />
                  </div>
                </div>

                {/* Top-right */}
                <div className="absolute top-6 right-6 z-10 flex items-center justify-center w-14 h-14 rounded-full bg-white shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                  <HeartHandshake className="w-6 h-6 text-[#F27A3A]" />
                </div>

                {/* Bottom-left, sitting on green band */}
                <div className="absolute bottom-10 left-10 z-10 flex items-center justify-center w-13 h-13 rounded-full bg-white shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                  <Users className="w-5 h-5 text-[#2E8B57]" />
                </div>

                {/* Bottom-right, sitting on green band */}
                <div className="absolute bottom-10 right-10 z-10 flex items-center justify-center w-13 h-13 rounded-full bg-white shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                  <DollarSign className="w-5 h-5 text-[#F27A3A]" />
                </div>

                {/* TITLE TEXT */}
                <h1 className="relative z-10 text-center text-white text-xl md:text-2xl font-semibold leading-snug mt-10 md:mt-12">
                  Votre plateforme de crowdfunding pour
                  <br className="hidden md:block" />
                  <span className="md:leading-snug">
                    {" "}
                    soutenir le bien commun
                  </span>
                </h1>
              </div>

              {/* BOTTOM WHITE CONTENT */}
              <div className="px-8 pt-6 pb-8 bg-white">
                {/* Two stat cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                  <div className="rounded-2xl border border-[#E6DED1] bg-[#FBF7EF] px-6 py-5 flex flex-col justify-center">
                    <p className="text-sm text-[#6B5B4A] mb-1">Capital total</p>
                    <p className="text-3xl md:text-4xl font-semibold text-[#2E8B57]">
                      34&nbsp;255&nbsp;€
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#E6DED1] bg-[#FBF7EF] px-6 py-5 flex flex-col justify-center">
                    <p className="text-sm text-[#6B5B4A] mb-1">Capital total</p>
                    <p className="text-3xl md:text-4xl font-semibold text-[#2E8B57]">
                      7&nbsp;ans
                    </p>
                  </div>
                </div>

                {/* Allocation header + avatars */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="text-[#3E2207] font-semibold text-base md:text-lg">
                    Allocation par secteur
                  </h3>

                  <div className="flex -space-x-3">
                    {/* avatar placeholders; swap with real <Image /> if you have assets */}
                    <div className="w-10 h-10 rounded-full bg-[#F27A3A] border-2 border-white shadow-[0_4px_14px_rgba(0,0,0,0.18)]" />
                    <div className="w-10 h-10 rounded-full bg-[#2E8B57] border-2 border-white shadow-[0_4px_14px_rgba(0,0,0,0.18)]" />
                    <div className="w-10 h-10 rounded-full bg-[#F2C94C] border-2 border-white shadow-[0_4px_14px_rgba(0,0,0,0.18)]" />
                    <div className="w-10 h-10 rounded-full bg-[#F2994A] border-2 border-white shadow-[0_4px_14px_rgba(0,0,0,0.18)]" />
                  </div>
                </div>

                {/* Allocation bar */}
                <div className="w-full h-9 rounded-2xl overflow-hidden shadow-[0_4px_14px_rgba(0,0,0,0.12)] flex">
                  <div className="bg-[#2E8B57]" style={{ width: "20%" }} />
                  <div className="bg-[#F27A3A]" style={{ width: "60%" }} />
                  <div className="bg-[#2E8B57]" style={{ width: "20%" }} />
                </div>

                {/* labels */}
                <div className="flex justify-between mt-3 text-[13px] text-[#6B5B4A]">
                  <span>Environnement: 20%</span>
                  <span>Alimentaire: 60%</span>
                  <span>Art: 20%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Cards Section */}
      <div className="max-w-7xl w-full px-4 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="relative rounded-3xl"
              style={{
                background: card.bgGradient,
                boxShadow: card.shadow,
                minHeight: "280px",
                padding: "6px",
                position: "relative",
              }}
            >
              {/* Border overlay */}
              <div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  background: card.borderGradient,
                  WebkitMask:
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                  padding: "6px",
                }}
              />

              {/* Content wrapper */}
              <div
                className="relative rounded-[18px] overflow-hidden h-full"
                style={{ background: card.bgGradient }}
              >
                {/* Background vector for first card */}
                {index === 0 && (
                  <div className="absolute bottom-0 flex items-end justify-center overflow-hidden">
                    <div className="relative w-full h-full">
                      <Image
                        src={semiEarthVector}
                        alt="Background Vector"
                        width={600}
                        height={300}
                        className="object-bottom"
                        priority
                      />
                    </div>
                  </div>
                )}

                <div className="relative z-10 pt-8 md:pt-10 px-8 md:px-10 pb-0 flex flex-col h-full text-center">
                  {/* Text Content */}
                  <div className="mb-6">
                    <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold mb-3 tracking-wide">
                      {card.title}
                    </h2>
                    <p className="text-white/90 text-sm md:text-base">
                      {card.subtitle}
                    </p>
                  </div>

                  {/* Image Container */}
                  <div className="flex-1 flex items-end justify-center mt-auto mb-0">
                    <div className="relative w-full h-32 md:h-40">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        className="object-contain object-bottom"
                        priority={index === 0}
                      />
                    </div>
                  </div>
                </div>

                {/* Decorative overlay gradient */}
                <div
                  className="absolute inset-0 opacity-30 pointer-events-none rounded-[18px]"
                  style={{
                    background: `radial-gradient(circle at top left, ${card.borderColor}33 0%, transparent 50%)`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
