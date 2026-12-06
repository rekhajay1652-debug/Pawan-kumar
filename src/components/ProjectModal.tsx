import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import type { PortfolioProject } from '../data/interiorsData';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onRequestQuote: (projectType: string, projectTitle: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onRequestQuote,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#1a1a1a] border border-white/15 rounded-lg overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 w-10 h-10 inline-flex items-center justify-center rounded-full bg-black/70 text-[#e5e2dc] border border-white/20 hover:border-[#d4af37] hover:text-[#d4af37] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/10] w-full bg-[#121212] overflow-hidden">
          <ResilientImage
            src={project.image}
            alt={`${project.title} in ${project.city}`}
            fallbackTitle={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#d4af37] font-medium mb-1">
              <span>{project.city}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.area}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.duration}</span>
            </div>
            <h3
              id="project-modal-title"
              className="font-display text-3xl font-bold text-[#e5e2dc]"
            >
              {project.title}
            </h3>
          </div>

          <p className="text-sm sm:text-base text-[#c9c5bd] leading-relaxed">
            {project.outcome}
          </p>

          <div className="pt-4 border-t border-white/10">
            <p className="text-xs font-semibold text-[#d4af37] mb-3">
              Key Deliverables
            </p>
            <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-[#d6d2ca]">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#d4af37] mt-0.5" aria-hidden="true">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-[#c9c5bd] hover:text-white transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                const mappedType =
                  project.category === 'Bank Interior'
                    ? 'Bank Interior'
                    : project.category === 'Corporate'
                      ? 'Office Fit-out'
                      : 'Commercial Building';
                onRequestQuote(mappedType, `${project.title} (${project.city})`);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#d4af37] text-[#121212] text-sm font-semibold hover:bg-[#c19b2e] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Request Similar Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
