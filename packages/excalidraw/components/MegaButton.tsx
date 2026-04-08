import React, { useCallback } from "react";

export interface MegaButtonProps {
  label: string;
  onSelect?: () => void;
  disabled?: boolean;
  className?: string;
}

export const MegaButton = ({
  label,
  onSelect,
  disabled = false,
  className = "",
}: MegaButtonProps) => {
  const handleClick = useCallback(() => {
    onSelect?.();
  }, [onSelect]);

  return (
    <button
      type="button"
      className={className}
      onClick={handleClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};
