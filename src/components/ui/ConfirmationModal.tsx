import { AlertTriangle, X } from "lucide-react";
import "./ConfirmationModal.css";

interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  variant?: "danger" | "warning" | "info";
}

export default function ConfirmationModal({
  isOpen,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  variant = "danger",
}: ConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div
        className={`modal-container confirmation-modal confirmation-modal--${variant}`}
      >
        <div className="confirmation-modal__header">
          <div className="icon-wrapper">
            <AlertTriangle size={24} />
          </div>
          <button className="modal-close" onClick={onCancel}>
            <X size={20} />
          </button>
        </div>
        <div className="confirmation-modal__body">
          <h2 className="confirmation-modal__title">{title}</h2>
          <p className="confirmation-modal__message">{message}</p>
        </div>
        <div className="confirmation-modal__footer">
          <button className="btn btn--secondary" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button
            className={`btn btn--${variant === "danger" ? "danger" : "primary"}`}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
