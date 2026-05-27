import { useState, useEffect } from "react";
import { customerService } from "../../services/customers/customer.service";
import type { Customer } from "../../services/customers/customer.types";

export function useCustomer(id: string | null) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setCustomer(null);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    customerService
      .getById(id)
      .then((data) => {
        setCustomer(data);
      })
      .catch((err) => {
        console.error("Error fetching customer:", err);
        setError(err instanceof Error ? err.message : "Error al cargar el cliente");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  return { customer, loading, error, setCustomer };
}
