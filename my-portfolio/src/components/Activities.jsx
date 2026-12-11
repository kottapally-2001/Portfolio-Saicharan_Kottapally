import React, { useEffect, useRef, useState } from "react";
import {
  FaTableTennis,
  FaHandPointer,
  FaGift,
  FaStar,
  FaChalkboardTeacher,
} from "react-icons/fa";
import { prefersReducedMotion } from "../lib/motion";

import tableTennis1 from "../assets/activities/table-tennis-1.jpg";
import tableTennis2 from "../assets/activities/table-tennis-2.jpg";
import teamCelebration1 from "../assets/activities/team-celebration-1.jpg";
import teamCelebration2 from "../assets/activities/team-celebration-2.jpg";
import qtramsFestive1 from "../assets/activities/qtrams-festive-1.jpg";
import qtramsFestive2 from "../assets/activities/qtrams-festive-2.jpg";
import teksSession1 from "../assets/activities/teks-session-1.jpg";
import teksSession2 from "../assets/activities/teks-session-2.jpg";
import teksSession3 from "../assets/activities/teks-session-3.jpg";
import teksSession4 from "../assets/activities/teks-session-4.jpg";

/* Add another activity by adding an object here: 1–4 photos each. */
const ACTIVITIES = [
  {
    id: "table-tennis",
    tag: "Table Tennis",
    icon: FaTableTennis,
    iconMotion: "rally",
    meta: "Office breaks · Hyderabad",
    title: "Rallies between releases",
    text: [
      "Quick rallies between coding sessions clear my head and bring the team together.",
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
  {
    id: "team-celebration",
    tag: "Team Celebrations",
    icon: FaGift,
    iconMotion: "wiggle",
    meta: "QTrams IT Solutions · Hyderabad",
    title: "Little wins, shared",
    text: [
      "Gifts, chocolate and plenty of laughs with my QTrams teammates.",
    ],
    highlights: ["Team spirit", "Celebrations", "Good company"],
    photos: [
      {
        src: teamCelebration1,
        alt: "SaiCharan smiling with two colleagues at the QTrams office, holding a wrapped gift and a chocolate bar",
      },
      {
        src: teamCelebration2,
        alt: "SaiCharan laughing as two colleagues hand over a wrapped gift and a chocolate bar",
      },
    ],
  },
  {
    id: "qtrams-festive",
    tag: "Festive Days",
    icon: FaStar,
    iconMotion: "wiggle",
    meta: "QTrams IT Solutions · Hyderabad",
    title: "Festive days, one team",
    text: [
      "Traditional outfits, team outings and the whole QTrams team in one frame.",
    ],
    highlights: ["Festive spirit", "Team outings", "Shared traditions"],
    /* group shots: wide cards keep everyone in frame */
    landscape: true,
    photos: [
      {
        src: qtramsFestive1,
        alt: "SaiCharan with QTrams teammates in traditional outfits at a team outing",
      },
      {
        src: qtramsFestive2,
        alt: "The QTrams team in traditional outfits, gathered for a festive group photo at the office",
      },
    ],
  },
  {
    id: "teks-sessions",
    tag: "Presentations",
    icon: FaChalkboardTeacher,
    iconMotion: "wiggle",
    meta: "Teks Academy · Hyderabad",
    title: "Learning by teaching",
    text: [
      "Presenting topics like Python data types to my batch at Teks Academy.",
    ],
    highlights: ["Public speaking", "Python", "Clear explanations"],
    photos: [
      {
        src: teksSession1,
        alt: "SaiCharan presenting a slide on Python data types at Teks Academy",
        position: "60% center",
      },
      {
        src: teksSession2,
        alt: "SaiCharan speaking to the class at the front of a Teks Academy classroom",
        position: "55% 30%",
      },
      {
        src: teksSession3,
        alt: "SaiCharan setting up slides on a laptop connected to the classroom projector",
        position: "40% 35%",
      },
      {
        src: teksSession4,
        alt: "SaiCharan at the front desk of a Teks Academy classroom, looking at his laptop",
        position: "center 35%",
      },
    ],
  },
];

/* Where each photo sits in the fanned stack, front first. */
const SLOTS = [
  { x: -17, y: 5, r: -5, depth: 26 },
  { x: 17, y: -5, r: 6, depth: -16 },
  { x: 2, y: -13, r: 2, depth: -30 },
  { x: 26, y: 8, r: 11, depth: -40 },
];

function PhotoStack({ photos, landscape = false }) {
  const [front, setFront] = useState(0);
  const count = photos.length;

  return (
    <div
      className={`activity-stack ${landscape ? "is-landscape" : ""}`}
      data-reveal="stack"
    >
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
            <img
              src={photo.src}
              alt=""
              style={
                photo.position ? { objectPosition: photo.position } : undefined
              }
              loading="lazy"
              decoding="async"
            />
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
                <PhotoStack
                  photos={activity.photos}
                  landscape={activity.landscape}
                />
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
                    <Icon
                      className={
                        activity.iconMotion === "rally"
                          ? "activity-paddle"
                          : "activity-wiggle"
                      }
                    />
                    {activity.tag}
                    {activity.iconMotion === "rally" && (
                      <span className="activity-ball" aria-hidden="true" />
                    )}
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
