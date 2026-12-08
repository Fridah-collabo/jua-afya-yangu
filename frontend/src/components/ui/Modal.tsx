import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

/**
 * Accessible modal built on the native <dialog> element: the browser provides the
 * focus trap, Escape-to-close, and inert background.
 */
export function Modal({ open, onClose, title, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        // A click on the backdrop targets the <dialog> itself; clicks inside hit a child.
        if (e.target === ref.current) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-[rgba(15,92,63,0.08)] bg-white p-0 text-ink shadow-[0_1px_3px_rgba(0,0,0,0.06)] backdrop:bg-ink/50"
    >
      <div className="max-h-[85vh] space-y-6 overflow-y-auto p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-2xl">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Funga"
            className="rounded-lg p-2 text-muted hover:bg-sand hover:text-ink focus-visible:ring-2 focus-visible:ring-[#0F5C3F] focus-visible:ring-offset-2"
          >
            <X aria-hidden="true" className="h-6 w-6" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
