import Image, { StaticImageData } from "next/image";
import Link from "next/link";

import handCoin from "@/assets/home/hand-coin.png";
import handLove from "@/assets/home/hand-love.png";
import handLoveGreen from "@/assets/home/hand-love-green.png";
import { Button } from "./button";

const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

interface ProjectCardProps {
  image: StaticImageData;
  category: string;
  place: string;
  title: string;
  description: string;
  progress1?: number;
  progress2?: number;
  status?: string;
  countdownText?: string;
  bgColor: string;
  variant: string;
}

const ProjectCard = ({
  image,
  category,
  place,
  title,
  description,
  progress1,
  progress2,
  status,
  countdownText,
  bgColor,
  variant,
}: ProjectCardProps) => {
  const isOrange = variant === "orange";

  const accentDotClass = isOrange ? "bg-[#F77A3D]" : "bg-[#16A34A]";
  const accentBarClass = isOrange ? "bg-[#F77A3D]" : "bg-[#16A34A]";
  const accentButtonClass = isOrange ? "bg-[#F77A3D]" : "bg-[#16A34A]";

  return (
    <Link
      href={`/projects/${slugify(category)}/${slugify(title)}`}
      className="block"
    >
      <div
        className={`${bgColor} rounded-3xl p-6 shadow-[0_4px_14px_rgba(0,0,0,0.07)] flex flex-col`}
      >
        <div className="rounded-2xl flex items-center justify-center">
          <Image
            src={image}
            alt={title}
            width={400}
            height={150}
            className="rounded-lg object-cover"
          />
        </div>

        {/* BADGES */}
        <div className="flex gap-2 mt-4 text-sm">
          <span className="px-3 py-1 bg-white text-brown-deep rounded-full shadow-sm flex items-center gap-2">
            <span
              className={`w-1.5 h-1.5 rounded-full ${accentDotClass}`}
            ></span>
            {category}
          </span>

          <span className="px-3 py-1 bg-white text-brown-deep rounded-full shadow-sm flex items-center gap-2">
            <span
              className={`w-1.5 h-1.5 rounded-full ${accentDotClass}`}
            ></span>
            {place}
          </span>
        </div>

        {/* TITLE */}
        <h3
          className={`text-2xl font-semibold mt-4 ${
            category === "Environment" ? "text-secondary" : "text-brown-deep"
          }`}
        >
          {title}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-brown-deep mt-2 mb-4 line-clamp-2">{description}</p>

        {/* PROGRESS 1 */}
        {typeof progress1 === "number" && (
          <div className="bg-[#FFF7F3] rounded-lg px-4 py-2 flex items-center justify-between mb-3 shadow-sm">
            <div className="flex items-center gap-2">
              {category === "Environment" ? (
                <Image
                  src={handLoveGreen}
                  alt="Hand Love Icon"
                  width={16}
                  height={16}
                />
              ) : (
                <Image
                  src={handLove}
                  alt="Hand Love Icon"
                  width={16}
                  height={16}
                />
              )}

              <div className="w-36 h-1.5 bg-gray-200 rounded-full">
                <div
                  className={`h-1.5 rounded-full ${accentBarClass}`}
                  style={{ width: `${progress1}%` }}
                ></div>
              </div>
            </div>
            <span className="font-semibold">{progress1}%</span>
          </div>
        )}

        {/* PROGRESS 2 */}
        {typeof progress2 === "number" && (
          <div className="bg-[#FFF7F3] rounded-lg px-4 py-2 flex items-center justify-between mb-3 shadow-sm">
            <div className="flex items-center gap-2">
              {category === "Environment" ? (
                <Image
                  src={handLoveGreen}
                  alt="Hand Love Icon"
                  width={16}
                  height={16}
                />
              ) : (
                <Image
                  src={handCoin}
                  alt="Hand Coin Icon"
                  width={16}
                  height={16}
                />
              )}
              <div className="w-36 h-1.5 bg-gray-200 rounded-full">
                <div
                  className={`h-1.5 rounded-full ${accentBarClass}`}
                  style={{ width: `${progress2}%` }}
                ></div>
              </div>
            </div>
            <span className="font-semibold">{progress2}%</span>
          </div>
        )}

        {/* BUTTON WRAPPER (FIXED HEIGHT → FIXED ALIGNMENT) */}
        <div className="mt-auto h-[90px] flex items-end">
          {status === "finished" && (
            <Button
              className={` 
                w-full min-h-[60px] 
                ${accentButtonClass} text-white rounded-xl  
                font-semibold flex items-center justify-center
              `}
            >
              Projet terminé
            </Button>
          )}

          {status === "countdown" && (
            <div
              className={`
                w-full min-h-[60px]
                ${accentButtonClass} text-white rounded-xl  
                flex flex-col items-center justify-center font-semibold
              `}
            >
              <span className="text-sm opacity-90 leading-none">Fin dans</span>
              <span className="text-lg leading-none">{countdownText}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
