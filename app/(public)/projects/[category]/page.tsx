import farming from "@/assets/projects/farming.jpg";
import kids from "@/assets/projects/farming.jpg";
import parenting from "@/assets/projects/farming.jpg";
import ProjectCard from "@/components/ui/project-card-image";
import ExploreProject from "../../(home)/sections/explore-project";

type Props = {
  params: Promise<{
    category: string;
  }>;
};

export default async function CategoryProjectsPage({ params }: Props) {
  const { category } = await params;

  const projects = [
    {
      image: farming,
      category: "Social",
      place: "Le Mesnil-St-De, FR",
      title: "Les etoiles de la confiance",
      description:
        "Des outils éducatifs/cartes positives pour aider chaque enfant à croître en lui, s'aimer tel qu'il est et faire briller...",
      progress1: 17,
      progress2: 100,
      status: "countdown",
      countdownText: "3j 07h 14m 27s",
      bgColor: "bg-white",
      variant: "orange",
    },
    {
      image: kids,
      category: "Environment",
      place: "Pantin, FR",
      title: "Lanterne Verte",
      description:
        "Dans plusieurs quartiers périphériques de Ndolo, les habitants vivent sans éclairage public.",
      progress1: 100,
      progress2: 120,
      status: "finished",
      countdownText: "",
      bgColor: "bg-green-100",
      variant: "green",
    },
    {
      image: parenting,
      category: "Environment",
      place: "Pantin, FR",
      title: "Lanterne Verte",
      description:
        "Dans plusieurs quartiers périphériques de Ndolo, les habitants vivent sans éclairage public.",
      progress1: 100,
      progress2: 120,
      status: "finished",
      countdownText: "",
      bgColor: "bg-green-100",
      variant: "green",
    },
  ];

  return (
    <div className="bg-section-bg">
      <div className="container-max">
        <ExploreProject />
        <div className="text-center my-5">
          <h1 className="text-4xl capitalize font-semibold">{category}</h1>
        </div>

        <div className="project-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              image={project.image}
              category={project.category}
              place={project.place}
              title={project.title}
              description={project.description}
              progress1={project.progress1}
              progress2={project.progress2}
              status={project.status}
              countdownText={project.countdownText}
              bgColor={project.bgColor}
              variant={project.variant}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
