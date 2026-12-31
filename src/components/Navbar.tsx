import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onStartWish: () => void;
  savedCount: number;
}

export function Navbar({ onStartWish, savedCount }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: 'Gallery', href: '#gallery' },
    { label: 'Studio', href: '#studio' },
    { label: 'Memories', href: '#memories' },
    { label: savedCount > 0 ? `Saved (${savedCount})` : 'Saved', href: '#saved' },
  ];

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F4F0E8]/10 bg-[#0B0D12]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-tight text-[#F4F0E8] whitespace-nowrap shrink-0"
        >
          Dear 2027
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A6A29A]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-150 hover:border-[#DFB468] hover:text-[#F4F0E8]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartWish}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#DFB468] px-4 py-2 text-xs font-semibold text-[#0B0D12] transition-colors duration-150 hover:bg-[#ECC67F] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Write a Wish
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#F4F0E8] transition-colors hover:bg-[#F4F0E8]/10 md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="border-t border-[#F4F0E8]/10 bg-[#0B0D12] px-6 py-4 md:hidden animate-fade-in">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-2 text-sm font-medium text-[#D6D1C7] transition-colors hover:text-[#F4F0E8]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onStartWish();
              }}
              className="mt-2 inline-flex w-full items-center justify-center rounded-md bg-[#DFB468] px-4 py-2.5 text-sm font-semibold text-[#0B0D12] transition-colors hover:bg-[#ECC67F] cursor-pointer"
            >
              Write a Wish
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
