import { useState } from "react";
import { Star, Edit2, Trash2 } from "lucide-react";
import { ConfirmDialog } from "./ConfirmDialog";
import type { AddressApi } from "../services/address/address.types";

type AddressActionsProps = {
  address: AddressApi;
  onEdit: () => void;
  onDelete: () => void;
  onSetDefault: () => void;
};

export function AddressActions({ address, onEdit, onDelete, onSetDefault }: AddressActionsProps) {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleDelete = () => {
    onDelete();
    setIsDeleteModalOpen(false);
  };

  return (
    <>
      <div 
        className="flex items-center gap-2 ml-4"
        role="group"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        tabIndex={0}
      >
        {!address.isDefault && (
          <button
            onClick={onSetDefault}
            className="p-2 text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50 rounded-lg transition-colors"
            title="Establecer como predeterminada"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSetDefault();
              }
            }}
          >
            <Star className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={onEdit}
          className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
          title="Editar"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onEdit();
            }
          }}
        >
          <Edit2 className="w-4 h-4" />
        </button>
        <button
          onClick={() => setIsDeleteModalOpen(true)}
          className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
          title="Eliminar"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsDeleteModalOpen(true);
            }
          }}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <ConfirmDialog
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title="¿Eliminar dirección?"
        message={`¿Estás seguro de que quieres eliminar esta dirección? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
        type="danger"
      />
    </>
  );
}
