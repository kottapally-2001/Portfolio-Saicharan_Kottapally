import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  FaUniversity,
  FaGraduationCap,
  FaCalendarAlt,
  FaCheckCircle,
  FaExpand,
} from "react-icons/fa";
import Lightbox from "./Lightbox";
import { prefersReducedMotion } from "../lib/motion";

import bcomBatch1 from "../assets/education/bcom-batch-1.webp";
import bcomBatch2 from "../assets/education/bcom-batch-2.webp";
import mcaBatch1 from "../assets/education/mca-batch-1.jpg";
import mcaBatch2 from "../assets/education/mca-batch-2.webp";

/* Oldest first, so the cards read left to right along the year rail */
const EDUCATION = [
  {
    level: "Undergraduate",
    icon: FaUniversity,
    degree: "Bachelor of Commerce (Computer Applications)",
    school: "IIMC Degree College",
    field: "B.Com · Computer Applications",
    dates: "May 2019 – Jul 2022",
    grade: 8.31,
    summary:
      "Completed a comprehensive program that integrated core commerce subjects with computer applications.",
    activities: [
      "Active participant in college tech fests and coding competitions",
      "Volunteered to organize workshops on MS Office and Tally ERP",
      "Inter-college paper presentations on finance and digital technology",
      "Cultural committee member, helping organize annual college events",
    ],
    photos: [
      {
        src: bcomBatch1,
        alt: "Group photo of the 2019–2022 batch in the IIMC Degree College courtyard",
        caption: "BCA 2019–2022",
        focus: "50% 58%",
      },
      {
        src: bcomBatch2,
        alt: "The 2019–2022 batch outdoors in matching class T-shirts",
        caption: "Batch of 2022",
        focus: "50% 62%",
      },
    ],
  },
  {
    level: "Postgraduate",
    icon: FaGraduationCap,
    degree: "Master of Computer Applications (MCA)",
    school: "Aurora's PG College",
    field: "Computer Programming · Specific Applications",
    dates: "Sep 2022 – Oct 2024",
    grade: 7.26,
    summary:
      "Built a strong foundation in computer science and programming, with hands-on full-stack development and database projects.",
    activities: [
      "Contributed to full-stack and database academic projects",
      "Attended workshops on Python, ML and Web Technologies",
      "Presented mini and major projects",
      "Secured a campus placement in a non-IT company",
    ],
    photos: [
      {
        src: mcaBatch1,
        alt: "SaiCharan taking a selfie with the MCA batch seated on the auditorium steps at Aurora's PG College",
        caption: "MCA 2022–2024",
        focus: "85% 45%",
      },
      {
        src: mcaBatch2,
        alt: "The MCA batch posing together in a college stairwell, photographed from above",
        caption: "Batch of 2024",
        focus: "50% 40%",
      },
    ],
  },
];

const YEARS = ["2019", "2022", "2024"];

/** Ring that fills to the grade and counts up when it scrolls into view. */
function GradeRing({ value, max = 10 }) {
  const ref = useRef(null);
  const gradientId = useId();
  const [shown, setShown] = useState(() =>
    prefersReducedMotion() ? value : 0
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1700;
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          setShown((1 - Math.pow(1 - p, 4)) * value);
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - shown / max);

  return (
    <div className="grade" ref={ref}>
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--amber)" }} />
            <stop offset="55%" style={{ stopColor: "var(--coral)" }} />
            <stop offset="100%" style={{ stopColor: "var(--violet)" }} />
          </linearGradient>
        </defs>
        <circle className="grade-track" cx="40" cy="40" r={radius} />
        <circle
          className="grade-fill"
          cx="40"
          cy="40"
          r={radius}
          stroke={`url(#${gradientId})`}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="grade-value" aria-hidden="true">
        <strong>{shown.toFixed(2)}</strong>
        <span>CGPA</span>
      </div>
      <span className="sr-only">
        CGPA {value} out of {max}
      </span>
    </div>
  );
}

function Education() {
  const [viewing, setViewing] = useState(null);
  const closeViewer = useCallback(() => setViewing(null), []);

  return (
    <section id="education" className="section education-section">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">
            <span className="eyebrow-index">03</span>
            Education
          </span>
          <h2 className="section-title">
            Academic <em>Background</em>
          </h2>
          <p className="section-subtitle">
            The degrees that built my foundation in programming, computer
            applications and business.
          </p>
        </div>

        <div className="edu-rail" data-reveal="fade" aria-hidden="true">
          <div className="edu-rail-line">
            <span className="edu-rail-fill" />
          </div>
          {YEARS.map((year, i) => (
            <span
              className="edu-rail-node"
              key={year}
              style={{
                "--pos": `${(i / (YEARS.length - 1)) * 100}%`,
                "--i": i,
              }}
            >
              <b />
              {year}
            </span>
          ))}
        </div>

        <div className="edu-grid">
          {EDUCATION.map((edu, i) => {
            const Icon = edu.icon;
            return (
              <article
                className="edu-card spot"
                key={edu.degree}
                data-reveal
                style={{ "--d": i + 1 }}
              >
                {edu.photos.length > 0 && (
                  <div className="edu-gallery">
                    {edu.photos.map((photo, j) => (
                      <button
                        key={photo.src}
                        type="button"
                        className="edu-shot"
                        style={{ "--i": j }}
                        onClick={() => setViewing(photo)}
                        aria-label={`View larger: ${photo.alt}`}
                      >
                        <img
                          src={photo.src}
                          alt=""
                          style={{ objectPosition: photo.focus }}
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="edu-shot-cap" aria-hidden="true">
                          <FaExpand />
                          {photo.caption}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                <div className="edu-top">
                  <span className="edu-icon">
                    <Icon />
                  </span>
                  <span className="edu-level">{edu.level}</span>
                  <span className="edu-dates">
                    <FaCalendarAlt />
                    {edu.dates}
                  </span>
                </div>

                <div className="edu-main">
                  <div className="edu-titles">
                    <h3 className="edu-degree">{edu.degree}</h3>
                    <p className="edu-school">{edu.school}</p>
                    <p className="edu-field">{edu.field}</p>
                  </div>
                  <GradeRing value={edu.grade} />
                </div>

                <p className="edu-summary">{edu.summary}</p>

                <div className="edu-activities">
                  <span className="edu-label">Activities &amp; societies</span>
                  <ul>
                    {edu.activities.map((item, j) => (
                      <li key={item} style={{ "--i": j }}>
                        <FaCheckCircle />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {viewing && <Lightbox photo={viewing} onClose={closeViewer} />}
    </section>
  );
}

export default Education;
