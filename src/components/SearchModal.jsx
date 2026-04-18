import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import "./SearchModal.css";

export default function SearchModal({ open, onClose }) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    const t = setTimeout(() => inputRef.current?.focus(), 60);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="search-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      onMouseDown={onClose}
    >
      <div
        className="search-modal__panel"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          type="text"
          className="search-modal__input"
          placeholder="SEARCH"
        />
        <button
          className="search-modal__close"
          onClick={onClose}
          aria-label="Close search"
          type="button"
        >
          <X size={20} strokeWidth={2.25} />
        </button>
      </div>
    </div>
  );
}
