import { apiClient } from "../../api/apiClient";
import { CustomerApiDtoSchema, toCustomer } from "./customer.types";
import type { Customer, CustomerApiDto } from "./customer.types";
import type { PaginationMeta } from "../../types/pagination";
import type { FetchCustomersParams } from "./customer.types";
import type {
  CustomerCreateRequest,
  CustomerUpdateRequest,
} from "./customer.types";

/**
 * Responsabilidad: extraer datos de ApiResponse<T>
 * Pueden acceder a success, message, meta si lo necesitan
 */
export const customerService = {
  getAll: async (): Promise<Customer[]> => {
    const res = await apiClient.get<CustomerApiDto[]>("/api/customer");
    // Validar respuesta API DTO y transformar a UI Model
    const apiDtos = CustomerApiDtoSchema.array().parse(res.data);
    return apiDtos.map(toCustomer);
  },

  getAllWithMeta: async (
    params?: FetchCustomersParams,
  ): Promise<{ data: Customer[]; meta?: PaginationMeta }> => {
    const res = await apiClient.get<CustomerApiDto[]>("/api/customer", { params });
    // Validar respuesta API DTO y transformar a UI Model
    const apiDtos = CustomerApiDtoSchema.array().parse(res.data);
    return {
      data: apiDtos.map(toCustomer),
      meta: res.meta,
    };
  },

  create: async (data: CustomerCreateRequest): Promise<Customer> => {
    const res = await apiClient.post<CustomerApiDto>("/api/customer", data);
    // Validar respuesta API DTO y transformar a UI Model
    const apiDto = CustomerApiDtoSchema.parse(res.data);
    return toCustomer(apiDto);
  },

  update: async (
    id: string,
    data: CustomerUpdateRequest,
  ): Promise<Customer> => {
    const res = await apiClient.patch<CustomerApiDto>(`/api/customer/${id}`, data);
    // Validar respuesta API DTO y transformar a UI Model
    const apiDto = CustomerApiDtoSchema.parse(res.data);
    return toCustomer(apiDto);
  },

  getById: async (id: string): Promise<Customer> => {
    const res = await apiClient.get<CustomerApiDto>(`/api/customer/${id}`);
    // Validar respuesta API DTO y transformar a UI Model
    const apiDto = CustomerApiDtoSchema.parse(res.data);
    return toCustomer(apiDto);
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/api/customer/${id}`);
  },
};
