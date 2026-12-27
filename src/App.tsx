import { useEffect, useState } from 'react';
import { HomeView } from './components/HomeView';
import { InquiryModal, InquiryMode, SavedSubmission } from './components/InquiryModal';
import { ProgramDetailView } from './components/ProgramDetailView';
import { AnnouncementBar, SiteFooter, SiteHeader } from './components/Shell';
import { PROGRAMS, ProgramSlug, RouteView } from './data/siteData';

const STORAGE_KEY = 'vsd_saved_inquiries_v1';

const PROGRAM_SLUGS: ProgramSlug[] = [
  'tribal-upliftment',
  'animal-welfare',
  'education',
  'chovihar',
  'jain-culture',
];

function parseHashToRoute(): RouteView {
  const hash = window.location.hash.replace(/^#/, '').trim();
  if (PROGRAM_SLUGS.includes(hash as ProgramSlug)) {
    return hash as ProgramSlug;
  }
  return 'home';
}

export default function App() {
  const [currentView, setCurrentView] = useState<RouteView>(() => parseHashToRoute());
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<InquiryMode>('donate');
  const [modalCause, setModalCause] = useState<string | undefined>(undefined);
  const [submissions, setSubmissions] = useState<SavedSubmission[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedSubmission[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashToRoute();
      setCurrentView(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [submissions]);

  const scrollToElement = (sectionId: string) => {
    requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleNavigate = (view: RouteView, sectionId?: string) => {
    const sameView = view === currentView;
    setCurrentView(view);

    if (view === 'home') {
      if (window.location.hash && window.location.hash !== '#home') {
        window.history.pushState(null, '', sectionId ? `#${sectionId}` : '#home');
      }
    } else {
      window.history.pushState(null, '', `#${view}`);
    }

    if (sectionId) {
      if (sameView) {
        scrollToElement(sectionId);
      } else {
        setTimeout(() => scrollToElement(sectionId), 60);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectProgram = (slug: ProgramSlug) => {
    setCurrentView(slug);
    window.history.pushState(null, '', `#${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDonate = (defaultCause?: string) => {
    setModalMode('donate');
    setModalCause(defaultCause);
    setModalOpen(true);
  };

  const handleOpenInquiry = (topic?: string) => {
    setModalMode('inquiry');
    setModalCause(topic);
    setModalOpen(true);
  };

  const handleSaveSubmission = (entry: SavedSubmission) => {
    setSubmissions((prev) => [entry, ...prev].slice(0, 20));
  };

  const activeProgram =
    currentView !== 'home' ? PROGRAMS.find((item) => item.slug === currentView) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <AnnouncementBar />
      <SiteHeader
        currentView={currentView}
        activeProgram={activeProgram}
        onNavigate={handleNavigate}
        onOpenDonate={handleOpenDonate}
      />

      {activeProgram ? (
        <ProgramDetailView
          program={activeProgram}
          onBackHome={() => handleNavigate('home', 'programs')}
          onSelectProgram={handleSelectProgram}
          onOpenDonate={handleOpenDonate}
          onOpenInquiry={handleOpenInquiry}
        />
      ) : (
        <HomeView
          onSelectProgram={handleSelectProgram}
          onOpenDonate={handleOpenDonate}
          onOpenInquiry={handleOpenInquiry}
          onScrollToSection={scrollToElement}
        />
      )}

      <SiteFooter />

      <InquiryModal
        open={modalOpen}
        mode={modalMode}
        initialCause={modalCause}
        onClose={() => setModalOpen(false)}
        onSaveSubmission={handleSaveSubmission}
      />
    </div>
  );
}
