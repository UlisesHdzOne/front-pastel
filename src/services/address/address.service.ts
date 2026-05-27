import { apiClient } from "../../api/apiClient";
import { addressApiSchema } from "./address.types";
import type { AddressApi, CreateAddressData, UpdateAddressData } from "./address.types";

export const addressService = {
  getByCustomerId: async (customerId: string): Promise<AddressApi[]> => {
    const response = await apiClient.get<AddressApi[]>(`/api/addresses/customer/${customerId}`);
    return addressApiSchema.array().parse(response.data);
  },

  create: async (customerId: string, data: CreateAddressData): Promise<AddressApi> => {
    const response = await apiClient.post<AddressApi>(`/api/addresses/customer/${customerId}`, data);
    return addressApiSchema.parse(response.data);
  },

  update: async (id: string, data: UpdateAddressData): Promise<AddressApi> => {
    const response = await apiClient.patch<AddressApi>(`/api/addresses/${id}`, data);
    return addressApiSchema.parse(response.data);
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/api/addresses/${id}`);
  },

  setDefault: async (customerId: string, addressId: string): Promise<AddressApi> => {
    const response = await apiClient.patch<AddressApi>(`/api/addresses/customer/${customerId}/default/${addressId}`, {});
    return addressApiSchema.parse(response.data);
  },
};
