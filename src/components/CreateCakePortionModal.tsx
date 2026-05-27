import { useState } from "react";
import toast from "react-hot-toast";
import { CakeSlice, Users, DollarSign } from "lucide-react";
import { Modal } from "./Modal";
import { ValidatedInput } from "./ValidatedInput";
import { useForm } from "../hooks/useForm";
import {
  CakePortionCreateSchema,
  type CakePortionCreateRequest,
  type CakePortion,
} from "../services/catalogs/cake-portion.types";
import { type ApiError, mapBackendErrors } from "../types/api-error";
import type { InputType } from "../helpers/inputSanitizer.helper";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (data: CakePortionCreateRequest) => Promise<CakePortion>;
  onSuccess: (cakePortion: CakePortion) => void;
}

const CAKE_PORTION_FIELD_TYPES: Record<string, InputType> = {
  name: "shortText",
  people: "integer",
  price: "decimal",
};

const initialFormData = {
  name: "",
  people: 0,
  price: 0,
};

const CreateCakePortionModal = ({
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
  } = useForm(initialFormData, CakePortionCreateSchema, CAKE_PORTION_FIELD_TYPES);

  const handleClose = () => {
    resetForm();
    setSubmitError(null);
    setLoading(false);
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
      const newCakePortion = await onCreate(sanitizedData);
      
      toast.success("Porción de pastel creada exitosamente");
      onSuccess(newCakePortion);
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
          id="name"
          value={fields.name.value}
          fieldState={getFieldState("name")}
          label="Nombre"
          placeholder="10 personas"
          leftIcon={<CakeSlice className="w-4 h-4" />}
          onChange={(v) => handleFieldChange("name", v)}
          onBlur={() => handleFieldBlur("name")}
        />

        <ValidatedInput
          id="people"
          value={fields.people.value}
          fieldState={getFieldState("people")}
          label="Número de Personas"
          placeholder="10"
          leftIcon={<Users className="w-4 h-4" />}
          onChange={(v) => handleFieldChange("people", v)}
          onBlur={() => handleFieldBlur("people")}
          type="text"
        />

        <ValidatedInput
          id="price"
          value={fields.price.value}
          fieldState={getFieldState("price")}
          label="Precio"
          placeholder="150.00"
          leftIcon={<DollarSign className="w-4 h-4" />}
          onChange={(v) => handleFieldChange("price", v)}
          onBlur={() => handleFieldBlur("price")}
          type="text"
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
            className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50"
          >
            {loading ? "Creando..." : "Crear Porción"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateCakePortionModal;
