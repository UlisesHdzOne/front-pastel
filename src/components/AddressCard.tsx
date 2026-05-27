import { MapPin, Star } from "lucide-react";
import { AddressActions } from "./AddressActions";
import type { AddressApi } from "../services/address/address.types";

type AddressCardProps = {
  address: AddressApi;
  onEdit: () => void;
  onDelete: () => void;
  onSetDefault: () => void;
};

export function AddressCard({ address, onEdit, onDelete, onSetDefault }: AddressCardProps) {
  return (
    <div className={`border rounded-lg p-4 transition-all ${
      address.isDefault 
        ? "border-green-200 bg-green-50" 
        : "border-gray-200 bg-white hover:border-gray-300"
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-gray-600" />
            <h4 className="font-medium text-gray-900">
              {address.isDefault && (
                <span className="inline-flex items-center gap-1 text-green-600 text-sm">
                  <Star className="w-3 h-3 fill-current" />
                  Predeterminada
                </span>
              )}
            </h4>
          </div>
          
          <div className="space-y-1 text-sm text-gray-600">
            <p>{address.street}</p>
            <p>{address.city}, {address.state}</p>
            <p>{address.postalCode}</p>
          </div>
        </div>

        <AddressActions
          address={address}
          onEdit={onEdit}
          onDelete={onDelete}
          onSetDefault={onSetDefault}
        />
      </div>
    </div>
  );
}
