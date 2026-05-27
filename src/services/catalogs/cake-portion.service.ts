import { apiClient } from "../../api/apiClient";
import { CakePortionApiDtoSchema, toCakePortion } from "./cake-portion.types";
import type { CakePortion, CakePortionApiDto } from "./cake-portion.types";
import type { PaginationMeta } from "../../types/pagination";
import type { FetchCakePortionsParams } from "./cake-portion.types";
import type {
  CakePortionCreateRequest,
  CakePortionUpdateRequest,
} from "./cake-portion.types";

export const cakePortionService = {
  getAll: async (): Promise<CakePortion[]> => {
    const res = await apiClient.get<CakePortionApiDto[]>("/api/cake-portion");
    const apiDtos = CakePortionApiDtoSchema.array().parse(res.data);
    return apiDtos.map(toCakePortion);
  },

  getAllWithMeta: async (
    params?: FetchCakePortionsParams,
  ): Promise<{ data: CakePortion[]; meta?: PaginationMeta }> => {
    const res = await apiClient.get<CakePortionApiDto[]>("/api/cake-portion", { params });
    const apiDtos = CakePortionApiDtoSchema.array().parse(res.data);
    return {
      data: apiDtos.map(toCakePortion),
      meta: res.meta,
    };
  },

  create: async (data: CakePortionCreateRequest): Promise<CakePortion> => {
    const res = await apiClient.post<CakePortionApiDto>("/api/cake-portion", data);
    const apiDto = CakePortionApiDtoSchema.parse(res.data);
    return toCakePortion(apiDto);
  },

  update: async (
    id: string,
    data: CakePortionUpdateRequest,
  ): Promise<CakePortion> => {
    const res = await apiClient.patch<CakePortionApiDto>(`/api/cake-portion/${id}`, data);
    const apiDto = CakePortionApiDtoSchema.parse(res.data);
    return toCakePortion(apiDto);
  },

  getById: async (id: string): Promise<CakePortion> => {
    const res = await apiClient.get<CakePortionApiDto>(`/api/cake-portion/${id}`);
    const apiDto = CakePortionApiDtoSchema.parse(res.data);
    return toCakePortion(apiDto);
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/api/cake-portion/${id}`);
  },
};
