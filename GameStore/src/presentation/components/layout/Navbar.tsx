import { Home, Menu, Book, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "./NavLink";

export const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    console.log(isMenuOpen);
  };
  return (
    <nav className="bg-violet-600 text-white shadow-md">
        <div className="max-w-7x1 mx-auto px-4">
            <div className="flex items-center justify-between h-16">
                {/* Inicio logo y titulo */}
                <div className="flex items-center">
                    <span className="text-2xl font-bold">GameStore</span>
                </div>
                {/* Final logo y titulo */}

                {/* Inicio menu navegacion */}
                    <div className="hidden md:flex items-center space-x-4">
                        <NavLink icon={<Home size={18} />} text="Inicio" to="/" />
                        <NavLink icon={<Book size={18} />} text="Catalogo" to="/catalog" />
                    </div>
                {/* Final menu navegacion */}

                {/*Inicio boton menu movil*/}
                <div className="md:hidden flex items-center">
                    <button
                    onClick={toggleMenu}
                    className="text-white hover:text-gray-300p-2 focus:outline-none"
                    >
                    {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
                {/*Fin boton menu movil*/}


            </div>
        </div>
    </nav>
  );
};