export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      {/* Subtle glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-6 max-w-2xl">
        {/* Avatar placeholder */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-indigo-500/20">
          YN
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-white">
            Your Name
          </h1>
          <p className="text-xl text-indigo-400 font-mono">
            Software Engineer / Designer / Creator
          </p>
        </div>

        <p className="text-slate-400 text-lg leading-relaxed max-w-lg">
          I build thoughtful digital experiences. Currently focused on
          <span className="text-slate-200"> [what you&apos;re working on]</span>.
        </p>

        <div className="flex gap-4 pt-2">
          <a
            href="#about"
            className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
          >
            About me
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg border border-white/10 hover:border-white/20 text-slate-300 hover:text-white text-sm font-medium transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
