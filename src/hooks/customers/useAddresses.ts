import { useCallback } from "react";
import { addressService } from "../../services/address/address.service";
import type { CreateAddressData, UpdateAddressData } from "../../services/address/address.types";

export const useAddressActions = (refresh?: () => void) => {
  const create = useCallback(
    async (customerId: string, data: CreateAddressData) => {
      const newAddress = await addressService.create(customerId, data);
      refresh?.();
      return newAddress;
    },
    [refresh],
  );

  const update = useCallback(
    async (id: string, data: UpdateAddressData) => {
      const updated = await addressService.update(id, data);
      refresh?.();
      return updated;
    },
    [refresh],
  );

  const remove = useCallback(
    async (id: string) => {
      await addressService.delete(id);
      refresh?.();
    },
    [refresh],
  );

  const setDefault = useCallback(
    async (customerId: string, addressId: string) => {
      const updated = await addressService.setDefault(customerId, addressId);
      refresh?.();
      return updated;
    },
    [refresh],
  );

  return {
    create,
    update,
    remove,
    setDefault,
  };
};
