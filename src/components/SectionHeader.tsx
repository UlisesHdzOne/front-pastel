import React from "react";
import type { LucideIcon } from "lucide-react";

type ActionButton = {
  text: string;
  onClick: () => void;
  icon?: LucideIcon;
  variant?: 'primary' | 'secondary' | 'danger';
};

type SectionHeaderProps = {
  title: string;
  icon: LucideIcon;
  iconBgColor?: string;
  iconColor?: string;
  bgColor?: string;
  borderColor?: string;
  titleColor?: string;
  actionButton?: ActionButton;
  actionButtons?: ActionButton[];
  children?: React.ReactNode;
};

export function SectionHeader({
  title,
  icon: Icon,
  iconBgColor = "bg-blue-600",
  iconColor = "text-white",
  bgColor = "from-blue-50 to-indigo-50",
  borderColor = "border-blue-100",
  titleColor = "text-blue-900",
  actionButton,
  actionButtons,
  children
}: SectionHeaderProps) {
  const getButtonStyles = (variant: 'primary' | 'secondary' | 'danger') => {
    switch (variant) {
      case 'primary':
        return "bg-blue-600 text-white hover:bg-blue-700";
      case 'secondary':
        return "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200";
      case 'danger':
        return "bg-red-600 text-white hover:bg-red-700";
      default:
        return "bg-blue-600 text-white hover:bg-blue-700";
    }
  };

  return (
    <div className={`bg-gradient-to-r ${bgColor} px-6 py-4 border-b ${borderColor}`}>
      <div className="flex items-center justify-between">
        <h3 className={`text-lg font-semibold ${titleColor} flex items-center gap-2`}>
          <div className={`w-8 h-8 ${iconBgColor} rounded-lg flex items-center justify-center`}>
            <Icon className={`w-4 h-4 ${iconColor}`} />
          </div>
          {title}
        </h3>
        
        <div className="flex items-center gap-3">
          {actionButtons && actionButtons.map((button) => (
            <button
              key={`action-${button.text.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={button.onClick}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm ${
                button.variant === 'secondary' 
                  ? getButtonStyles('secondary')
                  : getButtonStyles(button.variant || 'primary')
              }`}
            >
              {button.icon && <button.icon className="w-4 h-4" />}
              {button.text}
            </button>
          ))}
          
          {actionButton && (
            <button
              onClick={actionButton.onClick}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm ${
                actionButton.variant === 'secondary' 
                  ? getButtonStyles('secondary')
                  : getButtonStyles(actionButton.variant || 'primary')
              }`}
            >
              {actionButton.icon && <actionButton.icon className="w-4 h-4" />}
              {actionButton.text}
            </button>
          )}
          
          {children}
        </div>
      </div>
    </div>
  );
}
