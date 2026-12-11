import React, { useCallback, useEffect, useRef, useState } from "react";
import { FaTimes } from "react-icons/fa";
import Lightbox from "./Lightbox";
import { PERSONAL_PHOTOS } from "../data/personalPhotos";
import { prefersReducedMotion } from "../lib/motion";

const FIRST_DELAY = 9000; // ms after page load
const MIN_GAP = 16000; // ms between pop-ups
const MAX_GAP = 30000;
const SHOW_FOR = 7000; // how long each one stays (pauses on hover)
const STORAGE_KEY = "photo-popups-off";

const rand = (min, max) => min + Math.random() * (max - min);

/** Polaroid-style personal photos that pop up now and then in a bottom corner. */
function PhotoPopups() {
  const [popup, setPopup] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [off, setOff] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  });
  const countRef = useRef(0);
  const lastRef = useRef(-1);

  /* Schedule the next pop-up whenever none is showing */
  useEffect(() => {
    if (off || popup || lightbox || !PERSONAL_PHOTOS.length) return;
    if (prefersReducedMotion()) return;

    let timer = 0;
    const tryShow = () => {
      // Wait while the tab is hidden or the mobile menu has the page locked
      if (document.hidden || document.body.style.overflow === "hidden") {
        timer = setTimeout(tryShow, 4000);
        return;
      }
      let idx;
      do {
        idx = Math.floor(Math.random() * PERSONAL_PHOTOS.length);
      } while (PERSONAL_PHOTOS.length > 1 && idx === lastRef.current);
      lastRef.current = idx;
      countRef.current += 1;

      setPopup({
        id: countRef.current,
        photo: PERSONAL_PHOTOS[idx],
        side: Math.random() < 0.5 ? "left" : "right",
        tilt: `${rand(-6, 6).toFixed(1)}deg`,
        lift: `${Math.round(rand(0, 48))}px`,
        leaving: false,
      });
    };

    timer = setTimeout(
      tryShow,
      countRef.current === 0 ? FIRST_DELAY : rand(MIN_GAP, MAX_GAP)
    );
    return () => clearTimeout(timer);
  }, [popup, lightbox, off]);

  const dismiss = () =>
    setPopup((p) => (p && !p.leaving ? { ...p, leaving: true } : p));

  const turnOff = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* private mode: just stop for this page view */
    }
    setOff(true);
    dismiss();
  };

  const openLightbox = () => {
    setLightbox(popup.photo);
    setPopup(null);
  };

  const closeLightbox = useCallback(() => setLightbox(null), []);

  return (
    <>
      {popup && (
        <aside
          key={popup.id}
          className={`memory is-${popup.side} ${
            popup.leaving ? "is-leaving" : ""
          }`}
          style={{ "--tilt": popup.tilt, "--lift": popup.lift }}
          aria-label="A photo from my day"
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget && e.animationName === "memory-out") {
              setPopup(null);
            }
          }}
        >
          <button
            type="button"
            className="memory-photo"
            onClick={openLightbox}
            aria-label={`View larger: ${popup.photo.alt}`}
          >
            <img
              src={popup.photo.src}
              alt=""
              style={{ objectPosition: popup.photo.focus }}
            />
          </button>

          <p className="memory-caption">{popup.photo.caption}</p>

          <button type="button" className="memory-mute" onClick={turnOff}>
            Hide photos
          </button>

          <button
            type="button"
            className="memory-close"
            onClick={dismiss}
            aria-label="Close photo"
          >
            <FaTimes />
          </button>

          <span
            className="memory-timer"
            style={{ animationDuration: `${SHOW_FOR}ms` }}
            onAnimationEnd={dismiss}
            aria-hidden="true"
          />
        </aside>
      )}

      {lightbox && (
        <Lightbox photo={lightbox} onClose={closeLightbox} />
      )}
    </>
  );
}

export default PhotoPopups;
