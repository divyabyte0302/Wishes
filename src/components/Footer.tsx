export function Footer() {
  return (
    <footer className="border-t border-[#F4F0E8]/10 bg-[#0B0D12] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div>
          <a
            href="#top"
            className="font-display text-2xl font-semibold tracking-tight text-[#F4F0E8]"
          >
            Dear 2027
          </a>
          <p className="mt-1 text-xs text-[#A6A29A]">
            Thoughtful New Year wishes, crafted to keep and share.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-[#A6A29A]">
          <a href="#gallery" className="transition-colors hover:text-[#F4F0E8]">
            Gallery
          </a>
          <a href="#studio" className="transition-colors hover:text-[#F4F0E8]">
            Studio
          </a>
          <a href="#memories" className="transition-colors hover:text-[#F4F0E8]">
            Memories
          </a>
          <a href="#saved" className="transition-colors hover:text-[#F4F0E8]">
            Saved
          </a>
        </nav>

        <p className="text-xs text-[#78746C]">© 2026–2027 Dear 2027</p>
      </div>
    </footer>
  );
}
