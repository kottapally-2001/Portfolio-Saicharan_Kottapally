import React, { useCallback, useState } from "react";
import { FaStar } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import {
  LuChartNoAxesCombined,
  LuClipboardCheck,
  LuMaximize2,
  LuUserCheck,
} from "react-icons/lu";
import Lightbox from "./Lightbox";
import { prefersReducedMotion } from "../lib/motion";

const projects = [
  {
    title: "IntaGrit Technology Website",
    category: "Corporate Website",
    image: "/Intagrit.jpg",
    screen: true,
    featured: true,
    status: "Live",
    link: "https://intagrit.com",

    description:
      "Developed the official website for IntaGrit Technology, presenting their SAP, cybersecurity, integration, software development, AI and DevOps services. Built with Next.js and Tailwind CSS, with dedicated service pages, blog, careers and contact pages, animated sections, and a WhatsApp chat button for quick enquiries.",

    tech: ["Next.js", "React.js", "Tailwind CSS", "Responsive Design"],
  },

  {
    title: "BeeHR – IntaGrit HR Portal",
    category: "HR Management Portal",
    image: "/BeeHR.jpg",
    screen: true,
    site: "intagrit.beehr.in",
    featured: true,
    status: "Live",

    description:
      "Developed and customized BeeHR, IntaGrit's HR portal built with Django. Employees check in, track attendance and work hours, apply for leave, and see payroll, performance goals, assets, helpdesk tickets and reports from one self-service dashboard.",

    tech: ["Python", "Django", "Tailwind CSS", "jQuery"],
  },

  {
    title: "MIYO Health Platform",
    category: "Enterprise Healthcare Platform",
    image: "/MiyoHealth.jpg",
    screen: true,
    featured: true,
    status: "Production",
    link: "https://miyohealth.com",

    description:
      "Contributed as a Software Engineer at QTrams IT Solutions Pvt. Ltd. to the MIYO Health Platform, an enterprise healthcare solution serving therapists, schools, students, and administrators. Developed secure REST APIs with NestJS and PostgreSQL, optimized backend performance, implemented business modules, integrated Cube.js and AWS QuickSight analytics, and enhanced scalable healthcare workflows.",

    tech: [
      "React.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Cube.js",
      "AWS QuickSight",
      "REST APIs",
      "Prisma ORM",
      "Docker",
      "AWS",
    ],
  },
];

/* Learning projects, built and run locally */
const personalProjects = [
  {
    title: "AI Project Management Platform",
    category: "AI Collaboration",
    image: "/Ai Analytics.png",
    cover: {
      icon: LuClipboardCheck,
      from: "#8b5cf6",
      to: "#22d3ee",
      tags: ["RAG chatbot", "Semantic search", "Team tasks"],
    },
    status: "Local project",

    description:
      "Project management app with team collaboration, semantic document search and an AI chatbot using RAG with LangChain and Ollama.",

    tech: ["React.js", "Node.js", "MongoDB", "LangChain", "Ollama", "ChromaDB"],
  },

  {
    title: "Employee AI Analytics Dashboard",
    category: "Analytics Dashboard",
    image: "/Employee.png",
    cover: {
      icon: LuChartNoAxesCombined,
      from: "#6366f1",
      to: "#a855f7",
      tags: ["Gemini AI reports", "KPIs", "Role-based access"],
    },
    status: "Local project",

    description:
      "Employee analytics dashboard with JWT login, role-based access and Gemini AI generated reports.",

    tech: ["NestJS", "PostgreSQL", "JWT", "Gemini AI", "RBAC"],
  },

  {
    title: "Attendance Management System",
    category: "Web Application",
    image: "/Attendence.png",
    cover: {
      icon: LuUserCheck,
      from: "#f97316",
      to: "#f59e0b",
      tags: ["Mark attendance", "Reports", "Alerts"],
    },
    status: "Local project",

    description:
      "Attendance tracker for colleges with secure login, dashboards, reports and role-based access.",

    tech: ["React.js", "Node.js", "Express.js", "MySQL"],
  },
];

/* Gentle 3D tilt that follows the cursor */
const canTilt = () =>
  !prefersReducedMotion() &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function handleTilt(e) {
  if (!canTilt()) return;
  const card = e.currentTarget;
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  const max = card.classList.contains("featured") ? 2.5 : 5;
  card.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
  card.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
}

function resetTilt(e) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

function ProjectCard({
  project,
  number,
  compact = false,
  delay = 0,
  onOpenDiagram,
}) {
  const live = ["Production", "Live"].includes(project.status);
  const CoverIcon = project.cover?.icon;

  return (
    <article
      className={[
        "project-card",
        "spot",
        project.featured && "featured",
        project.screen && "has-screen",
        compact && "is-compact",
      ]
        .filter(Boolean)
        .join(" ")}
      data-reveal
      style={{ "--d": delay }}
      onPointerMove={handleTilt}
      onPointerLeave={resetTilt}
    >
      <div
        className={[
          "project-media",
          project.screen && "is-screen",
          project.cover && "is-cover",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {project.featured && (
          <div className="featured-badge">
            <FaStar />
            Featured
          </div>
        )}

        {project.cover ? (
          <button
            type="button"
            className="project-cover"
            style={{ "--c1": project.cover.from, "--c2": project.cover.to }}
            onClick={() => onOpenDiagram?.(project)}
            aria-label={`View the ${project.title} architecture diagram`}
          >
            <span className="project-cover-icon" aria-hidden="true">
              <CoverIcon />
            </span>
            <span className="project-cover-tags" aria-hidden="true">
              {project.cover.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </span>
            <span className="project-cover-hint" aria-hidden="true">
              <LuMaximize2 />
              Diagram
            </span>
          </button>
        ) : project.screen ? (
          <div className="project-window">
            <div className="project-window-bar" aria-hidden="true">
              <span className="project-window-dot" />
              <span className="project-window-dot" />
              <span className="project-window-dot" />
              <span className="project-window-url">
                {project.site ?? new URL(project.link).host}
              </span>
            </div>
            <img
              src={project.image}
              alt={`${project.title} home page`}
              className="project-image"
              loading="lazy"
              decoding="async"
            />
          </div>
        ) : (
          <img
            src={project.image}
            alt={project.title}
            className="project-image"
            loading="lazy"
            decoding="async"
          />
        )}
      </div>

      <div className="project-content">
        <div className="project-top">
          <span className="project-category">{project.category}</span>

          <span className={`project-status ${live ? "is-live" : ""}`}>
            {project.status}
          </span>
        </div>

        <h3>
          <span className="project-index">
            {String(number).padStart(2, "0")}
          </span>
          {project.title}
        </h3>

        <p>{project.description}</p>

        <div className="project-stack">
          {project.tech.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        {project.link && (
          <a
            className="project-link"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit the live ${project.title} (opens in a new tab)`}
          >
            Visit live site
            <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

function Projects() {
  const [diagram, setDiagram] = useState(null);
  const closeDiagram = useCallback(() => setDiagram(null), []);
  const openDiagram = useCallback(
    (project) =>
      setDiagram({
        src: project.image,
        alt: `Architecture diagram of the ${project.title}: application flow, tech stack and key features`,
        caption: `${project.title} · architecture`,
        wide: true,
      }),
    [],
  );

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">
            <span className="eyebrow-index">05</span>
            Work
          </span>
          <h2 className="section-title">
            Featured <em>Projects</em>
          </h2>
          <p className="section-subtitle">
            Production software I have built for companies, plus personal
            projects I made while learning new technologies.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              number={index + 1}
            />
          ))}
        </div>

        <div className="projects-subhead" data-reveal>
          <h3 className="projects-subtitle">
            Personal <em>Projects</em>
          </h3>
          <p>
            Learning projects I built and ran locally to try out new tools and
            ideas.
          </p>
        </div>

        <div className="projects-grid is-personal">
          {personalProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              number={projects.length + index + 1}
              compact
              delay={index}
              onOpenDiagram={openDiagram}
            />
          ))}
        </div>
      </div>

      {diagram && <Lightbox photo={diagram} onClose={closeDiagram} />}
    </section>
  );
}

export default Projects;
