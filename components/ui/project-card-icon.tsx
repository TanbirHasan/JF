import { HandCoins } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import { Button } from "./button";

interface ProjectCardProps {
  icon: StaticImageData;
  category: string;
  place: string;
  title: string;
  description: string;
  progress1?: number;
  progress2?: number;
  status?: "finished" | "countdown";
  countdownText?: string;
  bgColor: string;
  variant: "orange" | "green";
}

const ProjectCard = ({
  icon,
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

  const accentDotClass = isOrange ? "bg-primary" : "bg-secondary";
  const accentBarClass = isOrange ? "bg-primary" : "bg-secondary";
  const accentLeafClass = isOrange ? "text-[#F77A3D]" : "text-[#16A34A]";
  const accentButtonClass = isOrange ? "bg-primary" : "bg-secondary";

  return (
    <div
      className={`${bgColor} rounded-3xl p-6 shadow-[0_4px_14px_rgba(0,0,0,0.07)] flex flex-col`}
    >
      <div
        className="
    w-20 h-20 rounded-3xl bg-white 
    flex items-center justify-center
    shadow-[0px_4px_16px_rgba(0,0,0,0.06),0px_-2px_6px_rgba(255,255,255,0.9)]
    border border-[#F1F1F1]
  "
      >
        <Image src={icon} width={30} height={30} alt="icon" />
      </div>

      <div className="flex gap-2 mt-4 text-sm">
        <span className="px-3 py-1 bg-white text-brown-deep rounded-full shadow-sm flex items-center gap-2">
          <span className={`w-1.5 h-1.5 rounded-full ${accentDotClass}`}></span>
          {category}
        </span>

        <span className="px-3 py-1 bg-white text-brown-deep rounded-full shadow-sm flex items-center gap-2">
          <span className={`w-1.5 h-1.5 rounded-full ${accentDotClass}`}></span>
          {place}
        </span>
      </div>

      <h3 className="text-2xl font-semibold text-brown-deep mt-4">{title}</h3>

      <p className="text-brown-deep mt-2 mb-4 line-clamp-2">{description}</p>

      {typeof progress1 === "number" && (
        <div className="bg-white rounded-lg px-4 py-2 flex items-center justify-between mb-3 shadow-sm">
          <div className="flex items-center gap-2">
            <HandCoins className={`w-4 h-4 ${accentLeafClass}`} />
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

      {typeof progress2 === "number" && (
        <div className="bg-white rounded-lg px-4 py-2 flex items-center justify-between mb-3 shadow-sm">
          <div className="flex items-center gap-2">
            <HandCoins className={`w-4 h-4 ${accentLeafClass}`} />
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

      <div className="mt-auto h-auto flex items-end">
        {status === "finished" && (
          <Button
            className={`
    w-full ${accentButtonClass} text-white rounded-xl  py-3
    font-semibold flex items-center justify-center
    h-full
  `}
          >
            Projet terminé
          </Button>
        )}

        {status === "countdown" && (
          <div
            className={`
    w-full ${accentButtonClass} text-white rounded-xl  py-3
    flex flex-col items-center justify-center
    font-semibold h-full
  `}
          >
            <span className="text-sm opacity-90 leading-none">Fin dans</span>
            <span className="text-lg leading-none">{countdownText}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
