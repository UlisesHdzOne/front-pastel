import { z } from "zod";

const CakePortionBaseSchema = z.object({
  id: z.string(),
  name: z.string(),
  people: z.number(),
  price: z.number(),
});

// ─── 1. API DTO (lo que backend envía) ───────────────────────────────
export const CakePortionApiDtoSchema = CakePortionBaseSchema.extend({
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type CakePortionApiDto = z.infer<typeof CakePortionApiDtoSchema>;

// ─── 2. UI Model (lo que React usa) ───────────────────────────────────
const CakePortionSchema = CakePortionBaseSchema.extend({
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type CakePortion = z.infer<typeof CakePortionSchema>;

// ─── 3. Form Schemas (para validación de forms) ───────────────────────
export const CakePortionCreateSchema = z.object({
  name: z.string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres")
    .transform((val) => val.trim())
    .transform((val) => val.replace(/\s+/g, " ")),
  people: z.coerce.number()
    .int("El número de personas debe ser un entero")
    .min(1, { message: "El número de personas debe ser al menos 1" }),
  price: z.preprocess(
    (val) => (typeof val === "string" && val.trim() === "" ? undefined : val),
    z.coerce.number()
      .min(0, { message: "El precio no puede ser negativo" }),
  ),
});

export type CakePortionCreateRequest = z.infer<typeof CakePortionCreateSchema>;
export type CakePortionUpdateRequest = Partial<CakePortionCreateRequest>;

// ─── 4. Mapper (función pura simple) ───────────────────────────────────

export const toCakePortion = (dto: CakePortionApiDto): CakePortion => ({
  id: dto.id,
  name: dto.name,
  people: dto.people,
  price: dto.price,
  createdAt: new Date(dto.createdAt),
  updatedAt: new Date(dto.updatedAt),
});

// ─── 5. API Query Params ─────────────────────────────────────────────

const FetchCakePortionsParamsSchema = z.object({
  page: z.number().optional(),
  limit: z.number().optional(),
  search: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(["asc", "desc"]).optional(),
});

export type FetchCakePortionsParams = z.infer<typeof FetchCakePortionsParamsSchema>;
