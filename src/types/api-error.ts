export interface ApiError {
  status?: number;
  statusCode: number;
  errorCode: string;
  success: false;
  message: string;
  data: unknown;
  errors: Record<string, { message: string; code?: string }> | null;
  timestamp?: string;
  path?: string;
}

// ─── Type Guard ──────────────────────────────────────────────────────

function isApiError(error: unknown): error is ApiError {
  return (
    typeof error === "object" &&
    error !== null &&
    "message" in error
  );
}

// ─── Error Mapping ───────────────────────────────────────────────────

function extractFieldErrors(errors: ApiError["errors"]): string[] {
  if (!errors) return [];

  return Object.values(errors)
    .map((err) => err?.message)
    .filter((msg): msg is string => typeof msg === "string" && msg.length > 0);
}

export function mapBackendErrors(error: unknown): string[] {
  if (!error) return ["Error desconocido"];

  if (typeof error === "string") return [error];

  if (error instanceof Error) return [error.message || "Error del servidor"];

  if (isApiError(error)) {
    const fieldErrors = extractFieldErrors(error.errors);
    if (fieldErrors.length > 0) return fieldErrors;

    if (error.message) return [error.message];
  }

  return ["Error inesperado"];
}