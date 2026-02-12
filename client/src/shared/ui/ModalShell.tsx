import { ReactNode } from "react";
import Card from "./Card";
import CloseIcon from "@mui/icons-material/Close";

type Props = {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  children: ReactNode;
  maxWidthClassName?: string;
};

const ModalShell = ({
  open,
  title,
  description,
  onClose,
  children,
  maxWidthClassName,
}: Props) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      {/* overlay background that closes modal when clicked */}
      <div
        className="absolute inset-0"
        onClick={onClose}
        role="button"
        tabIndex={-1}
        aria-label="Close modal"
      />

      {/* modal content; stop propagation so clicks inside don't close modal */}
      <Card
        className={[
          "relative w-full rounded-2xl overflow-hidden",
          maxWidthClassName || "max-w-2xl",
        ]
          .filter(Boolean)
          .join(" ")}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 md:p-6 border-b border-pearl-border flex items-start justify-between gap-4">
          <div>
            <div className="text-lg md:text-xl font-semibold text-pearl-text">
              {title}
            </div>
            {description ? (
              <div className="mt-1 text-sm text-pearl-subtle">
                {description}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            className="shrink-0 h-9 w-9 rounded-full border border-pearl-border bg-pearl-mutedBtn text-pearl-subtle hover:text-pearl-text hover:bg-pearl-mutedHover inline-flex items-center justify-center"
            onClick={onClose}
            aria-label="Close"
          >
            <CloseIcon fontSize="small" />
          </button>
        </div>

        <div className="p-5 md:p-6">{children}</div>
      </Card>
    </div>
  );
};

export default ModalShell;
