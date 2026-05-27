import { useState } from "react";
import toast from "react-hot-toast";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import type { CakePortion } from "../services/catalogs/cake-portion.types";
import EditCakePortionModal from "./EditCakePortionModal";

type Props = {
  cakePortion: CakePortion;
  onDelete?: (id: string) => void;
  onUpdate?: (updatedCakePortion: CakePortion) => void;
  updateFunction?: (id: string, data: any) => Promise<CakePortion>;
};

export default function CakePortionActions({
  cakePortion,
  onDelete,
  onUpdate,
  updateFunction,
}: Props) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleDelete = async () => {
    if (window.confirm(`¿Estás seguro de eliminar "${cakePortion.name}"?`)) {
      if (onDelete) {
        await onDelete(cakePortion.id);
        toast.success("Porción eliminada");
      }
      setIsDropdownOpen(false);
    }
  };

  const handleUpdate = async (updatedCakePortion: CakePortion) => {
    if (onUpdate) {
      onUpdate(updatedCakePortion);
      toast.success("Porción actualizada");
    }
    setIsEditModalOpen(false);
    setIsDropdownOpen(false);
  };

  return (
    <>
      <div className="relative">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <MoreVertical className="w-5 h-5 text-gray-600" />
        </button>

        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
            <button
              onClick={() => {
                setIsEditModalOpen(true);
                setIsDropdownOpen(false);
              }}
              className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-gray-700"
            >
              <Pencil className="w-4 h-4" />
              Editar
            </button>
            <button
              onClick={handleDelete}
              className="w-full px-4 py-2 text-left hover:bg-red-50 flex items-center gap-2 text-red-600"
            >
              <Trash2 className="w-4 h-4" />
              Eliminar
            </button>
          </div>
        )}
      </div>

      {isEditModalOpen && updateFunction && (
        <EditCakePortionModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          cakePortion={cakePortion}
          onUpdate={(id, data) => updateFunction(id, data)}
          onSuccess={handleUpdate}
        />
      )}
    </>
  );
}
