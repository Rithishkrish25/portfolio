const TECH = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "FastAPI",
  "PostgreSQL",
  "Python",
  "Gemini API",
  "LangGraph",
  "RAG",
  "ChromaDB",
  "Three.js",
  "Tailwind CSS",
] as const;

function MarqueeRow({ hidden }: { hidden?: boolean }) {
  return (
    <div className="marquee-row" aria-hidden={hidden || undefined}>
      {TECH.map((tech, i) => (
        <span key={tech} className="marquee-item">
          <span className={i % 2 ? "marquee-word marquee-word--outline" : "marquee-word"}>
            {tech}
          </span>
          <span className="marquee-diamond" aria-hidden="true">
            ◆
          </span>
        </span>
      ))}
    </div>
  );
}

export default function SkillsMarquee() {
  return (
    <div className="skills-marquee" aria-label="Core technologies">
      <p className="sr-only">Core technologies: {TECH.join(", ")}.</p>
      <div className="marquee-track" aria-hidden="true">
        <MarqueeRow />
        <MarqueeRow hidden />
      </div>
    </div>
  );
}
