import { useState } from 'react';
import {
  ArrowLeft,
  HeartHandshake,
  Landmark,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { ProgramDetail, RouteView, TRUST_INFO } from '../data/siteData';

interface ShellHeaderProps {
  currentView: RouteView;
  activeProgram?: ProgramDetail;
  onNavigate: (view: RouteView, sectionId?: string) => void;
  onOpenDonate: (defaultCause?: string) => void;
}

export function AnnouncementBar() {
  return (
    <div className="bg-light-primary text-light-on-primary py-2 px-gutter-md md:px-gutter-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-gutter-sm md:gap-gutter-md">
        <div className="flex items-center gap-gutter-xs md:gap-gutter-sm min-w-0">
          <span
            aria-hidden="true"
            className="inline-block w-2 h-2 rounded-full bg-accent shrink-0"
          />
          <p className="hidden md:block font-body text-body-sm text-light-on-primary truncate">
            <span className="font-label text-label-sm uppercase tracking-wider mr-gutter-xs">
              [Placeholder: Current Announcement]
            </span>
            Chaturmasik Chovihar registration &amp; seasonal Kendra schedule — confirm dates with
            trust office.
          </p>
          <span className="md:hidden font-label text-label-sm truncate">
            [Placeholder: 2026 Announcement]
          </span>
        </div>

        <a
          href={`tel:${TRUST_INFO.helplines.animalPrimary.replace(/\s+/g, '')}`}
          className="inline-flex items-center gap-gutter-xs font-label text-label-sm md:text-label-md text-light-on-primary underline md:no-underline md:hover:underline shrink-0 tabular-nums whitespace-nowrap"
        >
          <Phone className="hidden md:inline-block w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden md:inline">
            Animal Helpline: {TRUST_INFO.helplines.animalPrimary}
          </span>
          <span className="md:hidden">Helpline: {TRUST_INFO.helplines.animalShort}</span>
        </a>
      </div>
    </div>
  );
}

export function SiteHeader({
  currentView,
  activeProgram,
  onNavigate,
  onOpenDonate,
}: ShellHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = currentView === 'home';

  const handleLinkClick = (view: RouteView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <>
      <header className="bg-light-surface-container-lowest border-b border-light-outline-variant sticky top-0 z-30">
        {/* Desktop Header */}
        <div className="hidden md:flex max-w-7xl mx-auto px-gutter-lg min-h-20 py-3 items-center justify-between gap-gutter-lg">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-gutter-sm min-w-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-md cursor-pointer"
          >
            <div className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <Landmark className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-headline-sm text-light-on-surface leading-tight whitespace-nowrap">
                {TRUST_INFO.name}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
                {TRUST_INFO.establishedLong}
              </span>
            </div>
          </button>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'programs')}
              className={`font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors py-1 ${
                !isHome
                  ? 'text-light-primary border-b-2 border-light-primary'
                  : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              Programs
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(currentView, 'impact')}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Impact
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(currentView, 'stories')}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Announcements &amp; Stories
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(currentView, 'participate')}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Participate
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(currentView, 'contact')}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => onOpenDonate(activeProgram?.shortTitle)}
              className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-2.5 rounded-md font-label text-label-lg transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0 whitespace-nowrap cursor-pointer"
            >
              <HeartHandshake className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Donate Now</span>
            </button>
          </div>
        </div>

        {/* Mobile Header (matches Homepage__Mobile_ & Tribal_Upliftment_Activity__Mobile_) */}
        <div className="flex md:hidden px-gutter-md h-16 items-center justify-between gap-gutter-sm">
          {isHome ? (
            <>
              <button
                type="button"
                onClick={() => handleLinkClick('home')}
                className="flex items-center gap-gutter-sm min-w-0 text-left cursor-pointer"
              >
                <div className="w-9 h-9 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <Landmark className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-headline text-headline-sm text-light-on-surface leading-none truncate">
                    {TRUST_INFO.name}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap mt-0.5">
                    {TRUST_INFO.establishedShort}
                  </span>
                </div>
              </button>

              <div className="flex items-center gap-gutter-xs shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenDonate()}
                  className="inline-flex items-center justify-center h-9 bg-light-primary text-light-on-primary px-3 rounded-md font-label text-label-md whitespace-nowrap cursor-pointer"
                >
                  Donate
                </button>
                <button
                  type="button"
                  aria-label="Open menu"
                  aria-expanded={mobileMenuOpen}
                  onClick={() => setMobileMenuOpen((open) => !open)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant cursor-pointer"
                >
                  {mobileMenuOpen ? (
                    <X className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Menu className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleLinkClick('home', 'programs')}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface whitespace-nowrap cursor-pointer py-2"
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                <span>Programs</span>
              </button>
              <span className="font-headline text-headline-sm text-light-on-surface truncate px-1">
                {activeProgram?.shortTitle ?? 'Program'}
              </span>
              <button
                type="button"
                onClick={() => onOpenDonate(activeProgram?.shortTitle)}
                className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-3 py-2 rounded-md font-label text-label-md whitespace-nowrap cursor-pointer shrink-0"
              >
                Donate
              </button>
            </>
          )}
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex flex-col">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-black/40 cursor-pointer"
          />
          <nav
            aria-label="Mobile navigation"
            className="relative z-10 mt-16 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-md py-gutter-lg flex flex-col gap-gutter-xs shadow-lg"
          >
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="text-left py-2.5 px-gutter-sm rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'programs')}
              className="text-left py-2.5 px-gutter-sm rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
            >
              Programs &amp; Core Pillars
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('tribal-upliftment')}
              className="text-left py-2.5 px-gutter-sm rounded-md font-label text-label-lg text-light-secondary hover:bg-light-surface-container-low cursor-pointer pl-6"
            >
              Featured: Tribal Upliftment
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'impact')}
              className="text-left py-2.5 px-gutter-sm rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
            >
              Verified Impact
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'stories')}
              className="text-left py-2.5 px-gutter-sm rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
            >
              Announcements &amp; Stories
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'contact')}
              className="text-left py-2.5 px-gutter-sm rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
            >
              Contact &amp; Helplines
            </button>
          </nav>
        </div>
      )}
    </>
  );
}

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="bg-light-inverse-surface text-light-inverse-on-surface py-gutter-xl md:py-section-sm px-gutter-md md:px-gutter-lg"
    >
      {/* Desktop Footer */}
      <div className="hidden md:block max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-light-outline">
          <div className="col-span-5 flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-inverse-on-surface">
              {TRUST_INFO.name}
            </h2>
            <p className="font-body text-body-md text-light-inverse-on-surface/90 max-w-prose">
              Charitable Trust ({TRUST_INFO.regNo} · Est. {TRUST_INFO.establishedDate}). Head
              Office: {TRUST_INFO.addressFull}
            </p>
          </div>

          <div className="col-span-4 flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-md text-light-inverse-on-surface mb-gutter-xs">
              Direct Helplines &amp; Email
            </h3>
            <p className="font-body text-body-sm tabular-nums">
              Animal Ambulance:{' '}
              <a
                href={`tel:${TRUST_INFO.helplines.animalPrimary.replace(/\s+/g, '')}`}
                className="hover:underline"
              >
                {TRUST_INFO.helplines.animalPrimary}
              </a>{' '}
              /{' '}
              <a
                href={`tel:${TRUST_INFO.helplines.animalSecondary.replace(/\s+/g, '')}`}
                className="hover:underline"
              >
                {TRUST_INFO.helplines.animalSecondary}
              </a>
            </p>
            <p className="font-body text-body-sm tabular-nums">
              Chaturmasik Chovihar:{' '}
              <a
                href={`tel:${TRUST_INFO.helplines.chovihar.replace(/\s+/g, '')}`}
                className="hover:underline"
              >
                {TRUST_INFO.helplines.chovihar}
              </a>
            </p>
            <p className="font-body text-body-sm tabular-nums">
              General Inquiries:{' '}
              <a
                href={`tel:${TRUST_INFO.helplines.general.replace(/\s+/g, '')}`}
                className="hover:underline"
              >
                {TRUST_INFO.helplines.general}
              </a>{' '}
              ({TRUST_INFO.helplines.generalContactName})
            </p>
            <p className="font-body text-body-sm">
              Email:{' '}
              <a href={`mailto:${TRUST_INFO.email}`} className="hover:underline">
                {TRUST_INFO.email}
              </a>
            </p>
          </div>

          <div className="col-span-3 flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-md text-light-inverse-on-surface mb-gutter-xs">
              Mumbai Kendras
            </h3>
            <p className="font-body text-body-sm text-light-inverse-on-surface/90 leading-relaxed">
              Opera House, Princes Street, Ghatkopar, Malad, Kandivali, Bhayander, Mira Road, Virar,
              Dombivali, Mulund &amp; Bhiwandi.
            </p>
          </div>
        </div>

        <div className="pt-gutter-lg flex items-center justify-between text-body-sm text-light-inverse-on-surface/80">
          <span>{TRUST_INFO.name} · Mumbai, India</span>
          <span>12A Certified Charitable Trust</span>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className="flex md:hidden flex-col gap-gutter-md">
        <div>
          <h2 className="font-headline text-headline-sm text-light-inverse-on-surface">
            {TRUST_INFO.name}
          </h2>
          <p className="font-body text-body-sm text-light-inverse-on-surface/90 mt-1">
            {TRUST_INFO.addressShort}
          </p>
        </div>
        <div className="flex flex-col gap-gutter-xs font-body text-body-sm tabular-nums">
          <a
            href={`tel:${TRUST_INFO.helplines.animalPrimary.replace(/\s+/g, '')}`}
            className="hover:underline"
          >
            Animal Helpline: {TRUST_INFO.helplines.animalPrimary}
          </a>
          <a
            href={`tel:${TRUST_INFO.helplines.chovihar.replace(/\s+/g, '')}`}
            className="hover:underline"
          >
            Chovihar Desk: {TRUST_INFO.helplines.chovihar}
          </a>
          <a
            href={`tel:${TRUST_INFO.helplines.general.replace(/\s+/g, '')}`}
            className="hover:underline"
          >
            {TRUST_INFO.helplines.generalContactName}: {TRUST_INFO.helplines.general}
          </a>
          <a href={`mailto:${TRUST_INFO.email}`} className="hover:underline">
            Email: {TRUST_INFO.email}
          </a>
        </div>
        <div className="pt-gutter-sm border-t border-light-outline text-body-sm text-light-inverse-on-surface/80">
          {TRUST_INFO.regNo} · Est. {TRUST_INFO.establishedDate}
        </div>
      </div>
    </footer>
  );
}
