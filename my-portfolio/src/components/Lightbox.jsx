import React, { useEffect, useRef } from "react";
import { FaTimes } from "react-icons/fa";

/**
 * Full-screen view of one photo ({ src, alt, caption, wide }).
 * `wide` lets landscape images such as diagrams use more of the screen.
 * Esc, the close button or a click on the backdrop closes it.
 * Pass a stable onClose (useCallback) so the effect doesn't re-run.
 */
function Lightbox({ photo, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      onClick={onClose}
    >
      <figure
        className={photo.wide ? "is-wide" : undefined}
        onClick={(e) => e.stopPropagation()}
      >
        <img src={photo.src} alt={photo.alt} />
        {photo.caption && <figcaption>{photo.caption}</figcaption>}
      </figure>
      <button
        type="button"
        ref={closeRef}
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close photo"
      >
        <FaTimes />
      </button>
    </div>
  );
}

export default Lightbox;
