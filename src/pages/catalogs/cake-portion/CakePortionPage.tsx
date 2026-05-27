import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "../../../components/PageHeader";
import CakePortionListContainer from "../../../components/CakePortionListContainer";

const CakePortionPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <PageHeader
          title="Porciones de Pastel"
          description="Gestiona las porciones de pastel disponibles en Prime Pastelería Hilda"
          breadcrumbs={[
            { id: "home", label: "Inicio", href: "/" },
            { id: "catalogs", label: "Catálogos" },
            { id: "cake-portion", label: "Porciones de Pastel" }
          ]}
          onNavigate={(href) => navigate(href)}
        />

        <div className="bg-secondary/15 border border-border/60 rounded-xl p-6 shadow-md">
          <CakePortionListContainer
            search={search}
            setSearch={setSearch}
          />
        </div>
      </div>
    </div>
  );
};

export default CakePortionPage;
