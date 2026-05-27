import { useCallback, useEffect, useMemo, useState } from "react";
import { cakePortionService } from "../../services/catalogs/cake-portion.service";

import type { CakePortion } from "../../services/catalogs/cake-portion.types";
import type { PaginationMeta } from "../../types/pagination";
import type { ApiError } from "../../types/api-error";
import type { FetchCakePortionsParams } from "../../services/catalogs/cake-portion.types";
import { useDebounce } from "../customers/useDebounce";

const PAGE_LIMIT = 10;
const DEBOUNCE_MS = 300;

export type UseCakePortionListFilters = Omit<FetchCakePortionsParams, "page" | "limit">;

export const useCakePortionList = (
  search?: string,
  setSearch?: (value: string) => void,
  filters?: UseCakePortionListFilters,
  setFilters?: (filters: UseCakePortionListFilters) => void,
) => {
  const [data, setData] = useState<CakePortion[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const [internalSearch, setInternalSearch] = useState("");
  const [internalFilters, setInternalFilters] =
    useState<UseCakePortionListFilters>({});

  const currentSearch = search ?? internalSearch;
  const currentFilters = filters ?? internalFilters;
  const currentSetFilters = setFilters ?? setInternalFilters;

  const debouncedSearch = useDebounce(currentSearch, DEBOUNCE_MS);

  const clearError = useCallback(() => setError(null), []);

  const fetchCakePortions = useCallback(async (params?: FetchCakePortionsParams) => {
    setLoading(true);
    setError(null);

    try {
      const result = await cakePortionService.getAllWithMeta(params);

      setData(result.data);
      setMeta(result.meta);
    } catch (err) {
      const error = err as ApiError;
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const params = useMemo(
    () => ({
      page,
      limit: PAGE_LIMIT,
      search: debouncedSearch || undefined,
      ...currentFilters,
    }),
    [page, debouncedSearch, currentFilters],
  );

  useEffect(() => {
    fetchCakePortions(params);
  }, [params, fetchCakePortions]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const goToPage = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const goToNextPage = useCallback(() => {
    if (meta?.hasNext) setPage((p) => p + 1);
  }, [meta?.hasNext]);

  const goToPrevPage = useCallback(() => {
    if (meta?.hasPrev) setPage((p) => p - 1);
  }, [meta?.hasPrev]);

  const updateFilter = useCallback(
    <K extends keyof UseCakePortionListFilters>(
      key: K,
      value: UseCakePortionListFilters[K],
    ) => {
      currentSetFilters({
        ...currentFilters,
        [key]: value,
      });

      setPage(1);
    },
    [currentFilters, currentSetFilters],
  );

  return {
    data,
    meta,
    loading,
    error,
    clearError,

    page,

    search: currentSearch,
    setSearch: setSearch ?? setInternalSearch,

    filters: currentFilters,
    setFilters: currentSetFilters,

    goToPage,
    goToNextPage,
    goToPrevPage,
    updateFilter,

    fetchCakePortions,
  };
};
