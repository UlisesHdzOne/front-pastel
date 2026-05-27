import { useState, useMemo, useEffect } from "react";
import { Modal } from "./Modal";
import { ValidatedInput } from "./ValidatedInput";
import { useForm } from "../hooks/useForm";
import { createAddressSchema } from "../services/address/address.types";
import type { AddressApi, CreateAddressData, UpdateAddressData } from "../services/address/address.types";
import { type ApiError, mapBackendErrors } from "../types/api-error";
import type { InputType } from "../helpers/inputSanitizer.helper";

type AddressModalProps = {
  isOpen: boolean;
  address?: AddressApi | null;
  customerId: string;
  onClose: () => void;
  onSuccess: () => void;
  create: (customerId: string, data: CreateAddressData) => Promise<AddressApi>;
  update: (id: string, data: UpdateAddressData) => Promise<AddressApi>;
};

// Configuración de tipos para los campos de dirección
const ADDRESS_FIELD_TYPES: Record<string, InputType> = {
  street: "shortText",
  city: "shortText", 
  state: "shortText",
  postalCode: "postalCode",
  isDefault: "shortText",
};

export function AddressModal({ isOpen, address, customerId, onClose, onSuccess, create, update }: AddressModalProps) {
  // Datos iniciales con fallback correcto
  const initialFormData = useMemo(() => ({
    street: address?.street || "",
    city: address?.city || "",
    state: address?.state || "",
    postalCode: address?.postalCode || "",
    isDefault: address?.isDefault ? "true" : "false",
  }), [address]);

  const {
    fields,
    handleFieldChange,
    resetForm,
    getFieldState,
    getSanitizedData,
  } = useForm(initialFormData, createAddressSchema, ADDRESS_FIELD_TYPES);

  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Resetear formulario cuando cambia la dirección a editar
  useEffect(() => {
    if (address && isOpen) {
      resetForm(initialFormData);
    }
  }, [address, isOpen, resetForm, initialFormData]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      setSubmitError(null);
      
      const sanitizedData = getSanitizedData();
      
      if (address) {
        await update(address.id, sanitizedData);
      } else {
        await create(customerId, sanitizedData);
      }
      onSuccess();
    } catch (error: unknown) {
      const apiError = error as ApiError;
      if (apiError?.errors) {
        Object.entries(apiError.errors).forEach(([field, errors]) => {
          if (field in fields) {
            mapBackendErrors(errors);
          }
        });
      } else {
        setSubmitError(apiError.message || "Error al guardar la dirección");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    resetForm();
    setSubmitError(null);
    setLoading(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <form className="p-6 space-y-4" onSubmit={handleFormSubmit}>
        {submitError && <p className="text-red-500">{submitError}</p>}

        <ValidatedInput
          id="street"
          value={fields.street?.value ?? ''}
          fieldState={getFieldState("street")}
          label="Calle"
          onChange={(v) => handleFieldChange("street", v)}
        />

        <ValidatedInput
          id="city"
          value={fields.city?.value ?? ''}
          fieldState={getFieldState("city")}
          label="Ciudad"
          onChange={(v) => handleFieldChange("city", v)}
        />

        <ValidatedInput
          id="state"
          value={fields.state?.value ?? ''}
          fieldState={getFieldState("state")}
          label="Estado"
          onChange={(v) => handleFieldChange("state", v)}
        />

        <ValidatedInput
          id="postalCode"
          value={fields.postalCode?.value ?? ''}
          fieldState={getFieldState("postalCode")}
          label="Código Postal"
          onChange={(v) => handleFieldChange("postalCode", v)}
        />

        <div className="flex items-center">
          <input
            type="checkbox"
            id="isDefault"
            checked={fields.isDefault?.value === "true"}
            onChange={(e) => handleFieldChange("isDefault", e.target.checked ? "true" : "false")}
            className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
          />
          <label htmlFor="isDefault" className="ml-2 text-sm text-gray-700">
            Establecer como dirección predeterminada
          </label>
        </div>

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
            className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            {loading ? "Guardando..." : (address ? "Actualizar" : "Guardar")}
          </button>
        </div>
      </form>
    </Modal>
  );
}
