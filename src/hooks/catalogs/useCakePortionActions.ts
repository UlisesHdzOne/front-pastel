import { useCallback } from "react";
import { cakePortionService } from "../../services/catalogs/cake-portion.service";
import type { CakePortionCreateRequest, CakePortionUpdateRequest, CakePortion } from "../../services/catalogs/cake-portion.types";

export const useCakePortionActions = (refresh?: () => void) => {
  const create = useCallback(
    async (data: CakePortionCreateRequest): Promise<CakePortion> => {
      const newCakePortion = await cakePortionService.create(data);
      refresh?.();
      return newCakePortion;
    },
    [refresh],
  );

  const update = useCallback(
    async (id: string, data: CakePortionUpdateRequest): Promise<CakePortion> => {
      const updated = await cakePortionService.update(id, data);
      refresh?.();
      return updated;
    },
    [refresh],
  );

  const remove = useCallback(
    async (id: string): Promise<void> => {
      await cakePortionService.delete(id);
      refresh?.();
    },
    [refresh],
  );

  return {
    create,
    update,
    remove,
  };
};
