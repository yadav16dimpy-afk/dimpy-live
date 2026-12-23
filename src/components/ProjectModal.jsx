import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";

export function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const previous = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="projectTitle" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={"modal-card"}>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="round-btn absolute right-5 top-5">
          <X className="h-5 w-5" />
        </button>
        <p className="pr-16 text-sm font-semibold opacity-75">{project.role} · {project.date}</p>
        <h3 id="projectTitle" className="mt-3 pr-12 display-type text-4xl sm:text-5xl">{project.title}</h3>
        <ul className="mt-8 space-y-4 text-lg leading-snug">
          {project.points.map((pt) => <li key={pt}>{pt}</li>)}
        </ul>
        {project.link && (
          <a className="project-link mt-8" href={project.link.href} target="_blank" rel="noreferrer">{project.link.label} &#8599;</a>
        )}
      </div>
    </div>
  );
}
