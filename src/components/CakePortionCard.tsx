import type { CakePortion } from "../services/catalogs/cake-portion.types";
import CakePortionActions from "./CakePortionActions";
import { ClientDate } from "./ClientDate";

type CakePortionCardProps = {
  cakePortion: CakePortion;
  showActions?: boolean;
  onDelete?: (id: string) => void;
  onUpdate?: (updatedCakePortion: CakePortion) => void;
  updateFunction?: (id: string, data: any) => Promise<CakePortion>;
};

export function CakePortionCard({ 
  cakePortion, 
  showActions = true, 
  onDelete, 
  onUpdate, 
  updateFunction 
}: CakePortionCardProps) {
  return (
    <div
      key={cakePortion.id}
      className="bg-white p-4 rounded-lg border border-border/60 shadow hover:shadow-lg hover:border-primary/20 transition-all duration-200"
      suppressHydrationWarning
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-semibold">
            <span className="text-lg">🍰</span>
          </div>
          <div>
            <h3 className="font-semibold text-foreground text-lg">
              {cakePortion.name}
            </h3>
            <p className="text-muted-foreground flex items-center mt-1 gap-4 text-sm">
              <span>{cakePortion.people} personas</span>
              <span className="font-medium text-orange-600">
                ${cakePortion.price.toFixed(2)}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <ClientDate date={cakePortion.createdAt} />

          {showActions && onDelete && (
            <CakePortionActions
              cakePortion={cakePortion}
              onDelete={onDelete}
              onUpdate={onUpdate}
              updateFunction={updateFunction}
            />
          )}
        </div>
      </div>
    </div>
  );
}