"use client";

import { useEffect, useRef, useState } from "react";
import ContactModal from "@/components/ContactModal";
import { showToast } from "@/lib/toast";

/**
 * Opens the contact form in a dialog when the visitor asks for it: any element with
 * data-action="open-contact", or a `techsara:openContact` window event.
 *
 * The dialog used to open on its own after 30 seconds on the site. That interruption has
 * been removed; the form is one click away on every page and is never pushed at a reader.
 * Once a message has been sent in this session, further requests show a short
 * confirmation instead of an empty form.
 */
export default function ContactModalHost() {
  const [isOpen, setIsOpen] = useState(false);
  const isOpenRef = useRef(false);
  const hasSubmittedRef = useRef(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    isOpenRef.current = isOpen;
    // Send focus back to whatever opened the dialog once it closes.
    if (!isOpen && returnFocusRef.current) {
      returnFocusRef.current.focus();
      returnFocusRef.current = null;
    }
  }, [isOpen]);

  useEffect(() => {
    const open = (trigger?: HTMLElement | null) => {
      if (hasSubmittedRef.current) {
        showToast({
          title: "Your message is already with us",
          body: "A Techsara lead will reply within one business day.",
        });
        return;
      }
      if (isOpenRef.current) return;
      returnFocusRef.current = trigger ?? (document.activeElement as HTMLElement | null);
      setIsOpen(true);
    };

    const onOpenEvent = () => open();
    const onEngaged = () => {
      hasSubmittedRef.current = true;
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const trigger = target.closest<HTMLElement>('[data-action="open-contact"]');
      if (!trigger) return;
      event.preventDefault();
      open(trigger);
    };

    window.addEventListener("techsara:openContact", onOpenEvent);
    window.addEventListener("techsara:userEngaged", onEngaged);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("techsara:openContact", onOpenEvent);
      window.removeEventListener("techsara:userEngaged", onEngaged);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return <ContactModal isOpen={isOpen} onClose={() => setIsOpen(false)} />;
}
