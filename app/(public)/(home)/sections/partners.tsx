import Image from "next/image";
import partnerOne from "@/assets/home/partner-one.png";
import partnerTwo from "@/assets/home/partner-two.png";
import partnerThree from "@/assets/home/partner-three.png";
import partnerFour from "@/assets/home/partner-four.png";

export default function PartnersSection() {
  const partners = [
    { image: partnerOne, alt: "Incub' Innov" },
    { image: partnerTwo, alt: "Bond' Innov" },
    { image: partnerThree, alt: "Congruence Consulting" },
    { image: partnerFour, alt: "Habaka" },
  ];

  return (
    <section className="w-full bg-[#FBF7EF]">
      <div className="container-max">
        <div className="p-12 bg-white rounded-4xl">
          {/* Title */}
          <h2 className="text-center text-2xl md:text-3xl font-semibold text-[#2D1810] mb-10 md:mb-12">
            Partenaires
          </h2>

          {/* Partners Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center justify-items-center">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="relative w-full h-24 md:h-28 flex items-center justify-center transition-transform duration-300 hover:scale-110"
              >
                <Image
                  src={partner.image}
                  alt={partner.alt}
                  fill
                  className="object-contain"
                  priority={index < 4}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
