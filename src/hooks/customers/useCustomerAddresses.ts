import { useState, useEffect } from "react";
import { addressService } from "../../services/address/address.service";
import type { AddressApi } from "../../services/address/address.types";

export function useCustomerAddresses(customerId: string | null) {
  const [addresses, setAddresses] = useState<AddressApi[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAddresses = async () => {
    if (!customerId) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await addressService.getByCustomerId(customerId);
      setAddresses(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar direcciones");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, [customerId]);

  return {
    addresses,
    loading,
    error,
    refetch: fetchAddresses,
  };
}
