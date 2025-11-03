import { Box, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-base-100 shadow-md px-6 py-4 sticky top-0 z-50">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <p className="text-3xl flex font-bold items-center">
          <Box className="size-8 text-accent " />
          NOVA<span className="text-accent">STREAM</span>
          <sup className="text-xs">Productions</sup>
        </p>

        {/* Menu pour les écrans moyens et grands */}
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

        {/* Icône menu pour petits écrans */}
        <button
          className="md:hidden text-accent focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Menu déroulant sur petits écrans */}
      {isOpen && (
        <ul className="flex flex-col mt-4 space-y-2 text-lg font-semibold md:hidden animate-slideDown">
          <li>
            <a
              href="#Accueil"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-base-300"
            >
              Accueil
            </a>
          </li>
          <li>
            <a
              href="#services"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-base-300"
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#actualites"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-base-300"
            >
              Actualités
            </a>
          </li>
          <li>
            <a
              href="#portfolio"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-base-300"
            >
              Portfolio
            </a>
          </li>
          <li>
            <a
              href="#equipe"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-base-300"
            >
              Équipe
            </a>
          </li>
          <li>
            <a
              href="#footer"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-base-300"
            >
              Contact
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
