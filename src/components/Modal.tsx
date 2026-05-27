import React from 'react';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export const Modal = ({ isOpen, onClose, children }: Props) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Background overlay con efecto de difuminado */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Cerrar modal"
        className="fixed inset-0 bg-background/10 backdrop-blur-md transition-all duration-300 cursor-pointer"
        onClick={onClose}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            onClose();
          }
          // Removido el manejo de espacio para permitir escribir en los campos
        }}
      />
      
      {/* Contenedor del modal centrado */}
      <div className="flex items-center justify-center min-h-screen p-4">
        <div
          role="dialog"
          aria-modal="true"
          className="relative w-full max-w-md transform rounded-xl bg-gradient-to-br from-white via-white to-secondary/20 p-0 shadow-2xl transition-all border-2 border-secondary/40 overflow-hidden"
          onClick={(e) => e.stopPropagation()} // Evita cerrar al hacer click en la card
        >
          {children}
        </div>
      </div>
    </div>
  );
};
