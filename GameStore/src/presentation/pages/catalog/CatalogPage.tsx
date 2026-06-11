import React, { useState } from "react";
import { GameCard } from "../../components/games/GameCard";

const GAMES_DATA = [
  {
    title: "The Legend of Zelda",
    genre: "Aventura",
    price: 59.99,
    available: true,
    icon: "sword",
  },
  {
    title: "FIFA 25",
    genre: "Deportes",
    price: 49.99,
    available: false,
  },
  {
    title: "Elden Ring",
    genre: "RPG",
    price: 39.99,
    available: true,
  },
  {
    title: "Minecraft",
    genre: "Sandbox",
    price: 29.99,
    available: true,
  },
  {
    title: "Call of Duty",
    genre: "Acción",
    price: 69.99,
    available: false,
  },
  {
    title: "Mario Kart 8",
    genre: "Carreras",
    price: 54.99,
    available: true,
  },
];

export const CatalogPage: React.FC = () => {
  const [cartCount, setCartCount] = useState<number>(0);
  const [totalSpent, setTotalSpent] = useState<number>(0);
  const [showCart, setShowCart] = useState<boolean>(false);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
    setTotalSpent((prev) => prev + 59.99);
  };

  const handleClearCart = () => {
    setCartCount(0);
    setTotalSpent(0);
  };

  const handleToggleCart = () => {
    setShowCart((prev) => !prev);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-violet-700 mb-8 text-left">
        Catálogo de Juegos
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {GAMES_DATA.map((game, index) => (
          <GameCard
            key={index}
            title={game.title}
            genre={game.genre}
            price={game.price}
            avaiable={game.available}
            icon={game.icon}
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-4 mb-8">
        <button
          onClick={handleAddToCart}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition-colors duration-200"
        >
          Agregar al carrito (+$59.99)
        </button>
        <button
          onClick={handleClearCart}
          className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded transition-colors duration-200"
        >
          Vaciar carrito
        </button>
        <button
          onClick={handleToggleCart}
          className="bg-slate-600 hover:bg-slate-700 text-white font-medium py-2 px-4 rounded transition-colors duration-200"
        >
          {showCart ? "Ocultar resumen" : "Ver resumen"}
        </button>
      </div>

      {showCart && (
        <div className="max-w-sm bg-blue-50 border border-blue-200 rounded-lg p-5 text-left shadow-sm">
          <h3 className="font-bold text-blue-900 mb-3 text-lg">
            Resumen del carrito
          </h3>
          <div className="space-y-1 text-blue-950 font-medium">
            <p>Juegos en carrito: <span className="font-bold">{cartCount}</span></p>
            <p>Total a pagar: <span className="font-bold">${totalSpent.toFixed(2)}</span></p>
          </div>
        </div>
      )}
    </div>
  );
};
