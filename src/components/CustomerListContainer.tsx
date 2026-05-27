import { useState } from "react";
import toast from "react-hot-toast";
import CustomerList from "./CustomerList";
import { Loading } from "./Loading";
import CreateCustomerModal from "./CreateCustomerModal";
import CustomerSuccessModal from "./CustomerSuccessModal";
import Pagination from "./Pagination";
import CustomerFilters from "./CustomerFilters";
import { CustomerSearch } from "./CustomerSearch";
import { useCustomers } from "../hooks/customers/useCustomers";
import type {
  Customer,
  CustomerCreateRequest,
} from "../services/customers/customer.types";

type Props = {
  search: string;
  setSearch: (value: string) => void;
};

const  CustomerListContainer = ({
  search,
  setSearch,
}: Props) => {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const {
    data,
    loading,
    error,
    meta,
    page,
    filters,
    remove,
    create,
    update,
    goToPrevPage,
    goToNextPage,
    updateFilter,
  } = useCustomers(search, setSearch);

  const [createdCustomer, setCreatedCustomer] = useState<Customer | null>(null);

  const handleCreate = async (
    data: CustomerCreateRequest,
  ): Promise<Customer> => {
    return await create(data);
  };

  return (
    <div>
      {loading && <Loading />}

      <div className="mb-6">
        <CustomerSearch value={search} onChange={setSearch} />
      </div>

      <CustomerFilters filters={filters} onUpdateFilter={updateFilter} />

      <CustomerList
        customers={data}
        loading={loading}
        onDelete={async (id) => {
          await remove(id);
          toast.success("Cliente eliminado");
        }}
        updateFunction={update}
        error={error}
        showActions={filters.status !== "deleted"}
        title="Clientes"
        showCreateButton={true}
        onCreateButtonClick={() => setIsCreateOpen(true)}
      />

      {meta && (
        <Pagination
          meta={meta}
          page={page}
          onPrev={goToPrevPage}
          onNext={goToNextPage}
        />
      )}

      {/* CREATE */}
      <CreateCustomerModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreate}
        onSuccess={(customer) => {
          setCreatedCustomer(customer);
          setIsCreateOpen(false);
        }}
      />

      {/* SUCCESS CREATE */}
      <CustomerSuccessModal
        isOpen={!!createdCustomer}
        customer={createdCustomer}
        onClose={() => setCreatedCustomer(null)}
        onCreateAnother={() => {
          setCreatedCustomer(null);
          setIsCreateOpen(true);
        }}
      />
    </div>
  );
};

export default CustomerListContainer;