import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CustomerListContainer from "../../components/CustomerListContainer";
import { PageHeader } from "../../components/PageHeader";

const CustomerPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <PageHeader
          title="Clientes"
          description="Gestiona el listado de clientes de Prime Pastelería Hilda"
          breadcrumbs={[
            { id: "home", label: "Inicio", href: "/" },
            { id: "customers", label: "Clientes" }
          ]}
          onNavigate={(href) => navigate(href)}
        />

        <div className="bg-secondary/15 border border-border/60 rounded-xl p-6 shadow-md">
          <CustomerListContainer
            search={search}
            setSearch={setSearch}
          />
        </div>
      </div>
    </div>
  );
};

export default CustomerPage;
