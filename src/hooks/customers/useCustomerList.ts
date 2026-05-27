import { useCallback, useEffect, useMemo, useState } from "react";
import { customerService } from "../../services/customers/customer.service";

import type { Customer } from "../../services/customers/customer.types";
import type { PaginationMeta } from "../../types/pagination";
import type { ApiError } from "../../types/api-error";
import type { FetchCustomersParams } from "../../services/customers/customer.types";
import { useDebounce } from "./useDebounce";

const PAGE_LIMIT = 10;
const DEBOUNCE_MS = 300;

export type UseCustomerListFilters = Omit<FetchCustomersParams, "page" | "limit">;

export const useCustomerList = (
  search?: string,
  setSearch?: (value: string) => void,
  filters?: UseCustomerListFilters,
  setFilters?: (filters: UseCustomerListFilters) => void,
) => {
  const [data, setData] = useState<Customer[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const [internalSearch, setInternalSearch] = useState("");
  const [internalFilters, setInternalFilters] =
    useState<UseCustomerListFilters>({});

  const currentSearch = search ?? internalSearch;
  const currentFilters = filters ?? internalFilters;
  const currentSetFilters = setFilters ?? setInternalFilters;

  const debouncedSearch = useDebounce(currentSearch, DEBOUNCE_MS);

  const clearError = useCallback(() => setError(null), []);

  const fetchCustomers = useCallback(async (params?: FetchCustomersParams) => {
    setLoading(true);
    setError(null);

    try {
      const result = await customerService.getAllWithMeta(params);

      setData(result.data);
      setMeta(result.meta);
    } catch (err) {
      const error = err as ApiError;
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // 📦 params memoizados (evita inconsistencias de dependencias)
  const params = useMemo(
    () => ({
      page,
      limit: PAGE_LIMIT,
      search: debouncedSearch || undefined,
      ...currentFilters,
    }),
    [page, debouncedSearch, currentFilters],
  );

  // 🔄 fetch único controlado
  useEffect(() => {
    fetchCustomers(params);
  }, [params, fetchCustomers]);

  // reset page cuando cambia search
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
    <K extends keyof UseCustomerListFilters>(
      key: K,
      value: UseCustomerListFilters[K],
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

    fetchCustomers,
  };
};