import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import {
  CONTACT_DETAILS,
  HERO_IMAGE,
  PAINT_SWATCHES,
  PORTFOLIO_PROJECTS,
  SERVICES,
  STATS,
  STUDIO_IMAGE,
  type PortfolioProject,
  type SectionId,
  type ServiceItem,
} from './data/interiorsData';
import { Header } from './components/Header';
import { BrandLogo } from './components/BrandLogo';
import { ResilientImage } from './components/ResilientImage';
import { ProjectModal } from './components/ProjectModal';
import { ServiceModal } from './components/ServiceModal';

type PortfolioFilter = 'All' | 'Corporate' | 'Bank Interior' | 'Workspace';

interface InquiryFormState {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  details: string;
}

interface InquiryErrors {
  name?: string;
  email?: string;
  phone?: string;
  details?: string;
}

const FLOORING_TILES = [
  { code: 'T-01', name: 'Travertine', bg: 'linear-gradient(135deg, #d7cfc2 0%, #b8ae9c 100%)', light: true },
  { code: 'G-02', name: 'Nero Stone', bg: 'linear-gradient(135deg, #2b2b2b 0%, #171717 100%)', light: false },
  { code: 'O-03', name: 'Teak Wood', bg: 'linear-gradient(135deg, #7c5838 0%, #583c23 100%)', light: false },
  { code: 'B-04', name: 'Brass Trim', bg: 'linear-gradient(135deg, #d4af37 0%, #9f7e1c 100%)', light: true },
];

export default function App() {
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const [formState, setFormState] = useState<InquiryFormState>({
    name: '',
    email: '',
    phone: '',
    projectType: 'Bank Interior',
    details: '',
  });
  const [formErrors, setFormErrors] = useState<InquiryErrors>({});
  const [submittedInquiry, setSubmittedInquiry] = useState<InquiryFormState | null>(null);

  const scrollToSection = (sectionId: SectionId) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestQuote = (projectType: string, referenceNote?: string) => {
    setSelectedProject(null);
    setSelectedService(null);
    setSubmittedInquiry(null);
    setFormState((prev) => ({
      ...prev,
      projectType,
      details: referenceNote
        ? `Interested in specifications / scope for: ${referenceNote}. `
        : prev.details,
    }));
    scrollToSection('contact');
  };

  const validateForm = (data: InquiryFormState): InquiryErrors => {
    const errors: InquiryErrors = {};
    if (data.name.trim().length < 2) {
      errors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (data.phone.trim()) {
      const digits = data.phone.replace(/\D/g, '');
      if (digits.length < 10) {
        errors.phone = 'Please enter a valid 10-digit phone number.';
      }
    }
    if (data.details.trim().length < 10) {
      errors.details = 'Please describe your project (at least 10 characters).';
    }
    return errors;
  };

  const handleSubmitInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validateForm(formState);
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmittedInquiry({ ...formState });
  };

  const filteredProjects =
    portfolioFilter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === portfolioFilter);

  const mailtoInquiryHref = submittedInquiry
    ? `mailto:${CONTACT_DETAILS.email}?subject=${encodeURIComponent(
        `Project Inquiry: ${submittedInquiry.projectType} - ${submittedInquiry.name}`
      )}&body=${encodeURIComponent(
        `Name: ${submittedInquiry.name}\nEmail: ${submittedInquiry.email}\nPhone: ${
          submittedInquiry.phone || 'Not provided'
        }\nProject Type: ${submittedInquiry.projectType}\n\nProject Details:\n${
          submittedInquiry.details
        }`
      )}`
    : '#';

  return (
    <div className="min-h-screen flex flex-col bg-[#0e0e0e] text-[#e5e2dc]">
      <Header onNavigate={scrollToSection} />

      <main className="flex-1 pt-16">
        {/* ==================== HERO SECTION ==================== */}
        <section id="home" className="relative overflow-hidden border-b border-white/10">
          <div className="relative min-h-[540px] sm:min-h-[620px] flex items-center justify-center">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Luxury commercial interior lobby with walnut panelling and coffered warm lighting"
              fallbackTitle="Shree Shyam Designing Interiors"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/75 to-[#0e0e0e]"
            />

            <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-20 text-center">
              <p className="text-xs sm:text-sm font-medium text-[#d4af37] mb-4 max-w-md mx-auto leading-relaxed">
                Shree Shyam Designing Interiors · Turnkey Commercial Fit-Outs
              </p>
              <h1
                className="font-display font-bold text-[#d4af37] leading-[1.06] mb-6 mx-auto max-w-3xl"
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4.35rem)',
                  textWrap: 'balance',
                }}
              >
                Transforming Commercial Spaces
              </h1>
              <p className="text-base sm:text-lg text-[#e5e2dc] max-w-2xl mx-auto mb-9 leading-relaxed">
                Premium Interior Designing & Turnkey Fit-Outs — architectural paint finishes,
                custom plywood panelling, acoustic false ceilings, and commercial flooring.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#d4af37] text-[#121212] text-sm sm:text-base font-semibold hover:bg-[#c19b2e] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('portfolio')}
                  className="px-6 py-3 rounded border border-white/35 text-[#f3efe6] text-sm sm:text-base font-semibold hover:bg-white hover:text-[#121212] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  View Portfolio
                </button>
              </div>
            </div>
          </div>

          {/* 4-Column Practice Stats Strip */}
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 border-t border-white/10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#d4af37] tabular-nums mb-1.5">
                    {stat.value}
                  </p>
                  <p className="text-sm font-semibold text-[#f3efe6] mb-1">
                    {stat.label}
                  </p>
                  <p className="text-xs text-[#9c978d] leading-relaxed max-w-[220px] mx-auto">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== SERVICES SECTION ==================== */}
        <section
          id="services"
          className="scroll-mt-16 max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24"
        >
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold text-[#d4af37] mb-2">
              Core Trade Capabilities
            </p>
            <h2
              className="font-display text-4xl sm:text-5xl font-bold text-[#d4af37] mb-4"
              style={{ textWrap: 'balance' }}
            >
              Our Services
            </h2>
            <p className="text-sm sm:text-base text-[#b7b2a8] leading-relaxed">
              Dedicated in-house execution teams across every commercial finishing trade,
              delivered on a locked schedule.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col bg-[#161616] border border-white/10 rounded-lg overflow-hidden hover:border-[#d4af37]/60 transition-colors duration-200"
              >
                {/* Top visual showcase */}
                {service.visualType === 'swatches' && (
                  <div className="p-4 pb-0">
                    <div className="bg-[#121212] border border-white/10 rounded-md p-3.5 grid grid-cols-4 gap-2.5 h-52">
                      {PAINT_SWATCHES.map((swatch) => (
                        <div
                          key={swatch.code}
                          style={{ backgroundColor: swatch.hex }}
                          className="rounded-sm flex flex-col justify-end p-2 border border-white/10"
                        >
                          <span
                            className={`text-[11px] font-medium tabular-nums ${
                              swatch.darkText ? 'text-[#161616]' : 'text-[#e5e2dc]'
                            }`}
                          >
                            {swatch.code}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {service.visualType === 'flooring-tiles' && (
                  <div className="p-4 pb-0">
                    <div className="bg-[#121212] border border-white/10 rounded-md p-3.5 grid grid-cols-4 gap-2.5 h-52">
                      {FLOORING_TILES.map((tile) => (
                        <div
                          key={tile.code}
                          style={{ background: tile.bg }}
                          className="rounded-sm flex flex-col justify-end p-2 border border-white/10"
                        >
                          <span
                            className={`text-[11px] font-medium tabular-nums ${
                              tile.light ? 'text-[#161616]' : 'text-[#f3efe6]'
                            }`}
                          >
                            {tile.code}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {service.visualType === 'photo' && service.image && (
                  <div className="aspect-[16/10] bg-[#121212] overflow-hidden">
                    <ResilientImage
                      src={service.image}
                      alt={service.title}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Card Body */}
                <div className="flex-1 flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-4 text-xs mb-3">
                      <span className="text-[#d4af37] font-semibold tabular-nums shrink-0">
                        {service.number} Discipline
                      </span>
                      <span className="text-[#9c978d] text-right tabular-nums">
                        {service.timeline}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#d4af37] mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#c9c5bd] leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f3efe6] hover:text-[#d4af37] transition-colors cursor-pointer self-start"
                  >
                    <span>Explore specifications</span>
                    <ArrowUpRight className="w-4 h-4 text-[#d4af37]" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ==================== PORTFOLIO SECTION ==================== */}
        <section
          id="portfolio"
          className="scroll-mt-16 border-t border-white/10 bg-[#111111]"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-xl">
                <p className="text-xs font-semibold text-[#d4af37] mb-2">
                  Selected Work
                </p>
                <h2
                  className="font-display text-4xl sm:text-5xl font-bold text-[#d4af37] mb-3"
                  style={{ textWrap: 'balance' }}
                >
                  Commercial Portfolio
                </h2>
                <p className="text-sm sm:text-base text-[#b7b2a8]">
                  Recent corporate offices, bank branches, and turnkey commercial workspaces.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#181818] border border-white/10 rounded-lg self-start"
              >
                {(['All', 'Corporate', 'Bank Interior', 'Workspace'] as PortfolioFilter[]).map(
                  (category) => {
                    const active = portfolioFilter === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setPortfolioFilter(category)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#d4af37] text-[#121212] font-semibold'
                            : 'text-[#c9c5bd] hover:text-white'
                        }`}
                      >
                        {category === 'All' ? 'All Projects' : category}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group flex flex-col bg-[#171717] border border-white/10 rounded-lg overflow-hidden hover:border-[#d4af37]/70 transition-colors duration-200 cursor-pointer"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#121212]">
                    <ResilientImage
                      src={project.image}
                      alt={`${project.title} in ${project.city}`}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#9c978d] mb-2.5 tabular-nums">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.city}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.area}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#d4af37] mb-3 leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#c9c5bd] leading-relaxed mb-6">
                        {project.outcome}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4 text-xs">
                      <span className="text-[#9c978d] tabular-nums">
                        Handover in {project.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#f3efe6] group-hover:text-[#d4af37] transition-colors whitespace-nowrap">
                        <span>Inspect Project</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#d4af37]" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== ABOUT SECTION ==================== */}
        <section
          id="about"
          className="scroll-mt-16 border-t border-white/10 max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24"
        >
          <div className="grid lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#d4af37] mb-2">
                  Our Practice
                </p>
                <h2
                  className="font-display text-4xl sm:text-5xl font-bold text-[#d4af37] mb-6"
                  style={{ textWrap: 'balance' }}
                >
                  About Shree Shyam
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#c9c5bd] leading-relaxed">
                  <p>
                    <strong className="text-[#f3efe6] font-semibold">
                      Shree Shyam Designing Interiors
                    </strong>{' '}
                    is a commercial interior design and turnkey contracting firm led by{' '}
                    <strong className="text-[#f3efe6] font-semibold">
                      {CONTACT_DETAILS.contactPerson}
                    </strong>
                    , specializing in transforming corporate workspaces, bank branches, and
                    commercial buildings into enduring, functional environments.
                  </p>
                  <p>
                    Our work rests on{' '}
                    <strong className="text-[#f3efe6] font-semibold">
                      Quality Materials, On-Time Delivery, and Experienced Craftsmanship
                    </strong>
                    . Clients work with a single accountable team from initial site audit to
                    final handover.
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
                <div>
                  <p className="text-xs font-semibold text-[#d4af37] tabular-nums mb-1">
                    01. Site Audit
                  </p>
                  <p className="text-xs text-[#9c978d] leading-relaxed">
                    Accurate measurement, MEP assessment, and clear cost estimates.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#d4af37] tabular-nums mb-1">
                    02. Material Sign-Off
                  </p>
                  <p className="text-xs text-[#9c978d] leading-relaxed">
                    Approved plywood, veneer, paint, and stone sample boards.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#d4af37] tabular-nums mb-1">
                    03. Turnkey Handover
                  </p>
                  <p className="text-xs text-[#9c978d] leading-relaxed">
                    Supervised on-site execution delivered on the committed date.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-lg overflow-hidden border border-white/10 bg-[#161616]">
                <ResilientImage
                  src={STUDIO_IMAGE}
                  alt="Shree Shyam Designing Interiors team reviewing commercial blueprints and material swatches"
                  fallbackTitle="Shree Shyam Design Studio"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ==================== CONTACT SECTION ==================== */}
        <section
          id="contact"
          className="scroll-mt-16 border-t border-white/10 bg-[#111111]"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold text-[#d4af37] mb-2">
                Start a Project
              </p>
              <h2
                className="font-display text-4xl sm:text-5xl font-bold text-[#d4af37] mb-3"
                style={{ textWrap: 'balance' }}
              >
                Get in Touch
              </h2>
              <p className="text-sm sm:text-base text-[#b7b2a8]">
                Share your commercial site requirements below or reach out directly by phone
                or email.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Contact Information */}
              <div className="lg:col-span-5 bg-[#171717] border border-white/10 rounded-lg p-7 sm:p-8 space-y-6">
                <h3 className="font-display text-3xl font-bold text-[#f3efe6]">
                  Contact Information
                </h3>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <User className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#d4af37] mb-0.5">
                        Contact Person
                      </p>
                      <p className="text-[#c9c5bd]">{CONTACT_DETAILS.contactPerson}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#d4af37] mb-0.5">Phone</p>
                      <a
                        href={CONTACT_DETAILS.phoneHref}
                        className="text-[#c9c5bd] hover:text-white transition-colors tabular-nums"
                      >
                        {CONTACT_DETAILS.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#d4af37] mb-0.5">Email</p>
                      <a
                        href={`mailto:${CONTACT_DETAILS.email}`}
                        className="text-[#c9c5bd] hover:text-white transition-colors break-all"
                      >
                        {CONTACT_DETAILS.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#d4af37] mb-0.5">Address</p>
                      <p className="text-[#c9c5bd]">{CONTACT_DETAILS.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#d4af37] mb-0.5">
                        Working Hours
                      </p>
                      <p className="text-[#c9c5bd]">{CONTACT_DETAILS.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inquiry Form */}
              <div className="lg:col-span-7 bg-[#171717] border border-white/10 rounded-lg p-7 sm:p-8">
                {submittedInquiry ? (
                  <div className="py-4 space-y-6">
                    <div className="flex items-start gap-3 text-[#d4af37]">
                      <CheckCircle2 className="w-7 h-7 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-display text-3xl font-bold text-[#f3efe6]">
                          Inquiry Recorded
                        </h3>
                        <p className="text-sm text-[#c9c5bd] mt-1">
                          Thank you, {submittedInquiry.name}. Your project inquiry for{' '}
                          {CONTACT_DETAILS.contactPerson} is ready.
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#121212] border border-white/10 rounded-lg p-5 space-y-2 text-sm">
                      <p>
                        <span className="text-[#9c978d]">Project Type:</span>{' '}
                        <span className="text-[#f3efe6] font-medium">
                          {submittedInquiry.projectType}
                        </span>
                      </p>
                      <p>
                        <span className="text-[#9c978d]">Email:</span>{' '}
                        <span className="text-[#f3efe6]">{submittedInquiry.email}</span>
                      </p>
                      {submittedInquiry.phone && (
                        <p>
                          <span className="text-[#9c978d]">Phone:</span>{' '}
                          <span className="text-[#f3efe6] tabular-nums">
                            {submittedInquiry.phone}
                          </span>
                        </p>
                      )}
                      <p className="pt-2 text-[#c9c5bd]">{submittedInquiry.details}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={mailtoInquiryHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#d4af37] text-[#121212] text-sm font-semibold hover:bg-[#c19b2e] transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Send via Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedInquiry(null);
                          setFormState({
                            name: '',
                            email: '',
                            phone: '',
                            projectType: 'Bank Interior',
                            details: '',
                          });
                        }}
                        className="px-4 py-2.5 rounded border border-white/20 text-sm text-[#e5e2dc] hover:border-[#d4af37] transition-colors cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitInquiry} noValidate className="space-y-5">
                    <h3 className="font-display text-3xl font-bold text-[#f3efe6] mb-2">
                      Send an Inquiry
                    </h3>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-xs font-semibold text-[#d4af37] mb-2"
                        >
                          Full Name
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="Enter your name"
                          className="w-full px-4 py-3 rounded bg-[#121212] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#d4af37]"
                        />
                        {formErrors.name && (
                          <p className="mt-1.5 text-xs text-rose-400">{formErrors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-xs font-semibold text-[#d4af37] mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="Enter your email"
                          className="w-full px-4 py-3 rounded bg-[#121212] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#d4af37]"
                        />
                        {formErrors.email && (
                          <p className="mt-1.5 text-xs text-rose-400">{formErrors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="inquiry-phone"
                          className="block text-xs font-semibold text-[#d4af37] mb-2"
                        >
                          Phone Number
                        </label>
                        <input
                          id="inquiry-phone"
                          type="tel"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, phone: e.target.value }))
                          }
                          placeholder="Enter your phone number"
                          className="w-full px-4 py-3 rounded bg-[#121212] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#d4af37] tabular-nums"
                        />
                        {formErrors.phone && (
                          <p className="mt-1.5 text-xs text-rose-400">{formErrors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-type"
                          className="block text-xs font-semibold text-[#d4af37] mb-2"
                        >
                          Project Type
                        </label>
                        <select
                          id="inquiry-type"
                          value={formState.projectType}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              projectType: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-3 rounded bg-[#121212] border border-white/15 text-sm text-white focus:outline-none focus:border-[#d4af37]"
                        >
                          <option value="Bank Interior">Bank Interior</option>
                          <option value="Office Fit-out">Office Fit-out</option>
                          <option value="Commercial Building">Commercial Building</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-details"
                        className="block text-xs font-semibold text-[#d4af37] mb-2"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="inquiry-details"
                        rows={4}
                        required
                        value={formState.details}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, details: e.target.value }))
                        }
                        placeholder="Tell us about your site location, approximate sq ft area, and timeline..."
                        className="w-full px-4 py-3 rounded bg-[#121212] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#d4af37]"
                      />
                      {formErrors.details && (
                        <p className="mt-1.5 text-xs text-rose-400">{formErrors.details}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded bg-[#d4af37] text-[#121212] text-sm font-semibold hover:bg-[#c19b2e] transition-colors cursor-pointer"
                    >
                      Submit Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-[#0a0a0a] border-t border-white/10 py-14 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo variant="full" />
            <p className="text-sm text-[#9c978d] leading-relaxed max-w-sm">
              Commercial Turnkey Fit-Outs. Precision paint work, bespoke plywood panelling,
              acoustic false ceilings, and architectural flooring.
            </p>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-2.5 text-sm">
            <h3 className="font-display text-2xl font-bold text-[#d4af37] mb-3">
              Contact
            </h3>
            <p className="text-[#c9c5bd]">
              <span className="text-[#9c978d]">Contact Person:</span>{' '}
              {CONTACT_DETAILS.contactPerson}
            </p>
            <p className="text-[#c9c5bd] break-all">
              <span className="text-[#9c978d]">Email:</span>{' '}
              <a
                href={`mailto:${CONTACT_DETAILS.email}`}
                className="hover:text-white transition-colors"
              >
                {CONTACT_DETAILS.email}
              </a>
            </p>
            <p className="text-[#c9c5bd] tabular-nums">
              <span className="text-[#9c978d]">Phone:</span>{' '}
              <a
                href={CONTACT_DETAILS.phoneHref}
                className="hover:text-white transition-colors"
              >
                {CONTACT_DETAILS.phone}
              </a>
            </p>
            <p className="text-[#c9c5bd]">
              <span className="text-[#9c978d]">Address:</span>{' '}
              {CONTACT_DETAILS.address}
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-2.5 text-sm">
            <h3 className="font-display text-2xl font-bold text-[#d4af37] mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-[#b7b2a8]">
              {(['services', 'portfolio', 'about', 'contact'] as SectionId[]).map(
                (section) => (
                  <li key={section}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(section)}
                      className="capitalize hover:text-[#d4af37] transition-colors cursor-pointer"
                    >
                      {section}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-6 text-xs text-[#6f6b63] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            © {new Date().getFullYear()} Shree Shyam Designing Interiors. All Rights
            Reserved.
          </p>
          <p>{CONTACT_DETAILS.address}</p>
        </div>
      </footer>

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestQuote={handleRequestQuote}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={handleRequestQuote}
      />
    </div>
  );
}
