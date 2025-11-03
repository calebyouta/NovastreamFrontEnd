import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import img2 from "../assets/Actualités/femme2.jpg";
import img1 from "../assets/services/img4.jpg";
import img3 from "../assets/services/img5.jpg";
import Title from "./Title";

const newsData = [
  {
    id: 1,
    title: "NovaStream couvre le Festival XYZ",
    date: "Oct 2025",
    image: img1,
  },
  {
    id: 2,
    title: "Nouveau partenariat avec Vision Média",
    date: "Nov 2025",
    image: img2,
  },
  {
    id: 3,
    title: "Formation sur la captation live pro",
    date: "Déc 2025",
    image: img3,
  },
];

const Actualités = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === newsData.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? newsData.length - 1 : prev - 1));
  };

  // Défilement automatique toutes les 7 secondes
  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <div
      id="actualites"
      className="relative w-full py-10 flex flex-col items-center text-center overflow-hidden"
    >
      <Title title="Nos actualités" />
      <div className="bg-base-200 p-5 rounded-2xl">
        {/* Carrousel principal */}
        <div className="relative w-full max-w-5xl overflow-hidden rounded-xl shadow-lg">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${current * 100}%)`,
              width: `${newsData.length * 35}%`,
            }}
          >
            {newsData.map((news) => (
              <div
                key={news.id}
                className="relative w-full flex-shrink-0 flex"
                style={{ flex: "0 0 100%" }}
              >
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-96 object-cover object-center rounded-xl"
                />

                {/* Overlay texte */}
                <div className="absolute inset-0 bg-black/40 flex flex-col justify-end text-left p-6">
                  <h3 className="text-2xl font-semibold text-amber-100 drop-shadow-lg">
                    {news.title}
                  </h3>
                  <p className="text-sm text-gray-200">{news.date}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Flèches navigation */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/40 p-3 rounded-full hover:bg-black/60 transition"
          >
            <FaArrowLeft className="text-white text-xl" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/40 p-3 rounded-full hover:bg-black/60 transition"
          >
            <FaArrowRight className="text-white text-xl" />
          </button>
        </div>

        {/* Bouton “Voir les coulisses” */}
        <div className="mt-8">
          <a
            href="#"
            className="btn btn-accent px-6 py-3 font-semibold text-white hover:scale-105 transition-transform duration-300"
          >
            Voir les coulisses
          </a>
        </div>
      </div>
    </div>
  );
};

export default Actualités;
