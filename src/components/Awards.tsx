import { Trophy, GraduationCap, Award, BookOpenCheck } from "lucide-react";
import Reveal from "@/components/Reveal";

const AWARDS = [
  {
    icon: Trophy,
    value: "AIR 27",
    label: "NCAT 2025 — All India Rank, Category 1",
  },
  {
    icon: Award,
    value: "AIR 28",
    label: "NCAT 2026 — All India Rank, Category 2",
  },
  {
    icon: BookOpenCheck,
    value: "8.2 / 10",
    label: "CGPA — B.Tech AI & Data Science",
  },
  {
    icon: GraduationCap,
    value: "Class of 2028",
    label: "Ramco Institute of Technology, Rajapalayam",
  },
] as const;

export default function Awards() {
  return (
    <section
      aria-labelledby="awards-heading"
      className="border-b border-[#D6E0EA]/60 bg-[#101B2D] px-5 py-14 sm:px-8 sm:py-16"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <Reveal>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#D6E0EA]">
            <span className="h-[2px] w-8 shrink-0 bg-[#D4A96A]" aria-hidden="true" />
            Recognition
          </p>
          <h2
            id="awards-heading"
            className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-4xl"
          >
            Ranked nationally,{" "}
            <span className="font-normal text-[#D6E0EA]">twice</span>
            <span className="text-[#D4A96A]">.</span>
          </h2>
          <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[#D6E0EA]">
            All India Ranks in the National Creativity Aptitude Test (NCAT) in
            consecutive years, alongside a B.Tech in Artificial Intelligence
            and Data Science at Ramco Institute of Technology, Rajapalayam
            (expected 2028). Class XII 84% · Class X 81%.
          </p>
        </Reveal>

        <ul
          role="list"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {AWARDS.map((award, i) => (
            <li key={award.label}>
              <Reveal delay={i * 80} className="h-full">
                <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-[#D4A96A]/50 hover:bg-white/[0.06] motion-reduce:transition-none">
                  <award.icon
                    size={22}
                    className="text-[#D4A96A]"
                    aria-hidden="true"
                  />
                  <p className="mt-4 font-display text-3xl font-bold tracking-tight text-white">
                    {award.value}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#D6E0EA]">
                    {award.label}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
