import React from 'react';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  cartCount: number;
  openCart: () => void;
  openBookingModal: () => void;
  openAuthModal: () => void;
  openNotifications: () => void;
  openGmailHub: () => void;
  notificationCount: number;
  userName?: string;
  isLoggedIn: boolean;
  isGmailConnected?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  setActiveSection,
}) => {
  const scrollTo = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7ECE4] transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => scrollTo('hero')}
          className="text-left group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="w-8 h-8 rounded-full bg-[#1A3828] text-[#F7F9F6] flex items-center justify-center font-serif text-lg font-bold">
            P
          </span>
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#13241B] whitespace-nowrap shrink-0 group-hover:text-[#2D5A3F] transition-colors">
            The Paradise Garden Service
          </span>
        </button>

        {/* Zone 2: 4–5 clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#465A4F]">
          <button
            onClick={() => scrollTo('collection')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-[#13241B] pb-1 border-b-2 ${
              activeSection === 'collection' ? 'border-[#2D5A3F] text-[#13241B] font-semibold' : 'border-transparent'
            }`}
          >
            Living Botanicals
          </button>
          <button
            onClick={() => scrollTo('planner')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-[#13241B] pb-1 border-b-2 ${
              activeSection === 'planner' ? 'border-[#2D5A3F] text-[#13241B] font-semibold' : 'border-transparent'
            }`}
          >
            Garden Bed Planner
          </button>
          <button
            onClick={() => scrollTo('almanac')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-[#13241B] pb-1 border-b-2 ${
              activeSection === 'almanac' ? 'border-[#2D5A3F] text-[#13241B] font-semibold' : 'border-transparent'
            }`}
          >
            Seasonal Almanac
          </button>
          <button
            onClick={() => scrollTo('clinic')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-[#13241B] pb-1 border-b-2 ${
              activeSection === 'clinic' ? 'border-[#2D5A3F] text-[#13241B] font-semibold' : 'border-transparent'
            }`}
          >
            Plant Clinic
          </button>
          <button
            onClick={() => scrollTo('workshops')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-[#13241B] pb-1 border-b-2 ${
              activeSection === 'workshops' ? 'border-[#2D5A3F] text-[#13241B] font-semibold' : 'border-transparent'
            }`}
          >
            Conservatory Tours
          </button>
        </nav>
      </div>
    </header>
  );
};
