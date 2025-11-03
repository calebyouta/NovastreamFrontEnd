import { Box, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-base-100 shadow-md px-4 py-4 sticky top-0 z-50 w-full overflow-x-hidden">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* --- Logo --- */}
        <p className="text-2xl sm:text-3xl flex font-bold items-center whitespace-nowrap">
          <Box className="size-7 sm:size-8 text-accent mr-1" />
          NOVA<span className="text-accent">STREAM</span>
          <sup className="text-xs ml-1">Productions</sup>
        </p>

        {/* --- Menu pour écrans moyens et grands --- */}
        <ul className="hidden md:flex text-lg font-semibold space-x-4">
          <li className="btn btn-ghost">
            <a href="#Accueil">Accueil</a>
          </li>
          <li className="btn btn-ghost">
            <a href="#services">Services</a>
          </li>
          <li className="btn btn-ghost">
            <a href="#actualites">Actualités</a>
          </li>
          <li className="btn btn-ghost">
            <a href="#portfolio">Portfolio</a>
          </li>
          <li className="btn btn-ghost">
            <a href="#equipe">Équipe</a>
          </li>
          <li className="btn btn-ghost">
            <a href="#footer">Contact</a>
          </li>
        </ul>

        {/* --- Icône menu pour petits écrans --- */}
        <button
          className="md:hidden text-accent focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* --- Menu déroulant sur petits écrans --- */}
      {isOpen && (
        <ul className="flex flex-col mt-4 space-y-2 text-lg font-semibold md:hidden animate-slideDown w-full px-2">
          {[
            ["#Accueil", "Accueil"],
            ["#services", "Services"],
            ["#actualites", "Actualités"],
            ["#portfolio", "Portfolio"],
            ["#equipe", "Équipe"],
            ["#footer", "Contact"],
          ].map(([href, label]) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setIsOpen(false)}
                className="block w-full px-3 py-2 rounded-lg hover:bg-base-300 text-center"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
