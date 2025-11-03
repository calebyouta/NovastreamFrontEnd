import { X } from "lucide-react";
import { useState } from "react";
import {
  default as img1,
  default as img2,
  default as img3,
  default as img4,
  default as img5,
} from "../assets/moi.jpg";
import Title from "./Title";
type Skill = {
  id: number;
  name: string;
  role: string;
  desc: string;
  image: string;
};

const skills = [
  {
    id: 1,
    name: "JUST WOAN",
    role: "Réalisateur",
    desc: "Expert en captation multicaméra et mise en scène visuelle.",
    image: img1,
  },
  {
    id: 2,
    name: "WILLY FONOU",
    role: "Monteur vidéo",
    desc: "Spécialiste du storytelling et du montage créatif.",
    image: img2,
  },
  {
    id: 3,
    name: "GRACE DIVINE",
    role: "Chargée de production",
    desc: "Coordonne les tournages et gère les relations partenaires.",
    image: img3,
  },
  {
    id: 4,
    name: "EBAM'S STEVES",
    role: "Directeur photo",
    desc: "Passionné de lumière et de composition d’image.",
    image: img4,
  },
  {
    id: 5,
    name: "YOUTA CALEB",
    role: "Technicien audiovisuel & Developpeur d'application",
    desc: "Assure la maintenance et la qualité des équipements.",
    image: img5,
  },
];

const Equipe = () => {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  return (
    <div id="equipe" className="relative">
      <Title title="Notre Équipe" />

      {/* Liste des membres */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
        {skills.map((skill) => (
          <div
            key={skill.id}
            onClick={() => setSelectedSkill(skill)}
            className="cursor-pointer flex flex-col items-center transition-transform hover:scale-105"
          >
            <div className="w-31 h-31 rounded-full border-2 border-accent overflow-hidden shadow-lg">
              <img
                src={skill.image}
                alt={skill.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="mt-2 text-sm font-bold text-amber-50">
              {skill.name}
            </span>
          </div>
        ))}
      </div>

      {selectedSkill && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setSelectedSkill(null)} // ferme quand on clique dehors
        >
          <div
            onClick={(e) => e.stopPropagation()} // empêche la fermeture au clic sur la card
            className="bg-neutral-900 text-white rounded-xl shadow-2xl p-6 max-w-sm w-11/12 animate-fadeIn"
          >
            <button
              onClick={() => setSelectedSkill(null)}
              className="absolute cursor-pointer top-3 right-4 text-gray-400 hover:text-white"
            >
              <X />
            </button>

            <div className="flex flex-col items-center space-y-4">
              <img
                src={selectedSkill.image}
                alt={selectedSkill.name}
                className="w-40 h-40 rounded-full object-cover border-4 border-accent"
              />
              <h3 className="text-xl font-bold text-amber-100">
                {selectedSkill.name}
              </h3>
              <p className="text-sm text-amber-200 italic">
                {selectedSkill.role}
              </p>
              <p className="text-gray-300 text-center">{selectedSkill.desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Equipe;
