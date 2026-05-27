import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCustomer } from "../../hooks/customers/useCustomer";
import { PageHeader } from "../../components/PageHeader";
import { CustomerAddresses } from "../../components/CustomerAddresses";
import { SectionHeader } from "../../components/SectionHeader";
import EditCustomerModal from "../../components/EditCustomerModal";
import { customerService } from "../../services/customers/customer.service";
import { User, Phone, Calendar, Mail, Copy } from "lucide-react";

function CustomerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { customer, loading, error, setCustomer } = useCustomer(id || null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando cliente...</p>
        </div>
      </div>
    );
  }

  if (error || !customer) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-100 rounded-full p-3 w-12 h-12 flex items-center justify-center mx-auto mb-4">
            <User className="w-6 h-6 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Cliente no encontrado
          </h2>
          <p className="text-gray-600 mb-4">  
            {error || "El cliente que buscas no existe o ha sido eliminado."}
          </p>
          <button
            onClick={() => navigate("/customers")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Volver a la lista
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* PageHeader profesional */}
        <PageHeader
          title={customer?.fullName || "Cliente"}
          description="Información detallada del cliente"
          breadcrumbs={[
            { id: "home", label: "Inicio", href: "/" },
            { id: "customers", label: "Clientes", href: "/customers" },
            { id: "detail", label: customer?.fullName || "Cliente" }
          ]}
          onNavigate={(href) => navigate(href)}
        />

        {/* Content */}
        <div className="space-y-6">
          {/* Information Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Contact Information */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <SectionHeader
                title="Información de Contacto"
                icon={Phone}
                iconBgColor="bg-purple-600"
                bgColor="from-purple-50 to-purple-100"
                borderColor="border-purple-100"
                titleColor="text-purple-900"
              />
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Teléfono</p>
                      <p className="font-semibold text-gray-900">{customer.phone}</p>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    Llamar
                  </button>
                </div>

                {customer.email && (
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Mail className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="font-semibold text-gray-900">{customer.email}</p>
                      </div>
                    </div>
                    <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                      Enviar
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* System Information */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <SectionHeader
                title="Información del Sistema"
                icon={Calendar}
                iconBgColor="bg-gray-600"
                bgColor="from-gray-50 to-gray-100"
                borderColor="border-gray-200"
                titleColor="text-gray-900"
              />
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Fecha de creación</p>
                      <p className="font-semibold text-gray-900" suppressHydrationWarning>
                        {new Date(customer.createdAt).toLocaleDateString("es-ES", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <User className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">ID del cliente</p>
                      <p className="font-semibold text-gray-900 font-mono text-sm bg-gray-200 px-2 py-1 rounded">
                        {customer.id.slice(0, 8)}...
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => navigator.clipboard.writeText(customer.id)}
                    className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                  >
                    Copiar
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Addresses */}
          {customer && (
            <CustomerAddresses customerId={customer.id} />
          )}

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <SectionHeader
              title="Acciones Rápidas"
              icon={User}
              iconBgColor="bg-blue-600"
              bgColor="from-blue-50 to-indigo-50"
              borderColor="border-blue-100"
              titleColor="text-gray-900"
              actionButtons={[
                {
                  text: "Editar Cliente",
                  onClick: () => setIsEditModalOpen(true),
                  icon: User,
                  variant: 'primary'
                },
                {
                  text: "Ver Historial",
                  onClick: () => {}, // TODO: Implementar navegación a historial
                  icon: Phone,
                  variant: 'secondary'
                },
                {
                  text: "Agendar Cita",
                  onClick: () => {}, // TODO: Implementar agendamiento
                  icon: Calendar,
                  variant: 'secondary'
                }
              ]}
            />
          </div>
        </div>
      </div>
      
      {/* Modal de edición */}
      {customer && (
        <EditCustomerModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          customer={customer}
          onUpdate={(id, data) => customerService.update(id, data)}
          onSuccess={(updatedCustomer) => {
            setIsEditModalOpen(false);
            // Actualizar el cliente en el estado local
            setCustomer(updatedCustomer);
            console.log("Cliente actualizado:", updatedCustomer);
          }}
        />
      )}
    </div>
  );
}

export default CustomerDetailPage;
