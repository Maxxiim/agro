import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/mainLayout/MainLayout";
import HomePage from "./pages/HomePage/HomePage";
import CatalogPage from "./pages/CatalogPage/CatalogPage";
import ProductPage from "./pages/ProductPage/ProductPage";
import AboutPage from "./pages/AboutPage/AboutPage";
import ContactPage from "./pages/ContactPage/ContactPage";
import ServicePage from "./pages/ServicePage/ServicePage";
import DeliveryPage from "./pages/DeliveryPage/DeliveryPage";
import GuaranteePage from "./pages/GuaranteePage/GuaranteePage";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="catalog" element={<CatalogPage />} />
        <Route path="catalog/:slug" element={<ProductPage />} />
        <Route path="service" element={<ServicePage />} />
        <Route path="delivery" element={<DeliveryPage />} />
        <Route path="guarantee" element={<GuaranteePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>
    </Routes>
  );
}

export default App;
