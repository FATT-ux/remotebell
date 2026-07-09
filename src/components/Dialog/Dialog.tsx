import React, { ReactNode } from 'react';
import './Dialog.css';

interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  className?: string;
}

export default function Dialog({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md',
  showCloseButton = true,
  closeOnOverlayClick = true,
  className = '',
}: DialogProps) {
  if (!isOpen) return null;

  const handleOverlayClick = () => {
    if (closeOnOverlayClick) {
      onClose();
    }
  };

  return (
    <div className={`dialog-overlay ${className}`} onClick={handleOverlayClick}>
      <div 
        className={`dialog-container dialog-size-${size}`} 
        onClick={(e) => e.stopPropagation()}
      >
        {(title || showCloseButton) && (
          <div className="dialog-header">
            {title && <h2 className="dialog-title">{title}</h2>}
            {showCloseButton && (
              <button className="dialog-close-btn" onClick={onClose}>
                ×
              </button>
            )}
          </div>
        )}

        <div className="dialog-body">
          {children}
        </div>

        {footer && (
          <div className="dialog-footer">
            {footer}``
          </div>
        )}
      </div>
    </div>
  );
}