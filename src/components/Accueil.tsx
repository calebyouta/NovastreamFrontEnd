import img2 from "../assets/services/img2.jpg";
import img1 from "../assets/services/img4.jpg";
import img3 from "../assets/services/img5.jpg";

const Accueil = () => {
  return (
    <div
      id="Accueil"
      className="flex flex-col my-10 text-center md:flex-row md:items-center md:justify-between"
    >
      {/* --- SECTION IMAGES (DESKTOP) --- */}
      <div className="hidden md:flex flex-col items-center justify-center my-10 md:order-2 md:w-1/3">
        <div className="flex gap-6 items-center justify-center">
          <img
            src={img1}
            alt="image 1"
            className="w-52 h-52 md:w-60 md:h-60 border-4 border-accent object-cover shadow-xl"
            style={{
              borderRadius: "30% 70% 70% 30% / 67% 62% 35% 33%",
            }}
          />
          <img
            src={img2}
            alt="image 2"
            className="w-52 h-52 md:w-60 md:h-60 border-4 border-accent object-cover shadow-xl"
            style={{
              borderRadius: "30% 70% 70% 30% / 67% 62% 38% 33%",
            }}
          />
        </div>
        <div className="mt-6">
          <img
            src={img3}
            alt="image 3"
            className="w-52 h-52 md:w-60 md:h-60 border-4 border-accent object-cover shadow-xl mx-auto"
            style={{
              borderRadius: "30% 70% 70% 30% / 67% 62% 38% 33%",
            }}
          />
        </div>
      </div>

      {/* --- SECTION TEXTE --- */}
      <div className="space-y-10 flex flex-col items-center justify-center md:items-start md:w-1/2 md:order-1">
        <h1 className="font-bold text-3xl text-amber-50 md:text-4xl text-center md:text-left">
          Professionnaliser la captation et la diffusion <br /> audiovisuelle au
          Cameroun
        </h1>

        <p className="text-center md:text-left leading-relaxed">
          Notre mission est de produire des documentaires, films et <br />
          publicités de haute qualité et offrir aux artistes, <br />
          institutions et entreprises camerounaises une visibilité <br />
          mondiale grâce aux plateformes numériques.
        </p>

        {/* --- SECTION IMAGES (MOBILE) --- */}
        <div className="flex flex-col items-center justify-center my-6 md:hidden">
          <div className="flex gap-6 items-center justify-center">
            <img
              src={img1}
              alt="image 1"
              className="w-52 h-52 border-4 border-accent object-cover shadow-xl"
              style={{
                borderRadius: "30% 70% 70% 30% / 67% 62% 35% 33%",
              }}
            />
            <img
              src={img2}
              alt="image 2"
              className="w-52 h-52 border-4 border-accent object-cover shadow-xl"
              style={{
                borderRadius: "30% 70% 70% 30% / 67% 62% 38% 33%",
              }}
            />
          </div>

          <div className="mt-6">
            <img
              src={img3}
              alt="image 3"
              className="w-52 h-52 border-4 border-accent object-cover shadow-xl mx-auto"
              style={{
                borderRadius: "30% 70% 70% 30% / 67% 62% 38% 33%",
              }}
            />
          </div>
        </div>

        {/* --- BOUTON --- */}
        <a href="#" className="btn btn-accent w-3/4 md:w-fit ">
          Contactez-Nous
        </a>
      </div>
    </div>
  );
};

export default Accueil;
