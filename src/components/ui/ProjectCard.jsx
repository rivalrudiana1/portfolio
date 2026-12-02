import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Badge from './Badge';
import { GitHubIcon, ExternalLinkIcon } from './icons';
import { useLanguage } from '../../context/LanguageContext';
import { getRepos } from '../../data/projectUtils';

const ProjectCard = ({ project, onSelect }) => {
  const [imgError, setImgError] = useState(false);
  const { t } = useLanguage();
  const repos = getRepos(project);

  return (
    <motion.article
      aria-labelledby={`project-title-${project.slug}`}
      className="group flex flex-col rounded-2xl bg-white border border-ulbi-silver hover:border-ulbi-orange hover:shadow-xl hover:-translate-y-1 transition-[border-color,box-shadow] duration-300 relative overflow-hidden h-full dark:bg-zinc-900 dark:border-white/10 dark:hover:border-ulbi-orange"
    >
      {/* Cover */}
      {project.image && !imgError ? (
        <div className="relative overflow-hidden">
          <img
            src={project.image}
            alt={`Cover ${project.title}`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full aspect-video object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ulbi-blue/20 to-transparent pointer-events-none" aria-hidden="true"></div>
        </div>
      ) : null}

      <div className="relative z-10 p-5 sm:p-6 md:p-8 pb-0">
        <h3 id={`project-title-${project.slug}`} className="text-lg sm:text-xl md:text-2xl font-bold text-ulbi-blue mb-3 group-hover:text-ulbi-orange-ink dark:group-hover:text-ulbi-orange transition-colors dark:text-white">
          {project.title}
        </h3>
        <p className="text-ulbi-blue/70 text-sm md:text-base leading-relaxed mb-6 font-light dark:text-zinc-400">
          {project.desc}
        </p>
      </div>

      <div className="flex flex-col gap-4 relative z-10 mt-auto p-5 sm:p-6 md:p-8 pt-0">
        <div className="flex flex-wrap gap-2">
          {project.tech.map((techItem) => (
            <Badge key={techItem} variant="outline">
              {techItem}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-5 border-t border-ulbi-silver/60 mt-2 dark:border-white/10">
          {repos.map((repo) => (
            <a
              key={`${repo.label}-${repo.url}`}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-md text-ulbi-blue/70 hover:text-white hover:bg-ulbi-blue transition-colors dark:text-zinc-400 dark:hover:bg-white dark:hover:text-zinc-950"
              title={`Source Code ${repo.label}`}
              aria-label={`${t('card.source')} ${repo.label} — ${project.title}`}
            >
              {GitHubIcon}
            </a>
          ))}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-md text-ulbi-blue/70 hover:text-ulbi-orange-ink dark:hover:text-ulbi-orange hover:bg-ulbi-orange/10 transition-colors dark:text-zinc-400"
              title={t('modal.live')}
              aria-label={`${t('modal.live')} — ${project.title}`}
            >
              {ExternalLinkIcon}
            </a>
          )}

          <span className="ml-auto flex items-center gap-2">
            <Link
              to={`/projects/${project.slug}`}
              className="text-sm text-ulbi-blue/70 font-medium hover:text-ulbi-orange-ink dark:hover:text-ulbi-orange underline-offset-4 hover:underline transition-colors dark:text-zinc-400"
            >
              {t('card.caseStudy')}
            </Link>
            <button
              type="button"
              onClick={() => onSelect?.(project)}
              aria-label={`${t('card.detail')} — ${project.title}`}
              className="text-sm text-ulbi-orange-ink dark:text-ulbi-orange font-medium opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity flex items-center gap-1 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ulbi-orange"
            >
              {t('card.more')}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </span>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
