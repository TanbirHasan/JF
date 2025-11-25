import {
  Heart,
  Sparkles,
  Leaf,
  Users,
  Wrench,
  Plus,
  Clock,
} from "lucide-react";

export default function JamaafundingHero() {
  return (
    <div className="min-h-screen via-gray-50 relative overflow-hidden">
      {/* Top Icons - Positioned exactly as in design */}
      <div className="absolute top-8 left-1/4 transform -translate-x-1/2 w-14 h-14 bg-orange-400 rounded-2xl flex items-center justify-center shadow-lg">
        <Heart className="w-7 h-7 text-white" fill="white" />
      </div>

      <div className="absolute top-12 left-1/2 transform -translate-x-1/2">
        <div className="relative">
          <div className="w-8 h-8 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-orange-400" />
          </div>
        </div>
      </div>

      <div className="absolute top-8 right-1/4 transform translate-x-1/2 w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
        <Leaf className="w-8 h-8 text-white" />
      </div>

      {/* Left Sidebar Icon */}
      <div className="absolute left-0 top-28 w-12 h-20 bg-gradient-to-b from-yellow-300 to-yellow-400 rounded-r-2xl flex flex-col items-center justify-center shadow-lg">
        <div className="text-white font-bold text-xs leading-tight">
          <div>JA</div>
          <div>MA</div>
        </div>
      </div>

      {/* Right Sidebar Icon */}
      <div className="absolute right-0 top-32 w-16 h-28 bg-gradient-to-b from-orange-400 to-orange-500 rounded-l-3xl flex items-center justify-center shadow-xl">
        <div className="text-white font-bold text-2xl">S</div>
      </div>

      {/* Main Content Container */}
      <div className="container mx-auto px-8 pt-32 pb-32 max-w-6xl relative z-10">
        {/* Hero Text */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight px-4">
            Jamaafunding, est une plateforme de crowdtiming dédiée aux projets
            solidaires, sociaux, innovants et de développement économique
            partout dans le monde.
          </h1>
        </div>

        {/* Subtitle Section */}
        <div className="text-center mb-20 relative">
          {/* Left Icon */}
          <div className="absolute left-12 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
            <Users className="w-6 h-6 text-white" />
          </div>

          {/* Right Icon */}
          <div className="absolute right-12 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-blue-400 rounded-xl flex items-center justify-center shadow-lg">
            <Wrench className="w-6 h-6 text-white" />
          </div>

          <p className="text-gray-700 text-lg max-w-xl mx-auto leading-relaxed">
            Nous souhaitons principalement créer des synergies
            <br />
            entre acteurs du monde solidaire et favoriser
            <br />
            l&apos;échange de compétences.
          </p>
        </div>

        {/* Cards Section with Semi-Ellipse Background */}
        <div className="relative p-6">
          {/* Background for all cards */}
          <div
            className="absolute inset-0 rounded-3xl z-0"
            style={{
              background:
                "linear-gradient(339.09deg, rgba(255, 150, 52, 0.52) 15.56%, rgba(255, 255, 255, 0.52) 86.54%)",
              borderBottom: "3px solid #FF7F32",
              boxShadow:
                "0px 36px 79px 0px #5921031A, 0px 144px 144px 0px #59210317, 0px 325px 195px 0px #5921030D, 0px 577px 231px 0px #59210303, 0px 902px 250px 0px #59210300",
            }}
          ></div>
          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {/* Flexifunding Card */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 relative h-auto md:h-[470px]">
              <div className="w-16 h-16 bg-[#2ECC71] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Plus className="w-8 h-8 text-white" strokeWidth={3} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Flexifunding
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Permet, en cas de difficulté d&apos;atteinte de l&apos;objectif de la
                collecte, et avec accord des contributeurs, de quand même
                considérer l&apos;idée de donner la somme récoltée au porteur de
                projet (cela dépendra du projet et de l&apos;urgence de son
                financement).
              </p>
            </div>

            {/* Crowdtiming Card */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 relative h-auto md:h-[470px]">
              <div className="w-16 h-16 bg-[#B21D18] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Crowdtiming
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Le crowdtiming est une combinaison du crowdfunding et du
                timefunding, appliqué aux projets nécessitant un financement par
                l&apos;argent ainsi que l&apos;intervention de bénévoles pour le mener à
                bien.
              </p>
            </div>

            {/* Timefunding Card */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 relative h-auto md:h-[470px]">
              <div className="w-16 h-16 bg-[#FFD102] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Timefunding
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Le timefunding permet de donner de son temps au profit de
                projets nécessitant l&apos;aide de bénévoles ayant des compétences
                clés.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden md:block">
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full h-64
                   rounded-t-[90%] transform scale-y-[1.5] origin-bottom -mb-52 z-10
                   bg-[#FCF5E9]"
        ></div>
      </div>
    </div>
  );
}
