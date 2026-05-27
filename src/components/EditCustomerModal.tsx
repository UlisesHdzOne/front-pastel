import { useState, useEffect, useMemo } from "react";
import toast from "react-hot-toast";
import { User, Phone, Mail } from "lucide-react";
import { Modal } from "./Modal";
import { ValidatedInput } from "./ValidatedInput";
import { useForm } from "../hooks/useForm";
import {
  type CustomerCreateRequest,
  type Customer,
} from "../services/customers/customer.types";
import { type ApiError, mapBackendErrors } from "../types/api-error";
import type { InputType } from "../helpers/inputSanitizer.helper";
import { z } from "zod";

// Schema local para validación
const CustomerCreateSchema = z.object({
  firstName: z.string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(50, "El nombre no puede exceder 50 caracteres")
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, "El nombre solo puede contener letras y espacios")
    .transform((val) => val.trim())
    .transform((val) => val.replace(/\s+/g, " ")),
  lastName: z.string()
    .min(2, "El apellido debe tener al menos 2 caracteres")
    .max(50, "El apellido no puede exceder 50 caracteres")
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, "El apellido solo puede contener letras y espacios")
    .transform((val) => val.trim())
    .transform((val) => val.replace(/\s+/g, " ")),
  phone: z.string()
    .min(1, "El teléfono es requerido")
    .regex(/^(?:\+?\d{1,3}[-.\s]?)?\(?\d{2,3}\)?[-.\s]?\d{3,4}[-.\s]?\d{4}$/, "Formato de teléfono inválido. Ej: (12) 3432-3232, 123-432-3232, 1234323232")
    .transform((val) => val.trim())
    .transform((val) => val.replace(/\s+/g, " ")),
  email: z.string().email("El correo electrónico no es válido. Ej: usuario@dominio.com").optional().nullable().transform((val) => val ? val.trim().toLowerCase() : val),
  avatar: z.string().url("El avatar debe ser una URL válida. Ej: https://ejemplo.com/avatar.jpg").optional().nullable().transform((val) => val ? val.trim() : val),
});

interface Props {
  isOpen: boolean;
  onClose: () => void;
  customer: Customer | null;
  onUpdate: (
    id: string,
    data: CustomerCreateRequest,
  ) => Promise<Customer>;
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

const EditCustomerModal = ({
  isOpen,
  onClose,
  customer,
  onUpdate,
  onSuccess,
}: Props) => {
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Datos iniciales con fallback correcto
  const initialFormData = useMemo(() => {
    if (!customer) {
      return { firstName: "", lastName: "", phone: "", email: "", avatar: "" };
    }
    
    const nameParts = customer.fullName.split(" ");
    return {
      firstName: nameParts[0] || "",
      lastName: nameParts.slice(1).join(" ") || "",
      phone: customer.phone,
      email: customer.email || "",
      avatar: customer.avatar || "",
    };
  }, [customer?.id, customer?.fullName]); // Dependencias específicas para evitar cambios innecesarios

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

  // Resetear formulario cuando cambia el cliente
  useEffect(() => {
    if (customer) {
      resetForm(initialFormData);
      setSubmitError(null);
    }
  }, [customer?.id]); // Solo resetear cuando cambia el ID, no el objeto completo

  const handleClose = (e?: React.MouseEvent) => {
    // Prevenir propagación del evento
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    
    // Resetear el formulario ANTES de cerrar el modal
    resetForm(initialFormData);
    setSubmitError(null);
    setLoading(false);
    
    // Cerrar el modal inmediatamente después del reset
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer) return;

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setSubmitError(null);
      
      const sanitizedData = getSanitizedData();
      const updatedCustomer = await onUpdate(customer.id, sanitizedData);
      
      toast.success("Cliente actualizado exitosamente");
      onSuccess(updatedCustomer);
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
          value={fields.firstName?.value || ""}
          fieldState={getFieldState("firstName")}
          label="Nombre"
          placeholder="Juan"
          leftIcon={<User className="w-4 h-4" />}
          onChange={(v) => handleFieldChange("firstName", v)}
          onBlur={() => handleFieldBlur("firstName")}
        />

        <ValidatedInput
          id="lastName"
          value={fields.lastName?.value || ""}
          fieldState={getFieldState("lastName")}
          label="Apellido"
          placeholder="Pérez"
          leftIcon={<User className="w-4 h-4" />}
          onChange={(v) => handleFieldChange("lastName", v)}
          onBlur={() => handleFieldBlur("lastName")}
        />

        <ValidatedInput
          id="phone"
          value={fields.phone?.value || ""}
          fieldState={getFieldState("phone")}
          label="Teléfono"
          placeholder="(123) 456-7890"
          leftIcon={<Phone className="w-4 h-4" />}
          onChange={(v) => handleFieldChange("phone", v)}
          onBlur={() => handleFieldBlur("phone")}
        />

        <ValidatedInput
          id="email"
          value={fields.email?.value || ""}
          fieldState={getFieldState("email")}
          label="Correo Electrónico"
          placeholder="usuario@ejemplo.com"
          leftIcon={<Mail className="w-4 h-4" />}
          onChange={(v) => handleFieldChange("email", v)}
          onBlur={() => handleFieldBlur("email")}
        />

        <ValidatedInput
          id="avatar"
          value={fields.avatar?.value || ""}
          fieldState={getFieldState("avatar")}
          label="Avatar (URL)"
          placeholder="https://ejemplo.com/avatar.jpg"
          onChange={(v) => handleFieldChange("avatar", v)}
          onBlur={() => handleFieldBlur("avatar")}
        />

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={(e) => handleClose(e)}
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
            {loading ? "Actualizando..." : "Actualizar Cliente"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditCustomerModal;
