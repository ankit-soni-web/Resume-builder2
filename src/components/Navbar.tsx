import React, { useState } from 'react';
import { FileText, Menu, X, Plus, User } from 'lucide-react';

interface Props {
  activePage: string;
  onNavigate: (page: string) => void;
  onNewResume?: () => void;
}

export const Navbar: React.FC<Props> = ({ activePage, onNavigate, onNewResume }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { id: 'landing', label: 'Home' },
    { id: 'templates', label: 'Templates' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'editor', label: 'Editor' },
  ];

  return (
    <nav className="no-print bg-[#09090B]/95 backdrop-blur-md border-b border-[#26262C] sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('landing')}
            className="flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-[#DC2626] text-white flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-[#F4F4F5]">
              Resume<span className="text-[#EF4444]">Craft</span>
            </span>
          </button>

          {/* Center Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white bg-[#16161A]'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#111114]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('login')}
              className="text-xs font-semibold text-[#A1A1AA] hover:text-[#F4F4F5] px-3 py-2 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
            >
              <User className="w-3.5 h-3.5" />
              Sign In
            </button>

            {onNewResume && (
              <button
                type="button"
                onClick={onNewResume}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                New Resume
              </button>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#16161A] cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#26262C] bg-[#09090B] px-4 pt-3 pb-5 space-y-1.5">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNav(link.id)}
              className={`w-full text-left px-3 py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                activePage === link.id
                  ? 'bg-[#DC2626]/15 text-[#F87171]'
                  : 'text-[#E4E4E7] hover:bg-[#16161A]'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 mt-2 border-t border-[#26262C] flex flex-col gap-2">
            {onNewResume && (
              <button
                type="button"
                onClick={() => {
                  onNewResume();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 text-center text-xs font-bold text-white bg-[#DC2626] hover:bg-[#EF4444] rounded-lg cursor-pointer"
              >
                New Resume
              </button>
            )}
            <button
              type="button"
              onClick={() => handleNav('login')}
              className="w-full py-2.5 text-center text-xs font-semibold text-[#E4E4E7] bg-[#16161A] border border-[#26262C] rounded-lg cursor-pointer"
            >
              Sign In
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
