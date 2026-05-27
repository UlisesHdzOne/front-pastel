import type { CakePortion } from "../services/catalogs/cake-portion.types";
import { CakePortionCard } from "./CakePortionCard";
import { SectionHeader } from "./SectionHeader";
import { CakeSlice, Plus } from "lucide-react";

type Props = {
  cakePortions: CakePortion[];
  loading?: boolean;
  onDelete?: (id: string) => void;
  onUpdate?: (updatedCakePortion: CakePortion) => void;
  updateFunction?: (id: string, data: any) => Promise<CakePortion>;
  error?: string | null;
  showActions?: boolean;
  title?: string;
  showCreateButton?: boolean;
  onCreateButtonClick?: () => void;
};

const CakePortionList = ({ 
  cakePortions, 
  loading = false,
  onDelete, 
  onUpdate, 
  updateFunction, 
  error, 
  showActions = true,
  title = "Porciones de Pastel",
  showCreateButton = false,
  onCreateButtonClick
}: Props) => {
  const validCakePortions = cakePortions.filter(
    (c): c is CakePortion => c != null && typeof c === "object",
  );

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <SectionHeader
          title={title}
          icon={CakeSlice}
          iconBgColor="bg-orange-600"
          bgColor="from-orange-50 to-amber-50"
          borderColor="border-orange-100"
          titleColor="text-orange-900"
          actionButton={showCreateButton && onCreateButtonClick ? {
            text: "Agregar Porción",
            onClick: onCreateButtonClick,
            icon: Plus,
            variant: 'primary'
          } : undefined}
        />
        <div className="p-6">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded mb-4"></div>
            <div className="space-y-3">
              <div key="cake-portion-skeleton-1" className="h-24 bg-gray-200 rounded-lg"></div>
              <div key="cake-portion-skeleton-2" className="h-24 bg-gray-200 rounded-lg"></div>
              <div key="cake-portion-skeleton-3" className="h-24 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <SectionHeader
          title={title}
          icon={CakeSlice}
          iconBgColor="bg-red-600"
          bgColor="from-red-50 to-red-100"
          borderColor="border-red-100"
          titleColor="text-red-900"
        />
        <div className="p-6 text-center">
          <p className="text-red-600 text-lg font-medium">Error al cargar porciones</p>
          <p className="text-gray-500 text-sm mt-2">{error}</p>
          <p className="text-gray-400 text-sm mt-2">Intenta recargar la página</p>
        </div>
      </div>
    );
  }

  if (validCakePortions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <SectionHeader
          title={title}
          icon={CakeSlice}
          iconBgColor="bg-gray-600"
          bgColor="from-gray-50 to-gray-100"
          borderColor="border-gray-200"
          titleColor="text-gray-900"
          actionButton={showCreateButton && onCreateButtonClick ? {
            text: "Agregar Primera Porción",
            onClick: onCreateButtonClick,
            icon: Plus,
            variant: 'primary'
          } : undefined}
        />
        <div className="p-6 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CakeSlice className="w-8 h-8 text-gray-400" />
          </div>
          <h4 className="text-lg font-medium text-gray-900 mb-2">No hay porciones</h4>
          <p className="text-gray-500 mb-4">
            {showCreateButton ? "Comienza agregando tu primera porción" : "No se encontraron porciones con los filtros actuales"}
          </p>
          {showCreateButton && onCreateButtonClick && (
            <button
              onClick={onCreateButtonClick}
              className="inline-flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Agregar Primera Porción
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <SectionHeader
        title={`${title} (${validCakePortions.length})`}
        icon={CakeSlice}
        iconBgColor="bg-orange-600"
        bgColor="from-orange-50 to-amber-50"
        borderColor="border-orange-100"
        titleColor="text-orange-900"
        actionButton={showCreateButton && onCreateButtonClick ? {
          text: "Agregar Porción",
          onClick: onCreateButtonClick,
          icon: Plus,
          variant: 'primary'
        } : undefined}
      />
      <div className="p-6">
        <div className="space-y-3">
          {validCakePortions.map((cakePortion) => (
            <CakePortionCard
              key={cakePortion.id}
              cakePortion={cakePortion}
              showActions={showActions}
              onDelete={onDelete}
              onUpdate={onUpdate}
              updateFunction={updateFunction}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CakePortionList;
