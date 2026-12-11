import React, { useEffect, useRef, useState } from "react";
import { FaLinkedin, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import {
  PERSONAL_PHOTOS,
  COVER_AVATAR,
  COVER_QUOTE,
} from "../data/personalPhotos";
import { prefersReducedMotion } from "../lib/motion";

const TILE_COUNT = 5;
const MOBILE_TILES = 3;
const SWAP_EVERY = 3200;

/** LinkedIn-style cover: a photo collage banner with an overlapping avatar. */
function ProfileCover() {
  const coverRef = useRef(null);
  const [tiles, setTiles] = useState(() =>
    Array.from({ length: TILE_COUNT }, (_, i) => ({
      cur: i % PERSONAL_PHOTOS.length,
      prev: null,
      n: 0,
    }))
  );

  /* Every few seconds one tile crossfades to a photo that isn't showing */
  useEffect(() => {
    const el = coverRef.current;
    if (!el || prefersReducedMotion()) return;

    let visible = false;
    let lastTile = -1;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.15 }
    );
    io.observe(el);

    const id = setInterval(() => {
      if (!visible || document.hidden) return;
      const shownTiles = window.matchMedia("(max-width: 720px)").matches
        ? MOBILE_TILES
        : TILE_COUNT;

      setTiles((prev) => {
        const shown = new Set(prev.slice(0, shownTiles).map((t) => t.cur));
        const spare = PERSONAL_PHOTOS.map((_, i) => i).filter(
          (i) => !shown.has(i)
        );
        if (!spare.length) return prev;

        let tile;
        do {
          tile = Math.floor(Math.random() * shownTiles);
        } while (shownTiles > 1 && tile === lastTile);
        lastTile = tile;

        const next = spare[Math.floor(Math.random() * spare.length)];
        return prev.map((t, i) =>
          i === tile ? { cur: next, prev: t.cur, n: t.n + 1 } : t
        );
      });
    }, SWAP_EVERY);

    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, []);

  return (
    <div className="cover" ref={coverRef} data-reveal>
      <div
        className="cover-banner"
        role="img"
        aria-label="Collage of personal photos"
      >
        <div className="cover-tiles">
          {tiles.map((tile, i) => {
            const cur = PERSONAL_PHOTOS[tile.cur];
            const prev = tile.prev !== null ? PERSONAL_PHOTOS[tile.prev] : null;
            return (
              <div className="cover-tile" key={i} style={{ "--i": i }}>
                {prev && (
                  <img
                    className="cover-img is-prev"
                    src={prev.src}
                    alt=""
                    style={{ objectPosition: prev.focus }}
                  />
                )}
                <img
                  key={`${tile.cur}-${tile.n}`}
                  className="cover-img is-cur"
                  src={cur.src}
                  alt=""
                  style={{ objectPosition: cur.focus }}
                  decoding="async"
                />
              </div>
            );
          })}
        </div>
        <div className="cover-shade" aria-hidden="true" />
        <p className="cover-quote" aria-hidden="true">
          “{COVER_QUOTE}”
        </p>
      </div>

      <div className="cover-profile">
        <div className="cover-avatar">
          <span className="cover-avatar-inner">
            <img
              src={COVER_AVATAR.src}
              alt={COVER_AVATAR.alt}
              style={{
                objectPosition: COVER_AVATAR.focus,
                transformOrigin: COVER_AVATAR.focus,
                scale: String(COVER_AVATAR.zoom),
              }}
              decoding="async"
            />
          </span>
        </div>

        <div className="cover-id">
          <h3 className="cover-name">
            Sai Charan <em>Kottapally</em>
          </h3>
          <p className="cover-headline">Software Engineer · Full Stack &amp; AI</p>
          <p className="cover-meta">
            <FaMapMarkerAlt />
            Hyderabad, India
          </p>
        </div>

        <div className="cover-actions">
          <a
            href="https://wa.me/919154500348"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost cover-connect cover-whatsapp magnetic"
            aria-label="Chat on WhatsApp"
          >
            <FaWhatsapp />
            WhatsApp
          </a>

          <a
            href="https://www.linkedin.com/in/saicharan-kottapally-69bb1a1a4/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost cover-connect magnetic"
          >
            <FaLinkedin />
            Connect
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProfileCover;
