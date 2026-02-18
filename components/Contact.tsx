const links = [
  {
    label: "Email",
    href: "mailto:you@email.com",
    display: "you@email.com",
  },
  {
    label: "GitHub",
    href: "https://github.com/yourusername",
    display: "github.com/yourusername",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/yourusername",
    display: "linkedin.com/in/yourusername",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32 px-6 max-w-3xl mx-auto flex flex-col gap-12"
    >
      <div className="flex flex-col gap-4">
        <span className="text-indigo-400 font-mono text-sm tracking-widest uppercase">
          Contact
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          Let&apos;s talk
        </h2>
      </div>

      <p className="text-slate-400 text-lg leading-relaxed max-w-lg">
        I&apos;m always open to new opportunities, collaborations, or just a
        good conversation. Feel free to reach out through any of the channels
        below.
      </p>

      <div className="flex flex-col gap-3">
        {links.map(({ label, href, display }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="group flex items-center justify-between px-5 py-4 rounded-lg border border-white/10 hover:border-indigo-500/50 hover:bg-white/5 transition-all"
          >
            <span className="text-sm text-slate-500 font-mono w-20">
              {label}
            </span>
            <span className="text-slate-300 group-hover:text-indigo-300 transition-colors text-sm">
              {display}
            </span>
            <span className="text-slate-600 group-hover:text-indigo-400 transition-colors text-lg">
              →
            </span>
          </a>
        ))}
      </div>

      {/* Footer */}
      <p className="text-slate-600 text-sm text-center pt-8 border-t border-white/5">
        Built with Next.js & Tailwind CSS · {new Date().getFullYear()}
      </p>
    </section>
  );
}
