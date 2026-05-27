import { useReducer, useCallback, useMemo, useRef, useEffect } from "react";
import type { FieldValidationState } from "../components/fieldStyles.helper";
import { z } from "zod";
import { InputSanitizer, type InputType } from "../helpers/inputSanitizer.helper";

// ─── Generic Types ──────────────────────────────────────────────────────

type FieldState = {
  value: string;
  errors: string[];
  touched: boolean;
  wasSanitized: boolean;
};

type FormState<T extends Record<string, any>> = {
  fields: Record<keyof T, FieldState>;
  submitCount: number;
};

type FormAction<T extends Record<string, any>> =
  | { type: "CHANGE"; field: keyof T; value: string; wasSanitized: boolean }
  | { type: "BLUR"; field: keyof T }
  | { type: "TOUCH_FIELD"; field: keyof T }
  | { type: "SET_ERRORS"; field: keyof T; errors: string[] }
  | { type: "CLEAR_ERRORS"; field?: keyof T }
  | { type: "RESET"; data?: T }
  | { type: "SUBMIT" };

// ─── Pure Functions (genéricas) ────────────────────────────────────────────

function validateField<T extends Record<string, any>>(
  field: keyof T,
  value: string,
  schema: z.ZodType<T>
): string[] {
  // Runtime safety: en algunos formularios inicializamos con números (0),
  // así que normalizamos a string para poder usar `.trim()`.
  const strValue = typeof value === "string" ? value : String(value);

  const isOptionalish = (t: unknown): boolean => {
    const typeAny = t as any;
    const typeName = typeAny?._def?.typeName as string | undefined;

    if (typeName === "ZodOptional" || typeName === "ZodNullable" || typeName === "ZodDefault") {
      return true;
    }

    // Unwrapping de wrappers comunes
    if (typeName === "ZodEffects") {
      return isOptionalish(typeAny?._def?.schema);
    }
    if (typeName === "ZodPipeline") {
      return isOptionalish(typeAny?._def?.in);
    }
    if (typeAny?._def?.innerType) {
      return isOptionalish(typeAny?._def?.innerType);
    }

    return false;
  };
  
  try {
    // Para validación de campo individual, usar partial schema
    // para no requerir todos los campos
    if (schema && 'shape' in schema) {
      const zodObject = schema as any;
      const fieldSchema = zodObject.shape[field];

      // Si el campo es opcional/nullable y está vacío, no validar
      if (!strValue.trim() && fieldSchema && isOptionalish(fieldSchema)) {
        return [];
      }

      if (fieldSchema) {
        fieldSchema.parse(strValue);
        return [];
      }
    }
    
    // Fallback: validar el objeto completo con valores por defecto
    const tempData = {} as T;
    tempData[field] = strValue as T[keyof T];
    schema.parse(tempData);
    return [];
  } catch (error) {
    if (error instanceof z.ZodError) {
      // Para validación individual, el path suele ser [fieldName] o []
      const fieldErrors = error.issues
        .filter(issue => {
          // Si el path está vacío, es porque validamos un campo individual
          if (issue.path.length === 0) return true;
          // Si el path contiene el nombre del campo, incluirlo
          return issue.path.includes(field as string);
        })
        .map(e => e.message);
      
      return fieldErrors;
    }
    return ["Error de validación"];
  }
}

function sanitizeField(
  value: string,
  inputType: InputType
): { value: string; wasSanitized: boolean } {
  const result = InputSanitizer.sanitize(value, inputType);
  return {
    value: result.value,
    wasSanitized: result.wasSanitized,
  };
}

function computeValidationState(
  errors: string[],
  isTouched = false,
): {
  isValid: boolean;
  hasError: boolean;
  errorMessage: string | null;
  status: "idle" | "valid" | "error";
} {
  const hasErrors = errors.length > 0;
  const isValid = !hasErrors;
  const hasError = isTouched && hasErrors;
  const status: "idle" | "valid" | "error" = hasError
    ? "error"
    : isTouched
      ? "valid"
      : "idle";

  return {
    isValid,
    hasError,
    errorMessage: hasErrors ? errors[0] : null,
    status,
  };
}

function isSameData<T extends Record<string, any>>(
  current: Record<keyof T, FieldState>,
  newData: T,
): boolean {
  return (Object.keys(current) as (keyof T)[]).every(
    (key) => current[key].value === (newData[key] || "")
  );
}

function createInitialFields<T extends Record<string, any>>(
  data: T,
): Record<keyof T, FieldState> {
  const createField = (value: string): FieldState => ({
    value,
    errors: [],
    touched: false,
    wasSanitized: false,
  });

  return (Object.keys(data) as (keyof T)[]).reduce((acc, key) => {
    acc[key] = createField(data[key] || "");
    return acc;
  }, {} as Record<keyof T, FieldState>);
}

// ─── Generic Reducer ─────────────────────────────────────────────────────

function formReducer<T extends Record<string, any>>(
  state: FormState<T>,
  action: FormAction<T>,
  schema: z.ZodType<T>
): FormState<T> {
  switch (action.type) {
    case "CHANGE": {
      const { field, value, wasSanitized } = action;
      const errors = validateField(field, value, schema);
      const fieldState = state.fields?.[field] || { value: "", errors: [], touched: false, wasSanitized: false };

      return {
        ...state,
        fields: {
          ...state.fields,
          [field]: {
            ...fieldState,
            value,
            errors,
            wasSanitized,
          },
        },
      };
    }

    case "TOUCH_FIELD": {
      const { field } = action;
      const fieldState = state.fields?.[field] || { value: "", errors: [], touched: false, wasSanitized: false };

      return {
        ...state,
        fields: {
          ...state.fields,
          [field]: {
            ...fieldState,
            touched: true,
          },
        },
      };
    }

    case "BLUR": {
      const { field } = action;
      const fieldState = state.fields?.[field] || { value: "", errors: [], touched: false, wasSanitized: false };
      const errors = validateField(field, fieldState.value, schema);

      return {
        ...state,
        fields: {
          ...state.fields,
          [field]: {
            ...fieldState,
            touched: true,
            errors,
          },
        },
      };
    }

    case "SET_ERRORS": {
      const { field, errors } = action;
      const fieldState = state.fields?.[field] || { value: "", errors: [], touched: false, wasSanitized: false };

      return {
        ...state,
        fields: {
          ...state.fields,
          [field]: {
            ...fieldState,
            touched: true,
            errors,
          },
        },
      };
    }

    case "CLEAR_ERRORS": {
      const { field } = action;

      if (field) {
        const fieldState = state.fields?.[field] || { value: "", errors: [], touched: false, wasSanitized: false };

        return {
          ...state,
          fields: {
            ...state.fields,
            [field]: {
              ...fieldState,
              errors: [],
            },
          },
        };
      }

      const newFields = { ...state.fields };
      (Object.keys(newFields) as (keyof T)[]).forEach((f) => {
        newFields[f] = {
          ...newFields[f],
          errors: [],
        };
      });

      return {
        ...state,
        fields: newFields,
      };
    }

    case "RESET": {
      const data = action.data;
      return {
        fields: createInitialFields(data || ({} as T)),
        submitCount: 0,
      };
    }

    case "SUBMIT": {
      const validatedFields = Object.entries(state.fields).reduce(
        (acc, [key, fieldState]) => {
          const field = key as keyof T;
          const errors = validateField(field, fieldState.value, schema);

          return {
            ...acc,
            [key]: {
              ...fieldState,
              touched: true,
              errors,
            },
          };
        },
        {} as Record<keyof T, FieldState>
      );

      return {
        ...state,
        submitCount: state.submitCount + 1,
        fields: validatedFields,
      };
    }

    default:
      return state;
  }
}

// ─── Generic Hook ───────────────────────────────────────────────────────

export function useForm<T extends Record<string, any>>(
  initialData: T,
  schema: z.ZodType<T>,
  fieldTypes: Record<keyof T, InputType>
) {
  // Guardar valores iniciales para comparación de isDirty
  const initialValuesRef = useRef(initialData);

  // Estado inicial
  const initialState: FormState<T> = {
    fields: createInitialFields(initialData),
    submitCount: 0,
  };

  const [state, dispatch] = useReducer(
    (state: FormState<T>, action: FormAction<T>) => formReducer(state, action, schema),
    initialState
  );

  // Ref para acceder al estado actual en callbacks sin dependencias
  const stateRef = useRef(state);

  // Sincronizar stateRef SIEMPRE
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // ─── Actions ────────────────────────────────────────────────────────

  const handleFieldChange = useCallback(
    (field: keyof T, value: string) => {
      const inputType = fieldTypes[field];
      const { value: sanitizedValue, wasSanitized } = sanitizeField(value, inputType);
      dispatch({ type: "CHANGE", field, value: sanitizedValue, wasSanitized });
    },
    [fieldTypes]
  );

  const handleFieldBlur = useCallback((field: keyof T) => {
    dispatch({ type: "TOUCH_FIELD", field });
    dispatch({ type: "BLUR", field });
  }, []);

  const setFieldErrors = useCallback(
    (field: keyof T, errors: string[]) => {
      dispatch({ type: "SET_ERRORS", field, errors });
    },
    []
  );

  const clearFieldErrors = useCallback((field?: keyof T) => {
    dispatch({ type: "CLEAR_ERRORS", field });
  }, []);

  const resetForm = useCallback(
    (data?: T) => {
      const newData = data ?? initialValuesRef.current;

      // Comparar con estado actual para evitar renders innecesarios
      if (isSameData(stateRef.current.fields, newData)) {
        return;
      }

      // Actualizar initialValuesRef para que isDirty compare contra los nuevos valores
      initialValuesRef.current = newData;
      dispatch({ type: "RESET", data: newData });
    },
    [dispatch]
  );

  const validateForm = useCallback(() => {
    // Calcular validez SIN esperar al reducer/useEffect,
    // para evitar que se mande el submit al backend con errores.
    const currentFields = stateRef.current.fields;
    const isValidNow = (Object.entries(currentFields) as [keyof T, any][]).every(
      ([key, fieldState]) => validateField(key, fieldState.value, schema).length === 0,
    );

    dispatch({ type: "SUBMIT" });
    return isValidNow;
  }, [schema]);

  // ─── Computed Values (memoizados) ──────────────────────────────────

  const formData = useMemo<T>(() => {
    const result = {} as T;
    const fields = state.fields;
    (Object.keys(fields) as (keyof T)[]).forEach((key) => {
      const value = fields[key]?.value || "";
      // Para campos opcionales, convertir string vacío a undefined
      result[key] = (value === "" ? undefined : value) as T[keyof T];
    });
    return result;
  }, [state.fields]);

  // isDirty computado correctamente comparando contra valores iniciales
  const isDirty = useMemo(() => {
    const initial = initialValuesRef.current;
    return (Object.keys(state.fields) as (keyof T)[]).some(
      (key) => state.fields[key].value !== (initial[key] || "")
    );
  }, [state.fields]);

  // isValid computado - verifica que todos los campos sean válidos (sin errores)
  const isValid = useMemo(
    () => Object.values(state.fields).every((f) => f.errors.length === 0),
    [state.fields]
  );

  const isSubmitDisabled = !isValid || !isDirty;

  // ─── Field Helpers ──────────────────────────────────────────────────

  // Retorna el estado completo del campo - O(1), calculando estado derivado
  const getFieldState = useCallback(
    (field: keyof T): FieldValidationState => {
      const base = state.fields?.[field] || { value: "", errors: [], touched: false, wasSanitized: false };
      const initialValue = initialValuesRef.current[field] || "";
      const computed = computeValidationState(base.errors, base.touched);

      return {
        value: base.value,
        isDirty: base.value !== initialValue,
        touched: base.touched,
        wasSanitized: base.wasSanitized,
        ...computed,
      };
    },
    [state.fields]
  );

  // ─── getSanitizedData (función pura, solo ejecutada en submit) ─────
  const getSanitizedData = useCallback((): T => {
    const { fields } = stateRef.current;
    
    // Construir objeto para validar
    const dataToValidate = {} as T;
    (Object.keys(fields) as (keyof T)[]).forEach((key) => {
      const value = fields[key].value;

      // Manejar valores booleanos específicamente
      if (key === "isDefault" || key === "isActive" || key === "deletedAt") {
        if (value === "true") {
          dataToValidate[key] = true as T[keyof T];
        } else if (value === "false") {
          dataToValidate[key] = false as T[keyof T];
        } else if (value === "") {
          // Para booleanos, string vacío debe ser false, no null
          dataToValidate[key] = false as T[keyof T];
        } else {
          // Para booleanos, otros valores se convierten a booleano
          dataToValidate[key] = Boolean(value) as T[keyof T];
        }
      } else {
        // Para otros tipos (string, number, etc.), usar lógica original,
        // pero para campos numéricos evitamos mandar `null` (porque Zod coerces
        // `null` a `0` y rompe la validación de "required"/"min").
        const inputType = fieldTypes[key];
        if (value === "") {
          const isNumericInput = inputType === "number" || inputType === "integer" || inputType === "decimal";
          dataToValidate[key] = (isNumericInput ? undefined : null) as T[keyof T];
        } else {
          dataToValidate[key] = value as T[keyof T];
        }
      }
    });

    // Usar Zod parse para validación y sanitización real
    return schema.parse(dataToValidate);
  }, [schema, fieldTypes]);

  // ─── Return (API pública) ───────────────────────────────────────────

  return {
    // Estado
    formData,
    fields: state.fields,
    isDirty,
    isValid,
    isSubmitDisabled,
    submitCount: state.submitCount,

    // Acciones
    handleFieldChange,
    handleFieldBlur,
    setFieldErrors,
    clearFieldErrors,
    resetForm,
    validateForm,

    // Helpers
    getFieldState,
    getSanitizedData,
  };
}
