import { IoIosWarning } from "react-icons/io";
import Dialog from "./Dialog/Dialog";
import "./WarnDel.css"
interface WarnDelProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  eventTime?: string;
}

export default function WarnDel({ 
  isOpen, 
  onClose, 
  onConfirm,
  eventTime 
}: WarnDelProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      showCloseButton={false}
      className="warn-del-dialog"
    >
      <div className="warn-del-content">
        <div className="warn-del-icon">
          <IoIosWarning />
        </div>
        <h3 className="warn-del-title">Вы действительно хотите удалить?</h3>
        {eventTime && (
          <p className="warn-del-time">Событие в {eventTime}</p>
        )}
        <p className="warn-del-hint">Это действие нельзя отменить</p>
        <div className="warn-del-actions">
          <button className="warn-del-btn warn-del-btn-no" onClick={onClose}>
            Нет
          </button>
          <button className="warn-del-btn warn-del-btn-yes" onClick={onConfirm}>
            Да
          </button>
        </div>
      </div>
    </Dialog>
  );
}