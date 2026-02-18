"use client";

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-[#0a0a0f]/80 backdrop-blur-sm border-b border-white/5">
      <span className="text-sm font-mono text-indigo-400 tracking-widest uppercase">
        your.name
      </span>
      <ul className="flex gap-8 text-sm text-slate-400">
        <li>
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
