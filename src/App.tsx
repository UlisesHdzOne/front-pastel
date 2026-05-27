import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";
import CustomersPage from "./pages/customers/CustomersPage";
import CustomerDetailPage from "./pages/customers/CustomerDetailPage";
import CakePortionPage from "./pages/catalogs/cake-portion/CakePortionPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/customers/:id" element={<CustomerDetailPage />} />
        <Route path="/customers/:id/edit" element={<div className="p-8"><h1 className="text-2xl font-bold">Editar Cliente - Próximamente</h1></div>} />
        <Route path="/catalogs/cake-portion" element={<CakePortionPage />} />
      </Routes>
    </Router>
  );
}

export default App;
