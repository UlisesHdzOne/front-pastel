import type { Customer } from "../services/customers/customer.types";
import { CustomerCard } from "./CustomerCard";
import { SectionHeader } from "./SectionHeader";
import { Users, Plus } from "lucide-react";

type Props = {
  customers: Customer[];
  loading?: boolean;
  onDelete?: (id: string) => void;
  onUpdate?: (updatedCustomer: Customer) => void;
  updateFunction?: (id: string, data: any) => Promise<Customer>;
  error?: string | null;
  showActions?: boolean;
  title?: string;
  showCreateButton?: boolean;
  onCreateButtonClick?: () => void;
};

const CustomerList = ({ 
  customers, 
  loading = false,
  onDelete, 
  onUpdate, 
  updateFunction, 
  error, 
  showActions = true,
  title = "Clientes",
  showCreateButton = false,
  onCreateButtonClick
}: Props) => {
  // Filtrar elementos null/undefined defensivamente
  const validCustomers = customers.filter(
    (c): c is Customer => c != null && typeof c === "object",
  );

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <SectionHeader
          title={title}
          icon={Users}
          iconBgColor="bg-blue-600"
          bgColor="from-blue-50 to-indigo-50"
          borderColor="border-blue-100"
          titleColor="text-blue-900"
          actionButton={showCreateButton && onCreateButtonClick ? {
            text: "Agregar Cliente",
            onClick: onCreateButtonClick,
            icon: Plus,
            variant: 'primary'
          } : undefined}
        />
        <div className="p-6">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded mb-4"></div>
            <div className="space-y-3">
              <div key="customer-skeleton-1" className="h-24 bg-gray-200 rounded-lg"></div>
              <div key="customer-skeleton-2" className="h-24 bg-gray-200 rounded-lg"></div>
              <div key="customer-skeleton-3" className="h-24 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <SectionHeader
          title={title}
          icon={Users}
          iconBgColor="bg-red-600"
          bgColor="from-red-50 to-red-100"
          borderColor="border-red-100"
          titleColor="text-red-900"
        />
        <div className="p-6 text-center">
          <p className="text-red-600 text-lg font-medium">Error al cargar clientes</p>
          <p className="text-gray-500 text-sm mt-2">{error}</p>
          <p className="text-gray-400 text-sm mt-2">Intenta recargar la página</p>
        </div>
      </div>
    );
  }

  if (validCustomers.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <SectionHeader
          title={title}
          icon={Users}
          iconBgColor="bg-gray-600"
          bgColor="from-gray-50 to-gray-100"
          borderColor="border-gray-200"
          titleColor="text-gray-900"
          actionButton={showCreateButton && onCreateButtonClick ? {
            text: "Agregar Primer Cliente",
            onClick: onCreateButtonClick,
            icon: Plus,
            variant: 'primary'
          } : undefined}
        />
        <div className="p-6 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-gray-400" />
          </div>
          <h4 className="text-lg font-medium text-gray-900 mb-2">No hay clientes</h4>
          <p className="text-gray-500 mb-4">
            {showCreateButton ? "Comienza agregando tu primer cliente" : "No se encontraron clientes con los filtros actuales"}
          </p>
          {showCreateButton && onCreateButtonClick && (
            <button
              onClick={onCreateButtonClick}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Agregar Primer Cliente
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <SectionHeader
        title={`${title} (${validCustomers.length})`}
        icon={Users}
        iconBgColor="bg-blue-600"
        bgColor="from-blue-50 to-indigo-50"
        borderColor="border-blue-100"
        titleColor="text-blue-900"
        actionButton={showCreateButton && onCreateButtonClick ? {
          text: "Agregar Cliente",
          onClick: onCreateButtonClick,
          icon: Plus,
          variant: 'primary'
        } : undefined}
      />
      <div className="p-6">
        <div className="space-y-3">
          {validCustomers.map((customer) => (
            <CustomerCard
              key={customer.id}
              customer={customer}
              showActions={showActions}
              onDelete={onDelete}
              onUpdate={onUpdate}
              updateFunction={updateFunction}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerList;
