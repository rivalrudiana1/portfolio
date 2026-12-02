import { useLanguage } from '../../context/LanguageContext';

// Strip teknologi statis di bawah hero. DESIGN.md mematikan marquee tanpa henti;
// isinya (20 chip) tetap tampil penuh sebagai daftar singkat yang bisa dipindai.
const TechMarquee = () => {
  const { skills } = useLanguage();
  const items = [...new Set(skills.flatMap((g) => g.skills))];

  return (
    <div className="border-y border-ulbi-silver/60 bg-white/60 py-4 dark:border-white/10 dark:bg-zinc-950/60">
      <ul className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap justify-center gap-2 sm:gap-3">
        {items.map((tech) => (
          <li
            key={tech}
            className="inline-flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-full border border-ulbi-blue/15 bg-white/70 text-sm font-medium text-ulbi-blue/80 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-ulbi-orange" aria-hidden="true" />
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TechMarquee;
