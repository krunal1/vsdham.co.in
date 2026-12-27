import {
  Ambulance,
  ArrowLeft,
  Award,
  Bird,
  BookOpen,
  Building2,
  GraduationCap,
  HeartHandshake,
  Home,
  Phone,
  Shirt,
  Smartphone,
  Sparkles,
  Sun,
  Users,
  Utensils,
} from 'lucide-react';
import { PillarIconKey, ProgramDetail, PROGRAMS, ProgramSlug } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface ProgramDetailViewProps {
  program: ProgramDetail;
  onBackHome: () => void;
  onSelectProgram: (slug: ProgramSlug) => void;
  onOpenDonate: (defaultCause?: string) => void;
  onOpenInquiry: (topic?: string) => void;
}

function SupportIcon({ icon, className }: { icon: PillarIconKey; className?: string }) {
  switch (icon) {
    case 'utensils':
      return <Utensils className={className} aria-hidden="true" />;
    case 'book-open':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'shirt':
      return <Shirt className={className} aria-hidden="true" />;
    case 'home':
      return <Home className={className} aria-hidden="true" />;
    case 'ambulance':
      return <Ambulance className={className} aria-hidden="true" />;
    case 'heart-handshake':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'bird':
      return <Bird className={className} aria-hidden="true" />;
    case 'graduation-cap':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'award':
      return <Award className={className} aria-hidden="true" />;
    case 'sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
  }
}

export function ProgramDetailView({
  program,
  onBackHome,
  onSelectProgram,
  onOpenDonate,
  onOpenInquiry,
}: ProgramDetailViewProps) {
  const otherPrograms = PROGRAMS.filter((item) => item.slug !== program.slug);

  return (
    <main className="flex-1">
      {/* Contextual Breadcrumb & Activity Hero */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant py-gutter-lg md:py-section-sm px-gutter-md md:px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-md md:gap-gutter-lg">
          {/* Desktop Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="hidden md:flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant"
          >
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-light-primary inline-flex items-center gap-gutter-xs cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Home</span>
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-light-primary cursor-pointer"
            >
              Programs
            </button>
            <span>/</span>
            <span className="text-light-on-surface">{program.shortTitle}</span>
          </nav>

          {/* Split Hero on Desktop / Vertical Stack on Mobile */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-xl items-center">
            <div className="md:col-span-6 flex flex-col gap-gutter-md">
              <span className="inline-flex items-center px-2.5 md:px-3 py-1 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm md:text-label-md self-start whitespace-nowrap">
                {program.detailBadge}
              </span>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance font-bold">
                {program.heroTitle}
              </h1>

              <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                <span className="hidden md:inline">{program.heroDescription}</span>
                <span className="md:hidden">{program.mobileHeroDescription}</span>
              </p>

              {/* Desktop CTAs */}
              <div className="hidden md:flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onOpenDonate(program.shortTitle)}
                  className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3 rounded-md font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  <GraduationCap className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>{program.heroCtaLabel}</span>
                </button>
                {program.secondaryCtaPhone ? (
                  <a
                    href={`tel:${program.secondaryCtaPhone}`}
                    className="inline-flex items-center justify-center gap-gutter-xs bg-light-surface-container-lowest text-light-primary border border-light-outline-variant px-gutter-lg py-3 rounded-md font-label text-label-lg hover:bg-light-surface-container-low transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>{program.secondaryCtaLabel}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(program.shortTitle)}
                    className="inline-flex items-center justify-center bg-light-surface-container-lowest text-light-primary border border-light-outline-variant px-gutter-lg py-3 rounded-md font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
                  >
                    <span>{program.secondaryCtaLabel}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="md:col-span-6 flex flex-col gap-gutter-md">
              <div className="rounded-md overflow-hidden border border-light-outline-variant aspect-[16/10] bg-light-surface-container">
                <SafeImage
                  src={program.image}
                  alt={program.imageAlt}
                  fallbackLabel={program.fallbackLabel}
                  icon={program.slug === 'education' ? 'book' : 'users'}
                />
              </div>

              {/* Mobile Primary CTA placed right beneath image (matches Tribal_Upliftment_Activity__Mobile_) */}
              <button
                type="button"
                onClick={() => onOpenDonate(program.shortTitle)}
                className="flex md:hidden items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary py-3 px-gutter-md rounded-md font-label text-label-lg w-full cursor-pointer"
              >
                <GraduationCap className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>{program.heroCtaLabel}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Dated Activity Metrics */}
      <section
        id="impact"
        className="py-gutter-lg md:py-section-sm px-gutter-md md:px-gutter-lg bg-light-surface"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-gutter-sm md:gap-gutter-lg items-stretch">
          {program.metrics.map((metric, idx) => (
            <article
              key={metric.label}
              className={`bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs h-full ${
                idx === 2 ? 'col-span-2 md:col-span-1' : ''
              }`}
            >
              <span className="font-mono text-mono-md text-light-secondary">{metric.label}</span>
              <p className="font-display text-display-md-mobile md:text-display-md text-light-primary tabular-nums font-semibold">
                {metric.value}
              </p>
              <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                <span className="hidden md:inline">{metric.description}</span>
                <span className="md:hidden">
                  {metric.mobileDescription ?? metric.description}
                </span>
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* What This Program Provides */}
      <section className="py-gutter-lg md:py-section-lg px-gutter-md md:px-gutter-lg bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-md md:text-display-md text-light-on-surface md:mb-gutter-xs font-semibold">
              {program.supportHeading}
            </h2>
            <p className="hidden md:block font-body text-body-md text-light-on-surface-variant">
              {program.supportSubheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm md:gap-gutter-lg items-stretch">
            {program.supportItems.map((item) => (
              <article
                key={item.title}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex gap-gutter-sm md:gap-gutter-md items-start h-full"
              >
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-md md:bg-light-secondary-container text-light-secondary md:text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <SupportIcon icon={item.icon} className="w-[22px] h-[22px]" />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md md:text-title-lg text-light-on-surface font-bold">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                    <span className="hidden md:inline">{item.description}</span>
                    <span className="md:hidden">
                      {item.mobileDescription ?? item.description}
                    </span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements, Stories & Ways to Participate */}
      <section
        id="stories"
        className="py-gutter-lg md:py-section-lg px-gutter-md md:px-gutter-lg bg-light-surface"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-xl">
          <div className="md:col-span-6 flex flex-col gap-gutter-sm md:gap-gutter-md">
            <h2 className="hidden md:block font-headline text-headline-lg text-light-on-surface font-semibold">
              Field Updates &amp; Stories
            </h2>
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs md:gap-gutter-sm h-full">
              <span className="font-mono text-mono-md text-light-secondary">
                {program.fieldUpdateLabel}
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface font-semibold">
                {program.fieldUpdateTitle}
              </h3>
              <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                <span className="hidden md:inline">{program.fieldUpdateBody}</span>
                <span className="md:hidden">{program.fieldUpdateMobileBody}</span>
              </p>
            </article>
          </div>

          <div id="participate" className="md:col-span-6 flex flex-col gap-gutter-sm md:gap-gutter-md">
            <h2 className="hidden md:block font-headline text-headline-lg text-light-on-surface font-semibold">
              How You Can Support
            </h2>
            <article
              id="donate"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-sm md:gap-gutter-md h-full"
            >
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md md:text-title-lg text-light-on-surface font-bold">
                  {program.supportCardTitle}
                </h3>
                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                  <span className="hidden md:inline">{program.supportCardBody}</span>
                  <span className="md:hidden">{program.supportCardMobileBody}</span>
                </p>
              </div>
              <div className="pt-gutter-xs md:pt-gutter-sm md:border-t border-light-outline-variant flex flex-col md:flex-row md:flex-wrap md:items-center md:justify-between gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onOpenDonate(program.shortTitle)}
                  className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-md md:px-gutter-lg py-2.5 rounded-md font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  <span className="hidden md:inline">{program.supportCardButton}</span>
                  <span className="md:hidden">{program.supportCardMobileButton}</span>
                </button>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {program.taxBadge}
                </span>
              </div>
            </article>
          </div>
        </div>

        {/* Quick navigation to the other 4 pillars */}
        <div className="max-w-7xl mx-auto mt-gutter-xl pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface font-semibold">
              Explore Other Core Pillars
            </h2>
            <button
              type="button"
              onClick={onBackHome}
              className="font-label text-label-md text-light-primary hover:underline cursor-pointer whitespace-nowrap"
            >
              View All on Home
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-sm md:gap-gutter-md">
            {otherPrograms.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => onSelectProgram(item.slug)}
                className="text-left bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-md p-gutter-md transition-colors cursor-pointer flex flex-col gap-1"
              >
                <span className="font-label text-label-sm text-light-secondary">
                  {item.eyebrow.split(' · ')[0]}
                </span>
                <span className="font-title text-title-md text-light-on-surface font-bold leading-snug">
                  {item.shortTitle}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
