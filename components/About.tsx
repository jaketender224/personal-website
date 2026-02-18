const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "Design",
];

export default function About() {
  return (
    <section
      id="about"
      className="py-32 px-6 max-w-3xl mx-auto flex flex-col gap-12"
    >
      <div className="flex flex-col gap-4">
        <span className="text-indigo-400 font-mono text-sm tracking-widest uppercase">
          About
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          A bit about me
        </h2>
      </div>

      <div className="flex flex-col gap-5 text-slate-400 text-lg leading-relaxed">
        <p>
          Hi, I&apos;m{" "}
          <span className="text-white font-medium">Your Name</span>. I&apos;m a
          [your role] based in [your city]. I&apos;m passionate about [your
          interests] and love crafting things that live on the internet.
        </p>
        <p>
          When I&apos;m not at my desk, you can find me [hobbies / interests].
          I&apos;m always happy to chat about new opportunities, collaborations,
          or just interesting ideas.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <p className="text-sm text-slate-500 uppercase tracking-widest font-mono">
          Technologies I work with
        </p>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-slate-300 text-sm font-mono hover:border-indigo-500/50 hover:text-indigo-300 transition-colors cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
