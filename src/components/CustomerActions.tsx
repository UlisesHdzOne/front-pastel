import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ConfirmDialog } from "./ConfirmDialog";
import EditCustomerModal from "./EditCustomerModal";
import CustomerSuccessModal from "./CustomerSuccessModal";
import { customerService } from "../services/customers/customer.service";
import type { Customer } from "../services/customers/customer.types";

type Props = {
  customer: Customer;
  onDelete: (id: string) => void;
  onUpdate?: (updatedCustomer: Customer) => void;
  updateFunction?: (id: string, data: any) => Promise<Customer>;
};

const CustomerActions = ({ customer, onDelete, onUpdate, updateFunction }: Props) => {
  const navigate = useNavigate();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [updatedCustomer, setUpdatedCustomer] = useState<Customer | null>(null);

  const handleDelete = () => {
    onDelete(customer.id);
  };

  const handleView = () => {
    navigate(`/customers/${customer.id}`);
  };

  
  return (
    <>
      <div 
        className="flex gap-2" 
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        onMouseDown={(e) => e.stopPropagation()}
        role="group"
        tabIndex={0}
      >
        {/* Botón Ver */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleView();
          }}
          className="text-muted-foreground hover:text-foreground text-sm font-medium"
        >
          Ver
        </button>

        {/* Separador */}
        <span className="text-border">|</span>

        {/* Botón Editar */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsEditModalOpen(true);
          }}
          className="text-primary hover:text-primary/80 text-sm font-medium"
        >
          Editar
        </button>

        {/* Separador */}
        <span className="text-border">|</span>

        {/* Botón Eliminar */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsDeleteModalOpen(true);
          }}
          className="text-destructive hover:text-destructive/80 text-sm font-medium"
        >
          Eliminar
        </button>
      </div>

      {/* Modal de confirmación para eliminar */}
      <ConfirmDialog
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title="¿Eliminar cliente?"
        message={`¿Estás seguro de que quieres eliminar a ${customer.fullName}? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
        type="danger"
      />

      {/* Modal de edición */}
      <EditCustomerModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        customer={customer}
        onUpdate={(id, data) => updateFunction ? updateFunction(id, data) : customerService.update(id, data)}
        onSuccess={(updatedCustomer) => {
          setIsEditModalOpen(false);
          setUpdatedCustomer(updatedCustomer);
          // Llamar al callback para actualizar la lista reactivamente
          if (onUpdate) {
            onUpdate(updatedCustomer);
          }
        }}
      />

      {/* Modal de éxito para actualización */}
      <CustomerSuccessModal
        isOpen={!!updatedCustomer}
        customer={updatedCustomer}
        onClose={() => setUpdatedCustomer(null)}
        mode="update"
        onViewDetails={undefined} // Deshabilitar botón "Ver Detalles" para evitar redirección
      />
    </>
  );
};

export default CustomerActions;
