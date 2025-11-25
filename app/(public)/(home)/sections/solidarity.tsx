import Image from "next/image";
import jamaFunding from "@/assets/home/jama-funding.png";

export default function SolidaritySection() {
  return (
    <section className="w-full bg-[#FBF7EF]">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center bg-white p-12 rounded-4xl">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#3E2207] leading-tight">
              Rejoignez un mouvement de solidarité qui change le monde.
            </h2>

            <button className="bg-[#1F8CFF] hover:bg-[#0059B8] text-white font-semibold px-8 py-4 rounded-full flex items-center gap-3 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
              <span>Commencer à contribuer</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12H3M21 12L15 6M21 12L15 18" />
              </svg>
            </button>
          </div>

          {/* Right Image */}
          <div className="relative w-full h-[350px] md:h-[400px] lg:h-[450px] flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px] h-full">
              <Image
                src={jamaFunding}
                alt="Solidarity Movement"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
