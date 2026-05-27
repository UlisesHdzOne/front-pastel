import { z } from "zod";

// ─── 1. API DTO (lo que backend envía) ───────────────────────────────
// Mismo DTO para GET y CREATE - backend responde igual

export const CustomerApiDtoSchema = z.object({
  id: z.string(),
  firstName: z.string(),    // Backend ahora envía firstName
  lastName: z.string(),     // Backend ahora envía lastName
  phone: z.string(),
  email: z.string().nullable(),
  avatar: z.string().nullable().optional(),  // Avatar URL desde backend (puede ser undefined)
  createdAt: z.string(),    // ISO string desde backend
  updatedAt: z.string(),    // ISO string desde backend
  deletedAt: z.string().nullable(), // ISO string o null desde backend
});

export type CustomerApiDto = z.infer<typeof CustomerApiDtoSchema>;

// ─── 2. UI Model (lo que React usa) ───────────────────────────────────

const CustomerSchema = z.object({
  id: z.string(),
  fullName: z.string(),
  phone: z.string(),
  email: z.string().nullable(),
  avatar: z.string().nullable().optional(),  // Avatar URL para UI (puede ser undefined)
  createdAt: z.date(),      // Date object para UI
  updatedAt: z.date(),      // Date object para UI
  deletedAt: z.date().nullable(), // Date object o null para UI
});

export type Customer = z.infer<typeof CustomerSchema>;

// ─── 3. Form Schemas (para validación de forms) ───────────────────────
export const CustomerCreateSchema = z.object({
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

// Type para compatibilidad con componentes existentes
export type CustomerCreateRequest = z.infer<typeof CustomerCreateSchema>;
export type CustomerUpdateRequest = Partial<CustomerCreateRequest>;

// ─── 4. Mapper (función pura simple) ───────────────────────────────────

export const toCustomer = (dto: CustomerApiDto): Customer => ({
  id: dto.id,
  fullName: `${dto.firstName} ${dto.lastName}`.trim(),  // Generar fullName aquí
  phone: dto.phone,
  email: dto.email,
  avatar: dto.avatar ?? null,  // Convertir undefined a null para UI
  createdAt: new Date(dto.createdAt),
  updatedAt: new Date(dto.updatedAt),
  deletedAt: dto.deletedAt ? new Date(dto.deletedAt) : null,
});

// ─── 5. API Query Params ─────────────────────────────────────────────

const FetchCustomersParamsSchema = z.object({
  page: z.number().optional(),
  limit: z.number().optional(),
  search: z.string().optional(),
  status: z.enum(["active", "deleted"]).optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(["asc", "desc"]).optional(),
  createdFrom: z.string().optional(),
  createdTo: z.string().optional(),
});

export type FetchCustomersParams = z.infer<typeof FetchCustomersParamsSchema>;
