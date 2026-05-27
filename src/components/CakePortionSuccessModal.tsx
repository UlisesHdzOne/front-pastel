import { CheckCircle, Plus } from "lucide-react";
import { Modal } from "./Modal";
import type { CakePortion } from "../services/catalogs/cake-portion.types";

type ModalMode = "create" | "update";

type CakePortionSuccessModalProps = {
  isOpen: boolean;
  cakePortion: CakePortion | null;
  onClose: () => void;
  onCreateAnother?: () => void;
  mode?: ModalMode;
};

const CakePortionSuccessModal = ({
  isOpen,
  cakePortion,
  onClose,
  onCreateAnother,
  mode = "create",
}: CakePortionSuccessModalProps) => {
  if (!isOpen || !cakePortion) return null;

  const isCreate = mode === "create";

  const title = isCreate ? "¡Porción Creada!" : "¡Porción Actualizada!";

  const message = isCreate
    ? `La porción "${cakePortion.name}" ha sido registrada exitosamente.`
    : `La porción "${cakePortion.name}" ha sido actualizada exitosamente.`;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="max-w-md mx-auto text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-orange-600" />
          </div>

          <h2 className="text-xl font-semibold text-foreground mb-2">
            {title}
          </h2>

          <p className="text-muted-foreground">{message}</p>
        </div>

        <div className="bg-muted rounded-lg p-4 mb-6 text-left">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">ID:</span>
              <span className="font-mono text-foreground">
                {cakePortion.id.slice(0, 8)}...
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">Nombre:</span>
              <span className="text-foreground">{cakePortion.name}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">Personas:</span>
              <span className="text-foreground">{cakePortion.people}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">Precio:</span>
              <span className="text-foreground font-medium text-orange-600">
                ${cakePortion.price.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">Creado:</span>
              <span className="text-foreground" suppressHydrationWarning>
                {new Date(cakePortion.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {isCreate && onCreateAnother && (
            <button
              onClick={onCreateAnother}
              className="w-full rounded-md border px-4 py-2 text-sm font-medium flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Crear Otra Porción
            </button>
          )}

          <button
            onClick={onClose}
            className="w-full rounded-md bg-muted px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted/80"
          >
            {isCreate ? "Cerrar" : "Finalizar"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default CakePortionSuccessModal;
