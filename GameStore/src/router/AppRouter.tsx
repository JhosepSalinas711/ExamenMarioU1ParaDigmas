import {Routes, Route} from "react-router-dom";
import { CatalogPage } from "../presentation/pages/catalog/CatalogPage";
import { NavBar } from "../presentation/components/layout/Navbar";
import { HomePage } from "../presentation/pages/home/HomePage";

export const AppRouter = () => {
    return (
        <div>
            <NavBar/>

            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/catalog" element={<CatalogPage />} />
            </Routes>
        </div>
    );
};