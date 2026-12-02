import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Badge from './Badge';
import { useLanguage } from '../../context/LanguageContext';
import { GitHubIcon, ExternalLinkIcon } from './icons';
import { getRepos } from '../../data/projectUtils';
import useFocusTrap from '../../hooks/useFocusTrap';

const ProjectModal = ({ project, onClose }) => {
  const dialogRef = useRef(null);
  const { t } = useLanguage();
  const repos = getRepos(project);

  // Fokus: simpan pemicu, kunci Tab, kembalikan fokus saat tutup
  useFocusTrap(dialogRef, Boolean(project));

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey, true);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-ulbi-blue/80 backdrop-blur-md cursor-pointer dark:bg-black/80"
        onClick={onClose}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      />

      {/* Modal Content */}
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative bg-white border border-ulbi-silver rounded-2xl w-full max-w-4xl max-h-[92dvh] overflow-y-auto shadow-2xl dark:bg-zinc-900 dark:border-white/10"
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      >
        {project.image && (
          <img
            src={project.image}
            alt={`Cover ${project.title}`}
            className="w-full aspect-video object-cover"
            loading="lazy"
          />
        )}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-ulbi-grey/80 border border-ulbi-silver text-ulbi-blue/70 hover:text-ulbi-blue hover:bg-ulbi-silver transition-colors z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ulbi-orange dark:bg-zinc-800/90 dark:border-white/15 dark:text-zinc-300 dark:hover:text-white"
          aria-label={t('modal.close')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-5 sm:p-8 md:p-10">
          <div className="mb-6">
            <h2 id="project-modal-title" className="text-2xl sm:text-3xl md:text-4xl font-bold text-ulbi-blue mb-4 pr-10 dark:text-white">{project.title}</h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((techItem) => (
                <Badge key={techItem} variant="outline">
                  {techItem}
                </Badge>
              ))}
            </div>
            <p className="text-base sm:text-lg text-ulbi-blue/80 leading-relaxed font-light dark:text-zinc-300">
              {project.fullDesc || project.desc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 mb-8 border-t border-ulbi-silver/60 pt-8 dark:border-white/10">
            <div className="space-y-8">
              {project.challenge && (
                <div>
                  <h3 className="text-lg font-semibold text-ulbi-blue mb-3 flex items-center gap-2 dark:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-ulbi-orange-ink dark:text-ulbi-orange shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {t('modal.challenge')}
                  </h3>
                  <p className="text-ulbi-blue/70 leading-relaxed font-light dark:text-zinc-400">{project.challenge}</p>
                </div>
              )}

              {project.solution && (
                <div>
                  <h3 className="text-lg font-semibold text-ulbi-blue mb-3 flex items-center gap-2 dark:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#001b59] shrink-0 dark:text-ulbi-orange" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M11.3 1.046A120.1 120.1 0 0112.084 10a119.9 119.9 0 01-3.394 5.053 2 2 0 01-3.38 0A119.9 119.9 0 012 10a119.9 119.9 0 013.31-4.954 2 2 0 013.38 0 120.1 120.1 0 012.61 4.053V1.046a2 2 0 014 0zM10 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                    {t('modal.solution')}
                  </h3>
                  <p className="text-ulbi-blue/70 leading-relaxed font-light dark:text-zinc-400">{project.solution}</p>
                </div>
              )}
            </div>

            <div className="flex flex-col">
              {project.impact && (
                <div className="bg-ulbi-blue/5 border border-ulbi-blue/20 rounded-xl p-5 sm:p-6 mb-8 dark:bg-white/5 dark:border-white/10">
                  <h3 className="text-lg font-semibold text-ulbi-blue mb-3 flex items-center gap-2 dark:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                    </svg>
                    {t('modal.impact')}
                  </h3>
                  <p className="text-ulbi-blue/80 leading-relaxed font-light dark:text-zinc-300">{project.impact}</p>
                </div>
              )}

              {/* Links */}
              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                {repos.map((repo) => (
                  <a
                    key={`${repo.label}-${repo.url}`}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-ulbi-blue hover:bg-[#001b59] text-white font-medium transition-colors shadow-md w-full sm:w-auto dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                  >
                    {GitHubIcon}
                    {repo.label}
                  </a>
                ))}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-ulbi-orange-ink hover:bg-[#933408] text-white font-medium transition-colors shadow-lg shadow-ulbi-orange/20 w-full sm:w-auto"
                  >
                    {ExternalLinkIcon}
                    {t('modal.live')}
                  </a>
                )}
                {project.slug && (
                  <Link
                    to={`/projects/${project.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg border-2 border-ulbi-blue text-ulbi-blue font-medium hover:bg-ulbi-blue hover:text-white transition-colors w-full sm:w-auto dark:border-white/30 dark:text-white dark:hover:bg-white dark:hover:text-zinc-950"
                  >
                    {t('card.caseStudy')} →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  );
};

export default ProjectModal;
