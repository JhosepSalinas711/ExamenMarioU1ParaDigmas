import { DashboardCards } from "../../components/Home/DashBoardCards";

export const HomePage = () => {
    return (
        <div className="p-4">
            <h1 className="text-2xl text-blue-700">
                Bienvenido a GameStore
            </h1>

        {/* Cards Inicio */}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                <DashboardCards title="Juegos disponibles" countValue={120} />
                <DashboardCards title="Ofertas activas" countValue={15} />
                <a href="/catalog" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
                    Ver catálogo
                </a>
            </div>
        </div>
        
    );
};