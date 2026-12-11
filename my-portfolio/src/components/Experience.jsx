import React, { useCallback, useEffect, useRef, useState } from "react";
import Activities from "./Activities";
import Lightbox from "./Lightbox";

import experience1 from "../assets/experience1.jpeg";
import experience2 from "../assets/experience2.jpeg";
import experience3 from "../assets/experience3.jpeg";
import teksAchiever from "../assets/experience4.jpeg";
import intagrit1 from "../assets/intagrit1.jpg";
import intagrit2 from "../assets/intagrit2.jpg";
import tejoma1 from "../assets/tejoma1.jpg";
import tejoma2 from "../assets/tejoma2.jpg";
import teksAward from "../assets/teks/teks-award.webp";
import teksBatch from "../assets/teks/teks-batch.webp";

import {
  FaBriefcase,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaCheckCircle,
} from "react-icons/fa";

function Experience() {
  const experiences = [
    {
      company: "IntaGrit Technology",
      role: "Software Engineer | Freelance",
      duration: "Oct 2026 - Present",
      location: "Hyderabad, India · Hybrid",
      description: [
        "Working as a freelance Software Engineer, providing technical support and technical assistance to IntaGrit's teams and clients.",
        "Troubleshooting and resolving application and system issues to keep day-to-day operations running smoothly.",
        "Assisting with software setup, configuration and technical queries.",
        "Documenting issues and fixes, and working with the team to improve reliability.",
      ],
      tech: ["Technical Support", "Technical Assistance", "Troubleshooting"],
      current: true,
      images: [
        {
          src: intagrit1,
          alt: "SaiCharan smiling in an office chair at IntaGrit Technology",
          position: "center 28%",
        },
        {
          src: intagrit2,
          alt: "Laptop on a desk at IntaGrit Technology showing an HR management web page with developer tools open",
          position: "center 80%",
        },
      ],
    },
    {
      company: "Tejoma Technologies Private Limited",
      role: "Software Engineer | Full Stack Developer",
      duration: "Aug 2026 - Present",
      location: "Hyderabad, India",
      description: [
        "Developed a full-stack company website showcasing Tejoma's services and business offerings.",
        "Built responsive frontend pages using React.js, JavaScript, HTML5, and CSS3.",
        "Developed backend functionality and REST APIs using Node.js and Express.js.",
        "Integrated frontend components with backend services and implemented application workflows.",
        "Performed debugging, testing, and code improvements to enhance application reliability and maintainability.",
      ],
      tech: [
        "AI / GenAI",
        "React.js",
        "JavaScript",
        "Node.js",
        "Express.js",
        "NestJS",
        "REST APIs",
        "PostgreSQL",
        "HTML5",
        "CSS3",
        "Git",
        "GitHub",
        "Docker",
        "AWS",
      ],
      current: true,
      images: [
        {
          src: tejoma1,
          alt: "SaiCharan smiling at a workstation at Tejoma Technologies",
          position: "center 15%",
        },
        {
          src: tejoma2,
          alt: "SaiCharan working on a laptop at Tejoma Technologies",
          position: "center 15%",
        },
      ],
    },
    {
      company: "QTrams IT Solutions Pvt. Ltd.",
      role: "Software Engineer | Full Stack Developer",
      duration: "Jul 2025 - Jul 2026",
      location: "Hyderabad, India",
      description: [
        "Contributed to the development and optimization of the MIYO Health Platform.",
        "Developed and optimized NestJS REST APIs, improving API performance by 25%.",
        "Built features for appointment scheduling, treatment management, and user administration.",
        "Optimized PostgreSQL queries and integrated React.js frontend components with backend services.",
        "Developed analytics dashboards using Cube.js and AWS QuickSight.",
        "Supported data migration, debugging, testing, and Agile development practices.",
      ],
      tech: [
        "React.js",
        "JavaScript",
        "Node.js",
        "Express.js",
        "NestJS",
        "PostgreSQL",
        "Cube.js",
        "AWS QuickSight",
        "Prisma",
        "MongoDB",
        "TypeScript",
        "LangChain",
        "Ollama",
        "ChromaDB",
        "Embeddings",
        "AI / GenAI",
        "Docker",
        "AWS",
        "REST APIs",
        "Git",
        "Agile",
      ],
      current: false,
      images: [
        { src: experience1, alt: "QTrams 1" },
        { src: experience2, alt: "QTrams 2" },
      ],
    },
    {
      company: "Infoz IT Solutions",
      role: "Full Stack Developer Intern",
      duration: "Apr 2025 - Jun 2025",
      location: "Hyderabad, India",
      description: [
        "Built responsive web applications using Python, Django, HTML, CSS, JavaScript, and Bootstrap.",
        "Developed REST APIs for authentication, CRUD operations, and business logic.",
        "Worked with MySQL databases, validation, debugging, and application testing.",
        "Used Git/GitHub and followed Agile development practices.",
      ],
      tech: [
        "Python",
        "Django",
        "HTML",
        "CSS",
        "JavaScript",
        "Bootstrap",
        "MySQL",
        "REST APIs",
        "Git",
      ],
      current: false,
      images: [
        { src: experience3, alt: "Infoz 1" },
      ],
    },
    {
      company: "Teks Academy",
      role: "Full Stack Python Developer Apprentice",
      duration: "Oct 2024 - Mar 2025",
      location: "Hyderabad, India · On-site",
      description: [
        "Completed hands-on Full Stack Python Development training at Teks Academy.",
        "Worked with Python, Django, HTML, CSS, JavaScript and SQL.",
        "Gained practical experience in building web applications end to end.",
      ],
      tech: ["Python", "Django", "HTML", "CSS", "JavaScript", "SQL"],
      current: false,
      images: [
        {
          src: teksAchiever,
          alt: "SaiCharan holding a Teks Academy Outstanding Achievers trophy",
          position: "center 45%",
        },
        {
          src: teksAward,
          alt: "SaiCharan being presented with a memento on stage at Teks Academy",
          position: "center 30%",
        },
        {
          src: teksBatch,
          alt: "SaiCharan with the Teks Academy batch and trainer on stage",
          position: "0% 50%",
        },
      ],
    },
  ];

  const timelineRef = useRef(null);
  const [viewing, setViewing] = useState(null);
  const closeViewer = useCallback(() => setViewing(null), []);

  /* Gold line fills as you scroll through the timeline */
  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const anchor = window.innerHeight * 0.55;
      const progress = Math.min(Math.max((anchor - rect.top) / rect.height, 0), 1);
      el.style.setProperty("--progress", progress.toFixed(4));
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
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">
            <span className="eyebrow-index">02</span>
            Experience
          </span>
          <h2 className="section-title">
            Professional <em>Experience</em>
          </h2>
          <p className="section-subtitle">
            Building scalable enterprise software, cloud applications and
            AI-powered solutions with modern technologies.
          </p>
        </div>

        <div className="timeline" ref={timelineRef}>
          <div className="timeline-track" aria-hidden="true">
            <div className="timeline-fill" />
          </div>

          {experiences.map((exp) => (
            <article className="timeline-item" key={exp.company} data-reveal>
              <div className="timeline-node" aria-hidden="true">
                <FaBriefcase />
              </div>

              <div
                className={`experience-layout ${
                  exp.images.length ? "" : "no-images"
                } ${exp.images.length > 2 ? "many-images" : ""}`}
              >
                {/* Left Side */}
                <div className="experience-card spot">
                  <div className="experience-top">
                    <div>
                      <span className="experience-company">{exp.company}</span>
                      <h3>{exp.role}</h3>
                    </div>

                    {exp.current && (
                      <span className="current-badge">
                        <span className="pulse-dot" />
                        Current
                      </span>
                    )}
                  </div>

                  <div className="experience-meta">
                    <span>
                      <FaCalendarAlt />
                      {exp.duration}
                    </span>

                    <span>
                      <FaMapMarkerAlt />
                      {exp.location}
                    </span>
                  </div>

                  <ul className="experience-list">
                    {exp.description.map((item, i) => (
                      <li key={i}>
                        <FaCheckCircle />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="experience-tech">
                    {exp.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                {/* Right Side Images */}
                {exp.images.length > 0 && (
                  <div
                    className={`experience-images ${
                      exp.images.length > 2 ? "is-grid" : ""
                    }`}
                    data-count={exp.images.length}
                  >
                    {exp.images.map((img, i) => (
                      <figure
                        key={img.alt}
                        data-reveal="clip"
                        style={{ "--d": i + 1 }}
                      >
                        <button
                          type="button"
                          className="experience-photo"
                          aria-label={`View larger: ${img.alt}`}
                          onClick={() =>
                            setViewing({ src: img.src, alt: img.alt })
                          }
                        >
                          <img
                            src={img.src}
                            alt=""
                            style={
                              img.position
                                ? { objectPosition: img.position }
                                : undefined
                            }
                            loading="lazy"
                            decoding="async"
                          />
                        </button>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <Activities />

        {viewing && <Lightbox photo={viewing} onClose={closeViewer} />}
      </div>
    </section>
  );
}

export default Experience;
