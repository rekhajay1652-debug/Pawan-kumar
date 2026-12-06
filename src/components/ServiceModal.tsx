import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import type { ServiceItem } from '../data/interiorsData';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestQuote: (projectType: string, serviceTitle: string) => void;
}

export function ServiceModal({
  service,
  onClose,
  onRequestQuote,
}: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#1a1a1a] border border-white/15 rounded-lg p-6 sm:p-8 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close specifications"
          className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center rounded-full bg-black/50 text-[#e5e2dc] border border-white/15 hover:border-[#d4af37] hover:text-[#d4af37] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div>
          <div className="flex items-center gap-2 text-xs text-[#d4af37] font-medium mb-1 tabular-nums">
            <span>{service.number} Discipline</span>
            <span aria-hidden="true">·</span>
            <span>{service.timeline}</span>
          </div>
          <h3
            id="service-modal-title"
            className="font-display text-3xl font-bold text-[#f3efe6]"
          >
            {service.title}
          </h3>
        </div>

        <p className="text-sm sm:text-base text-[#c9c5bd] leading-relaxed">
          {service.description}
        </p>

        <div className="pt-4 border-t border-white/10">
          <p className="text-xs font-semibold text-[#d4af37] mb-3">
            Standard Trade Specifications
          </p>
          <ul className="space-y-2.5 text-sm text-[#d6d2ca]">
            {service.specs.map((spec) => (
              <li key={spec} className="flex items-start gap-2.5">
                <span className="text-[#d4af37]" aria-hidden="true">
                  —
                </span>
                <span>{spec}</span>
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
            onClick={() => onRequestQuote(service.projectTypeOption, service.title)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#d4af37] text-[#121212] text-sm font-semibold hover:bg-[#c19b2e] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Request Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
