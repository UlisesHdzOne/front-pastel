import { useCakePortionActions } from "./useCakePortionActions";
import { useCakePortionList, type UseCakePortionListFilters } from "./useCakePortionList";

export { type UseCakePortionListFilters };

export const useCakePortions = (
  search?: string,
  setSearch?: (value: string) => void,
  filters?: UseCakePortionListFilters,
  setFilters?: (filters: UseCakePortionListFilters) => void,
) => {
  const list = useCakePortionList(search, setSearch, filters, setFilters);
  const actions = useCakePortionActions(() => list.fetchCakePortions({ page: list.page }));

  return {
    ...list,
    ...actions,
  };
};
