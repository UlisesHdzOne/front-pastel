import { z } from "zod";

export const addressApiSchema = z.object({
  id: z.string(),
  street: z.string(),
  city: z.string(),
  state: z.string(),
  postalCode: z.string(),
  isDefault: z.boolean(),
  customerId: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

// ─── Form Schemas (para validación de forms) ───────────────────────

export const createAddressSchema = z.object({
  street: z.string()
    .min(1, "La calle es requerida")
    .min(5, "La calle debe tener al menos 5 caracteres")
    .max(100, "La calle no puede tener más de 100 caracteres")
    .transform((val) => val.trim())
    .transform((val) => val.replace(/\s+/g, " ")),
  
  city: z.string()
    .min(1, "La ciudad es requerida")
    .min(2, "La ciudad debe tener al menos 2 caracteres")
    .max(50, "La ciudad no puede tener más de 50 caracteres")
    .transform((val) => val.trim())
    .transform((val) => val.replace(/\s+/g, " "))
    .optional(),
  
  state: z.string()
    .min(1, "El estado es requerido")
    .min(2, "El estado debe tener al menos 2 caracteres")
    .max(50, "El estado no puede tener más de 50 caracteres")
    .transform((val) => val.trim())
    .transform((val) => val.replace(/\s+/g, " "))
    .optional(),
  
  postalCode: z.string()
    .min(1, "El código postal es requerido")
    .min(5, "El código postal debe tener al menos 5 caracteres")
    .max(10, "El código postal no puede tener más de 10 caracteres")
    .transform((val) => val.trim())
    .transform((val) => val.replace(/\s+/g, " "))
    .optional(),
  
  isDefault: z.union([z.string(), z.boolean()])
    .transform((val) => {
      if (typeof val === "boolean") return val;
      return val === "true";
    })
    .default(false),
});

const updateAddressSchema = createAddressSchema.partial();

export type AddressApi = z.infer<typeof addressApiSchema>;
export type CreateAddressData = z.infer<typeof createAddressSchema>;
export type UpdateAddressData = z.infer<typeof updateAddressSchema>;
