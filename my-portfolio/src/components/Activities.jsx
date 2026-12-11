import React, { useEffect, useRef, useState } from "react";
import { FaTableTennis, FaHandPointer } from "react-icons/fa";
import { prefersReducedMotion } from "../lib/motion";

import tableTennis1 from "../assets/activities/table-tennis-1.jpg";
import tableTennis2 from "../assets/activities/table-tennis-2.jpg";

/* Add another activity by adding an object here: 1–3 photos each. */
const ACTIVITIES = [
  {
    id: "table-tennis",
    tag: "Table Tennis",
    icon: FaTableTennis,
    meta: "Office breaks · Hyderabad",
    title: "Rallies between releases",
    text: [
      "A quick game of table tennis is my favourite way to reset between long coding sessions. A few fast rallies clear my head, and I often come back to a tricky problem with a fresh angle.",
      "It's also where some of the best team conversations happen, away from screens and stand-ups.",
    ],
    highlights: ["Fresh focus", "Quick reflexes", "Team bonding"],
    photos: [
      {
        src: tableTennis1,
        alt: "SaiCharan about to serve in a game of table tennis at the office",
      },
      {
        src: tableTennis2,
        alt: "SaiCharan mid-rally, playing a shot at the table tennis table",
      },
    ],
  },
];

/* Where each photo sits in the fanned stack, front first. */
const SLOTS = [
  { x: -17, y: 5, r: -5, depth: 26 },
  { x: 17, y: -5, r: 6, depth: -16 },
  { x: 2, y: -13, r: 2, depth: -30 },
];

function PhotoStack({ photos }) {
  const [front, setFront] = useState(0);
  const count = photos.length;

  return (
    <div className="activity-stack" data-reveal="stack">
      {photos.map((photo, i) => {
        const rank = (i - front + count) % count;
        const slot = SLOTS[Math.min(rank, SLOTS.length - 1)];
        const isFront = rank === 0;

        return (
          <button
            key={photo.src}
            type="button"
            className={`activity-photo ${isFront ? "is-front" : "is-back"}`}
            style={{
              "--i": i,
              "--x": `${slot.x}%`,
              "--y": `${slot.y}%`,
              "--r": `${slot.r}deg`,
              "--depth": `${slot.depth}px`,
              zIndex: count - rank,
            }}
            onClick={() => setFront(isFront ? (i + 1) % count : i)}
            aria-label={
              isFront
                ? `${photo.alt}. Show the next photo`
                : `${photo.alt}. Bring this photo to the front`
            }
          >
            <img src={photo.src} alt="" loading="lazy" decoding="async" />
          </button>
        );
      })}
    </div>
  );
}

function Activities() {
  const listRef = useRef(null);

  /* Gentle parallax: photos drift at different depths while scrolling */
  useEffect(() => {
    const list = listRef.current;
    if (!list || prefersReducedMotion()) return;

    const stacks = [...list.querySelectorAll(".activity-stack")];
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      stacks.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) return;
        const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
        el.style.setProperty("--p", Math.max(-1, Math.min(1, p)).toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="activities" id="activities">
      <div className="activities-head" data-reveal>
        <span className="eyebrow">Beyond the desk</span>
        <h3 className="activities-title">
          Life <em>at work</em>
        </h3>
        <p className="activities-subtitle">
          The moments away from the keyboard that keep me sharp, curious and
          connected with the people I build with.
        </p>
      </div>

      <div className="activities-list" ref={listRef}>
        {ACTIVITIES.map((activity) => {
          const Icon = activity.icon;
          return (
            <article className="activity spot" key={activity.id}>
              <div className="activity-media">
                <PhotoStack photos={activity.photos} />
                {activity.photos.length > 1 && (
                  <span className="activity-hint" aria-hidden="true">
                    <FaHandPointer />
                    Tap a photo to shuffle
                  </span>
                )}
              </div>

              <div className="activity-body" data-reveal style={{ "--d": 2 }}>
                <div className="activity-tags">
                  <span className="activity-tag">
                    <Icon className="activity-paddle" />
                    {activity.tag}
                    <span className="activity-ball" aria-hidden="true" />
                  </span>
                  <span className="activity-meta">{activity.meta}</span>
                </div>

                <h4 className="activity-title">{activity.title}</h4>

                {activity.text.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}

                <ul className="activity-highlights">
                  {activity.highlights.map((item, i) => (
                    <li key={item} style={{ "--i": i }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default Activities;
