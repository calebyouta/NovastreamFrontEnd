import { Box } from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { FaTiktok, FaYoutube } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="bg-base-200 text-base-content rounded-t-4xl overflow-hidden shadow-inner"
    >
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-around gap-10">
        <div className="flex flex-col space-y-3 text-center md:text-left">
          <h6 className="footer-title text-lg font-bold text-accent">Blog</h6>
          <p className="font-bold">Adresse</p>
          <p>Yaoundé / Douala / Kribi</p>
          <p className="font-bold mt-3">Téléphone & Email</p>
          <p>+237 657 016 882</p>
          <p>nova.stream@gmail.com</p>
        </div>

        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h6 className="footer-title text-lg font-bold text-accent">
            Newsletter
          </h6>
          <p className="text-sm mb-3">
            Restez informé de nos dernières actualités et projets !
          </p>
          <form className="form-control w-full max-w-sm">
            <div className="join">
              <input
                type="email"
                placeholder="Entrez votre email"
                className="input input-bordered join-item w-full"
              />
              <button className="btn btn-accent join-item">S’abonner</button>
            </div>
          </form>
        </div>
      </div>

      <div className="border-t border-base-300">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-5 gap-4">
          <div className="flex items-center gap-3 text-center md:text-left">
            <Box className="size-8 text-accent" />
            <p className="text-sm">
              <span className="font-semibold">NOVA Productions Ltd.</span>
              <br />
              Providing reliable tech since 1992
            </p>
          </div>

          <div className="flex items-center gap-6 justify-center">
            <a href="https://www.tiktok.com" target="_blank" rel="noreferrer">
              <FaTiktok className="size-6 hover:text-accent transition" />
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noreferrer">
              <FaYoutube className="size-6 hover:text-accent transition" />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
              <FaFacebook className="size-6 hover:text-accent transition" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
