import { useState } from "react";
import toast from "react-hot-toast";
import { User, Phone, Mail } from "lucide-react";
import { Modal } from "./Modal";
import { ValidatedInput } from "./ValidatedInput";
import { useForm } from "../hooks/useForm";
import {
  CustomerCreateSchema,
  type CustomerCreateRequest,
  type Customer,
} from "../services/customers/customer.types";
import { type ApiError, mapBackendErrors } from "../types/api-error";
import type { InputType } from "../helpers/inputSanitizer.helper";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (data: CustomerCreateRequest) => Promise<Customer>;
  onSuccess: (customer: Customer) => void;
}

// Configuración de tipos para los campos de cliente
const CUSTOMER_FIELD_TYPES: Record<string, InputType> = {
  firstName: "firstName",
  lastName: "lastName",
  phone: "phone",
  email: "email",
  avatar: "url",
};

const initialFormData = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  avatar: "",
};

const CreateCustomerModal = ({
  isOpen,
  onClose,
  onCreate,
  onSuccess,
}: Props) => {
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    fields,
    getFieldState,
    handleFieldChange,
    handleFieldBlur,
    validateForm,
    resetForm,
    setFieldErrors,
    getSanitizedData,
  } = useForm(initialFormData, CustomerCreateSchema, CUSTOMER_FIELD_TYPES);

  const handleClose = () => {
    // Resetear el formulario ANTES de cerrar el modal
    resetForm();
    setSubmitError(null);
    setLoading(false);
    
    // Cerrar el modal inmediatamente después del reset
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setSubmitError(null);
      
      const sanitizedData = getSanitizedData();
      const newCustomer = await onCreate(sanitizedData);
      
      toast.success("Cliente creado exitosamente");
      onSuccess(newCustomer);
      handleClose();
    } catch (err) {
      const error = err as ApiError;

      if (error?.errors) {
        Object.entries(error.errors).forEach(([field, e]) => {
          if (field in fields) {
            setFieldErrors(field as keyof typeof initialFormData, mapBackendErrors(e));
          }
        });
      } else {
        setSubmitError(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <form className="p-6 space-y-4" onSubmit={handleSubmit}>
        {submitError && <p className="text-red-500">{submitError}</p>}

        <ValidatedInput
          id="firstName"
          value={fields.firstName.value}
          fieldState={getFieldState("firstName")}
          label="Nombre"
          placeholder="Juan"
          leftIcon={<User className="w-4 h-4" />}
          onChange={(v) => handleFieldChange("firstName", v)}
          onBlur={() => handleFieldBlur("firstName")}
        />

        <ValidatedInput
          id="lastName"
          value={fields.lastName.value}
          fieldState={getFieldState("lastName")}
          label="Apellido"
          placeholder="Pérez"
          leftIcon={<User className="w-4 h-4" />}
          onChange={(v) => handleFieldChange("lastName", v)}
          onBlur={() => handleFieldBlur("lastName")}
        />

        <ValidatedInput
          id="phone"
          value={fields.phone.value}
          fieldState={getFieldState("phone")}
          label="Teléfono"
          placeholder="(123) 456-7890"
          leftIcon={<Phone className="w-4 h-4" />}
          onChange={(v) => handleFieldChange("phone", v)}
          onBlur={() => handleFieldBlur("phone")}
        />

        <ValidatedInput
          id="email"
          value={fields.email.value}
          fieldState={getFieldState("email")}
          label="Correo Electrónico"
          placeholder="usuario@ejemplo.com"
          leftIcon={<Mail className="w-4 h-4" />}
          onChange={(v) => handleFieldChange("email", v)}
          onBlur={() => handleFieldBlur("email")}
        />

        <ValidatedInput
          id="avatar"
          value={fields.avatar.value}
          fieldState={getFieldState("avatar")}
          label="Avatar (URL)"
          placeholder="https://ejemplo.com/avatar.jpg"
          onChange={(v) => handleFieldChange("avatar", v)}
          onBlur={() => handleFieldBlur("avatar")}
        />

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {loading ? "Creando..." : "Crear Cliente"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateCustomerModal;
