"use client";

import { useEffect, useRef } from "react";
import ContactForm from "@/components/ContactForm";
import { CloseIcon } from "@/components/ui/icons";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  defaultTopic?: string;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ContactModal({ isOpen, onClose, defaultTopic = "" }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Start in the first field rather than on the close button.
    const firstField = dialog.querySelector<HTMLElement>("input, textarea");
    (firstField ?? dialog).focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        // The topic dropdown is portalled to <body>; let it handle its own Escape first.
        if (document.querySelector(".custom-select__panel.is-open")) return;
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      // Keep Tab inside the dialog.
      const items = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="contact-modal-overlay" onClick={onClose} role="presentation">
      <div
        ref={dialogRef}
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="contact-modal-close" onClick={onClose} aria-label="Close contact form">
          <CloseIcon size={18} />
        </button>

        <header className="contact-modal-head">
          <h2 id="contact-modal-title">Start a conversation</h2>
          <p>Tell us a little about what you are working on. A Techsara lead replies within one business day.</p>
        </header>

        <ContactForm variant="modal" defaultTopic={defaultTopic} onClose={onClose} />
      </div>
    </div>
  );
}
