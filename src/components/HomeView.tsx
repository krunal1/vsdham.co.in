import { ArrowRight, HeartHandshake, Users } from 'lucide-react';
import {
  ANNOUNCEMENTS,
  COMMUNITY_STORIES,
  HOMEPAGE_IMPACT_METRICS,
  IMAGES,
  PROGRAMS,
  ProgramSlug,
  TRUST_INFO,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  onSelectProgram: (slug: ProgramSlug) => void;
  onOpenDonate: (defaultCause?: string) => void;
  onOpenInquiry: (topic?: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

export function HomeView({
  onSelectProgram,
  onOpenDonate,
  onOpenInquiry,
  onScrollToSection,
}: HomeViewProps) {
  const compassionPrograms = PROGRAMS.filter((p) => p.group === 'compassion');
  const youthPrograms = PROGRAMS.filter((p) => p.group === 'youth');

  return (
    <main className="flex-1">
      {/* Centered Family-Story Hero with 3-Photo Mosaic */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant py-gutter-xl md:py-section-lg px-gutter-md md:px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <div className="max-w-3xl mx-auto md:text-center flex flex-col items-start md:items-center gap-gutter-sm md:gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-xs px-2.5 md:px-3 py-1 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm md:text-label-md">
              <span className="hidden md:inline">Charitable Trust · {TRUST_INFO.regNo}</span>
              <span className="md:hidden">{TRUST_INFO.regNo} · Est. 2001</span>
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance font-bold">
              <span className="hidden md:inline">
                Compassion, Culture &amp; Community Action Since 2001
              </span>
              <span className="md:hidden">Compassion, Culture &amp; Community Action</span>
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              <span className="hidden md:inline">
                Inspired by {TRUST_INFO.inspiration}, Vardhman Sanskar Dham brings families and
                youth together for education, animal welfare, tribal upliftment, children&apos;s
                Chovihar, and Jain cultural heritage.
              </span>
              <span className="md:hidden">
                Uniting families and youth across education, animal welfare, tribal upliftment,
                children&apos;s Chovihar, and Jain cultural life.
              </span>
            </p>

            {/* Desktop Hero Buttons */}
            <div className="hidden md:flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => onOpenDonate()}
                className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3 rounded-md font-label text-label-lg transition-colors duration-150 hover:bg-light-primary-container cursor-pointer"
              >
                Donate to a Cause
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('programs')}
                className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface-container-lowest text-light-primary border border-light-outline-variant px-gutter-lg py-3 rounded-md font-label text-label-lg transition-colors duration-150 hover:bg-light-surface-container-low cursor-pointer"
              >
                Explore Our Programs
              </button>
            </div>

            {/* Mobile Hero Buttons */}
            <div className="grid md:hidden grid-cols-2 gap-gutter-sm w-full pt-gutter-xs">
              <button
                type="button"
                onClick={() => onOpenDonate()}
                className="inline-flex items-center justify-center bg-light-primary text-light-on-primary py-3 px-gutter-md rounded-md font-label text-label-lg text-center cursor-pointer"
              >
                Donate Now
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('programs')}
                className="inline-flex items-center justify-center bg-light-surface-container-lowest text-light-primary border border-light-outline-variant py-3 px-gutter-md rounded-md font-label text-label-lg text-center cursor-pointer"
              >
                Programs
              </button>
            </div>
          </div>

          {/* 3-Photo Editorial Mosaic (Desktop: 6-3-3 stretched, Mobile: 2-col stacked) */}
          <div className="grid grid-cols-2 md:grid-cols-12 gap-gutter-sm md:gap-gutter-md items-stretch">
            <div className="col-span-2 md:col-span-6 rounded-md overflow-hidden border border-light-outline-variant aspect-[16/9] md:aspect-[16/10] bg-light-surface-container">
              <SafeImage
                src={IMAGES.heroCommunity}
                alt="Community volunteers and families gathered at a Vardhman Sanskar Dham courtyard"
                fallbackLabel="Community Seva Gathering"
                icon="users"
              />
            </div>
            <div className="col-span-1 md:col-span-3 rounded-md overflow-hidden border border-light-outline-variant aspect-[4/3] md:aspect-[4/5] bg-light-surface-container">
              <SafeImage
                src={IMAGES.education}
                alt="Students learning together in a bright Tapovan Vidhyalay classroom"
                fallbackLabel="Tapovan Vidhyalay"
                icon="book"
              />
            </div>
            <div className="col-span-1 md:col-span-3 rounded-md overflow-hidden border border-light-outline-variant aspect-[4/3] md:aspect-[4/5] bg-light-surface-container">
              <SafeImage
                src={IMAGES.chovihar}
                alt="Families sharing a wholesome vegetarian Chovihar meal before sunset"
                fallbackLabel="Children's Chovihar"
                icon="heart"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dated Impact Metrics Row */}
      <section
        id="impact"
        className="py-gutter-xl md:py-section-sm px-gutter-md md:px-gutter-lg bg-light-surface"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex items-end justify-between gap-gutter-md">
            <div>
              <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface font-semibold">
                <span className="hidden md:inline">Verified Impact &amp; Reach</span>
                <span className="md:hidden">Verified Impact</span>
              </h2>
              <p className="hidden md:block font-body text-body-md text-light-on-surface-variant">
                Published figures from Vardhman Sanskar Dham program records, paired with their
                reporting periods.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-sm md:gap-gutter-md items-stretch">
            {HOMEPAGE_IMPACT_METRICS.map((metric) => (
              <article
                key={metric.label}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs h-full"
              >
                <span className="font-mono text-mono-md text-light-secondary">{metric.label}</span>
                <p className="font-display text-display-md-mobile md:text-display-md text-light-primary tabular-nums font-semibold">
                  <span className="hidden md:inline">{metric.value}</span>
                  <span className="md:hidden">{metric.mobileValue ?? metric.value}</span>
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
        </div>
      </section>

      {/* Grouped Program Directory */}
      <section
        id="programs"
        className="py-gutter-xl md:py-section-lg px-gutter-md md:px-gutter-lg bg-light-surface-container-low border-y border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <div className="max-w-2xl">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface mb-gutter-xs font-semibold">
              Our Five Core Pillars
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              <span className="hidden md:inline">
                Explore our active programs grouped by community focus—designed for families, youth,
                and supporters.
              </span>
              <span className="md:hidden">Grouped by community focus for quick discovery.</span>
            </p>
          </div>

          {/* Group 1: Compassion & Social Upliftment */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs md:pb-gutter-sm">
              <h3 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface font-semibold">
                Compassion &amp; Social Upliftment
              </h3>
              <span className="hidden md:inline font-label text-label-md text-light-on-surface-variant">
                2 Core Areas
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
              {compassionPrograms.map((program) => (
                <button
                  key={program.slug}
                  type="button"
                  onClick={() => onSelectProgram(program.slug)}
                  className="group text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col transition-colors duration-150 hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary h-full cursor-pointer"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
                    <SafeImage
                      src={program.image}
                      alt={program.imageAlt}
                      fallbackLabel={program.fallbackLabel}
                      icon={program.slug === 'animal-welfare' ? 'heart' : 'users'}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs md:gap-gutter-sm flex-1 justify-between">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm md:text-label-md uppercase tracking-wider text-light-secondary">
                        <span className="hidden md:inline">{program.eyebrow}</span>
                        <span className="md:hidden">{program.mobileEyebrow}</span>
                      </span>
                      <h4 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface group-hover:text-light-primary transition-colors font-semibold">
                        {program.cardTitle}
                      </h4>
                      <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                        <span className="hidden md:inline">{program.cardDescription}</span>
                        <span className="md:hidden">{program.mobileCardDescription}</span>
                      </p>
                    </div>
                    <div className="pt-gutter-xs md:pt-gutter-sm flex items-center gap-gutter-xs text-light-primary font-label text-label-md md:text-label-lg tabular-nums">
                      <span>{program.ctaLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Group 2: Youth, Education & Cultural Roots */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs md:pb-gutter-sm pt-gutter-xs md:pt-0">
              <h3 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface font-semibold">
                Youth, Education &amp; Cultural Roots
              </h3>
              <span className="hidden md:inline font-label text-label-md text-light-on-surface-variant">
                3 Core Areas
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
              {youthPrograms.map((program) => (
                <button
                  key={program.slug}
                  type="button"
                  onClick={() => onSelectProgram(program.slug)}
                  className="group text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col transition-colors duration-150 hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary h-full cursor-pointer"
                >
                  <div className="aspect-[16/9] md:aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                    <SafeImage
                      src={program.image}
                      alt={program.imageAlt}
                      fallbackLabel={program.fallbackLabel}
                      icon={
                        program.slug === 'education'
                          ? 'book'
                          : program.slug === 'chovihar'
                            ? 'heart'
                            : 'landmark'
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs md:gap-gutter-sm flex-1 justify-between">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm md:text-label-md uppercase tracking-wider text-light-secondary">
                        {program.eyebrow}
                      </span>
                      <h4 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors font-semibold">
                        {program.cardTitle}
                      </h4>
                      <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                        <span className="hidden md:inline">{program.cardDescription}</span>
                        <span className="md:hidden">{program.mobileCardDescription}</span>
                      </p>
                    </div>
                    <div className="pt-gutter-xs md:pt-gutter-sm flex items-center gap-gutter-xs text-light-primary font-label text-label-md md:text-label-lg">
                      <span>{program.ctaLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Current Announcements & Stories */}
      <section
        id="stories"
        className="py-gutter-xl md:py-section-lg px-gutter-md md:px-gutter-lg bg-light-surface"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl">
          {/* Left: Current Announcements */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm md:gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface font-semibold">
                Current Announcements
              </h2>
              <span className="hidden md:inline font-mono text-mono-md text-light-on-surface-variant whitespace-nowrap">
                UPDATED DEC 2026
              </span>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {ANNOUNCEMENTS.map((item) => (
                <article
                  key={item.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs"
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-sm px-2 py-0.5 rounded-sm bg-light-secondary-container text-light-on-secondary-container">
                      {item.statusLabel}
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface-variant">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md md:text-title-lg text-light-on-surface font-bold">
                    <span className="hidden md:inline">{item.title}</span>
                    <span className="md:hidden">{item.mobileTitle}</span>
                  </h3>
                  <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                    <span className="hidden md:inline">{item.body}</span>
                    <span className="md:hidden">{item.mobileBody}</span>
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right: Community Stories (Clearly Labeled Placeholders) */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm md:gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface font-semibold">
                Community Stories
              </h2>
              <span className="hidden md:inline font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
                Placeholder Slots · No Fabricated Quotes
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
              {COMMUNITY_STORIES.map((story) => (
                <article
                  key={story.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md h-full"
                >
                  <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
                    <span className="font-mono text-mono-md text-light-secondary">
                      {story.kicker}
                    </span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface font-semibold">
                      {story.title}
                    </h3>
                    <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                      {story.body}
                    </p>
                  </div>
                  <p className="font-label text-label-sm text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-sm">
                    {story.attribution}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ways to Participate & Donation Access */}
      <section
        id="participate"
        className="py-gutter-xl md:py-section-lg px-gutter-md md:px-gutter-lg bg-light-surface-container-low border-t border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-md md:gap-gutter-xl">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-md md:text-display-md text-light-on-surface md:mb-gutter-xs font-semibold">
              Ways to Participate
            </h2>
            <p className="hidden md:block font-body text-body-lg text-light-on-surface-variant">
              Whether you are a student, a young family, or a long-time supporter, there is a direct
              way to join.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md md:gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-sm">
                <HeartHandshake className="w-7 h-7 text-light-primary" aria-hidden="true" />
                <h3 className="font-title text-title-md md:text-title-lg text-light-on-surface font-bold">
                  Donate &amp; Sponsor
                </h3>
                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                  Support tribal student kits, animal ambulances, or Mahaveer Khichadi Ghar meals.
                  Registered trust with 12A certification.
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => onOpenDonate()}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline cursor-pointer"
                >
                  <span>Online Donation Inquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md md:gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-sm">
                <Users className="w-7 h-7 text-light-primary" aria-hidden="true" />
                <h3 className="font-title text-title-md md:text-title-lg text-light-on-surface font-bold">
                  Join Family &amp; Youth Programs
                </h3>
                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                  Register children for Chaturmasik Chovihar via the VS Dham app or attend Sunday
                  Bal Sanskaran at your nearest Kendra.
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant">
                <a
                  href={`tel:${TRUST_INFO.helplines.chovihar.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline tabular-nums"
                >
                  <span>Chovihar Desk: {TRUST_INFO.helplines.chovihar}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md md:gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-sm">
                <Users className="w-7 h-7 text-light-primary" aria-hidden="true" />
                <h3 className="font-title text-title-md md:text-title-lg text-light-on-surface font-bold">
                  Volunteer at a Kendra
                </h3>
                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                  Help distribute weekly meals across 12+ Mumbai Kendras or assist with emergency
                  animal rescue coordination.
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Volunteer at a Kendra')}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline tabular-nums cursor-pointer"
                >
                  <span>
                    Contact {TRUST_INFO.helplines.generalContactName}:{' '}
                    {TRUST_INFO.helplines.general}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
