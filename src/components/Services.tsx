import img2 from "../assets/services/img2.jpg";
import img4 from "../assets/services/img3.jpg";
import img1 from "../assets/services/img4.jpg";
import img3 from "../assets/services/img5.jpg";
import Title from "./Title";
const services = [
  {
    id: 1,
    title: "Capturations & Diffusion Live Multimédia",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae magni deserunt debitis recusandae ab harum totam, eum facilis et ratione officia ut inventore aspernatur",
    plateformes: ["Youtube", "Tik tok", "Facebook", "Instagram..."],
    VoirImage: "#",
    image: img1,
  },
  {
    id: 2,
    title: "Production audiovisuelle & cinéma",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae magni deserunt debitis recusandae ab harum totam, eum facilis et ratione officia ut inventore aspernatur",
    plateformes: ["Documantaires", "Clips", "Publicités", "Capsules..."],
    VoirImage: "#",
    image: img2,
  },
  {
    id: 3,
    title: "Postproduction",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae magni deserunt debitis recusandae ab harum totam, eum facilis et ratione officia ut inventore aspernatur",
    plateformes: ["Montage", "Etalonnage", "Mixage audio", "Colorimétrie"],
    VoirImage: "#",
    image: img3,
  },
  {
    id: 4,
    title: "Equipements clés",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae magni deserunt debitis recusandae ab harum totam, eum facilis et ratione officia ut inventore aspernatur",
    plateformes: ["ATEM", "Canon C300", "Tascam..."],
    VoirImage: "#",
    image: img4,
  },
];
const Services = () => {
  return (
    <div id="services" className="mt-10">
      <Title title="Nos services" />
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.id}
            className="h-fit rounded-xl bg-base-300 p-5 shadow-lg"
          >
            <img
              src={service.image}
              alt={service.title}
              className="h-56 w-full rounded-xl object-cover"
            />
            <div>
              <h1 className="my-2 font-bold">{service.title}</h1>
              <p className="text-sm">{service.description}</p>
            </div>
            <div className="my-3 flex flex-wrap gap-2">
              {service.plateformes.map((plat, index) => (
                <span className="badge badge-accent badge-sm" key={index}>
                  {plat}
                </span>
              ))}
            </div>
            <div className="flex">
              <a className="btn btn-accent w-3/3" href={service.VoirImage}>
                Plus Détails
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
