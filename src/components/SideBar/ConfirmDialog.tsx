// components/Sidebar/ConfirmDialog.tsx
import React from 'react';
import { IoIosWarning } from "react-icons/io";
import Dialog from '../Dialog/Dialog';
import './ConfirmDialog.css';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  fileName: string | null;
}

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  fileName
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <Dialog isOpen={isOpen} onClose={onClose} size="sm" showCloseButton={false}>
      <div className="confirm-content">
        <div className="confirm-icon"><IoIosWarning /></div>
        <h3 className="confirm-title">Вы действительно хотите удалить?</h3>
        {fileName && <p className="confirm-file">"{fileName.replace('.mp3', '')}"</p>}
        <p className="confirm-hint">Это действие нельзя отменить</p>
        <div className="confirm-actions">
          <button className="confirm-no" onClick={onClose}>Нет</button>
          <button className="confirm-yes" onClick={onConfirm}>Да</button>
        </div>
      </div>
    </Dialog>
  );
}