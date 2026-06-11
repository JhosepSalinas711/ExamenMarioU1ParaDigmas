import { GameBadge } from "./GameBadge";

interface props {
    title: string;
    genre: string;
    price: number;
    avaiable: boolean;
    icon?: React.ReactNode;
}

export const GameCard = ({title, genre, price, avaiable, icon}: props) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-4">
            {icon && <div className="text-2xl ">{icon}</div>}
            <h2 className="font-bold text-lg text-gray-800">{title}</h2>
      
            <p className="text-sm text-gray-500">{genre}</p>
      
            <p className="font-semibold text-gray-900">${price.toFixed(2)}</p>

            <div className="mt-auto pt-2">
                {avaiable ? (
                <GameBadge label="Disponible" color="bg-green-500" />
                ) : (
                <GameBadge label="Agotado" color="bg-red-500" />
                )}
            </div>
        </div>
    )
}

