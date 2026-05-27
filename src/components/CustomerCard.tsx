import type { Customer } from "../services/customers/customer.types";
import CustomerActions from "./CustomerActions";
import { ClientDate } from "./ClientDate";

type CustomerCardProps = {
  customer: Customer;
  showActions?: boolean;
  onDelete?: (id: string) => void;
  onUpdate?: (updatedCustomer: Customer) => void;
  updateFunction?: (id: string, data: any) => Promise<Customer>;
};

export function CustomerCard({ 
  customer, 
  showActions = true, 
  onDelete, 
  onUpdate, 
  updateFunction 
}: CustomerCardProps) {
  return (
    <div
      key={customer.id}
      className="bg-white p-4 rounded-lg border border-border/60 shadow hover:shadow-lg hover:border-primary/20 transition-all duration-200"
      suppressHydrationWarning
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3 flex-1">
          {customer.avatar ? (
            <img
              src={customer.avatar}
              alt={customer.fullName}
              className="w-10 h-10 rounded-full object-cover border-2 border-border/30"
              onError={(e) => {
                // Fallback si la imagen no carga
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent) {
                  const placeholder = document.createElement('div');
                  placeholder.className = 'w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold';
                  placeholder.textContent = customer.fullName.charAt(0).toUpperCase();
                  parent.insertBefore(placeholder, target);
                }
              }}
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
              {customer.fullName.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <h3 className="font-semibold text-foreground text-lg">
              {customer.fullName}
            </h3>
            <p className="text-muted-foreground flex items-center mt-1">
              <span className="text-sm">{customer.phone}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <ClientDate date={customer.createdAt} />
          {showActions &&
            customer.deletedAt === null &&
            onDelete && (
              <CustomerActions
                customer={customer}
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
