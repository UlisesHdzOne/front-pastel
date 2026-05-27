import { useState } from "react";
import { useCustomerAddresses } from "../hooks/customers/useCustomerAddresses";
import { useAddressActions } from "../hooks/customers/useAddresses";
import { AddressModal } from "./AddressModal";
import { AddressCard } from "./AddressCard";
import { SectionHeader } from "./SectionHeader";
import type { AddressApi } from "../services/address/address.types";
import { MapPin, Plus } from "lucide-react";

type Props = {
  customerId: string;
};

export function CustomerAddresses({ customerId }: Props) {
  const { addresses, loading, error, refetch } = useCustomerAddresses(customerId);
  const { create, update, remove, setDefault } = useAddressActions(refetch);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<AddressApi | null>(null);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded mb-4"></div>
          <div className="space-y-3">
            <div key="customer-address-skeleton-1" className="h-20 bg-gray-200 rounded"></div>
            <div key="customer-address-skeleton-2" className="h-20 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="text-red-600 text-center">
          <p className="font-medium">Error al cargar direcciones</p>
          <p className="text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <SectionHeader
        title="Direcciones"
        icon={MapPin}
        iconBgColor="bg-green-600"
        bgColor="from-green-50 to-emerald-50"
        borderColor="border-green-100"
        titleColor="text-green-900"
        actionButton={{
          text: "Agregar Dirección",
          onClick: () => setIsCreateModalOpen(true),
          icon: Plus,
          variant: 'primary'
        }}
      />

      {/* Content */}
      <div className="p-6">
        {addresses.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-gray-400" />
            </div>
            <h4 className="text-lg font-medium text-gray-900 mb-2">Sin direcciones</h4>
            <p className="text-gray-500 mb-4">Este cliente no tiene direcciones registradas</p>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Agregar primera dirección
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {addresses.map((address) => (
              <AddressCard
                key={address.id}
                address={address}
                onEdit={() => setEditingAddress(address)}
                onDelete={() => remove(address.id)}
                onSetDefault={() => setDefault(customerId, address.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <AddressModal
        isOpen={isCreateModalOpen}
        customerId={customerId}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={() => {
          setIsCreateModalOpen(false);
          refetch();
        }}
        create={create}
        update={update}
      />

      <AddressModal
        isOpen={!!editingAddress}
        address={editingAddress}
        customerId={customerId}
        onClose={() => setEditingAddress(null)}
        onSuccess={() => {
          setEditingAddress(null);
          refetch();
        }}
        create={create}
        update={update}
      />
    </div>
  );
}


