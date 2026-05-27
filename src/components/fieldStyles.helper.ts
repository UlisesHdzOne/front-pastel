export type FieldStatus = "idle" | "valid" | "error";

export type FieldValidationState = {
  value: string;
  isDirty: boolean;
  isValid: boolean;
  hasError: boolean;
  touched: boolean;
  status: FieldStatus;
  errorMessage: string | null;
  wasSanitized: boolean;
};

export interface FieldStyles {
  container: string;
  label: string;
  input: string;
  error: string;
  iconType: "spinner" | "check" | "alert" | null;
  helperText?: string;
}
