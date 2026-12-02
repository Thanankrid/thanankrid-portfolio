import React, { useEffect, useState } from 'react';
import {
  X,
  Award,
  Wrench,
  Lightbulb,
  Target,
  ExternalLink,
  Github,
  ChevronLeft,
  ChevronRight,
  Link2,
} from 'lucide-react';
import { UI_LABELS } from '../data/defaultData';
import { Lang, ProjectItem } from '../types/portfolio';
import { SmartImage } from './SmartImage';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, lang, onClose }) => {
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  const images = project
    ? project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.coverImage
        ? [project.coverImage]
        : []
    : [];

  useEffect(() => {
    setActiveImgIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (images.length > 1) {
        if (e.key === 'ArrowRight') setActiveImgIdx((prev) => (prev + 1) % images.length);
        if (e.key === 'ArrowLeft')
          setActiveImgIdx((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, images.length, onClose]);

  if (!project) return null;

  const copy = UI_LABELS[lang].projects.modal;
  const currentImg = images[activeImgIdx] || project.coverImage;
  const allExternalLinks = [
    ...(project.externalLinks || []),
    ...(project.links?.github ? [{ id: 'gh', label: 'GitHub', url: project.links.github }] : []),
    ...(project.links?.demo ? [{ id: 'demo', label: 'Live Demo', url: project.links.demo }] : []),
  ].filter((l) => l.url && l.url.trim().length > 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-zinc-950/75 backdrop-blur-sm animate-fade-up"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-accent/15 text-accent font-semibold">
                {project.year}
              </span>
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {project.roleTag[lang]}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {project.title[lang]}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{project.subtitle[lang]}</p>
          </div>
          <button
            onClick={onClose}
            aria-label={copy.close}
            className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {project.impactBadge[lang] && (
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-accent/10 border border-accent/25 text-accent text-xs font-semibold">
            <Award className="w-4 h-4 shrink-0" />
            <span>{project.impactBadge[lang]}</span>
          </div>
        )}

        {/* Interactive Image Slider */}
        {currentImg && (
          <div className="mt-5 space-y-2.5">
            <div className="relative rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center">
              <img
                src={currentImg}
                alt={project.title[lang]}
                className="w-full max-h-[360px] object-contain"
              />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImgIdx((prev) => (prev - 1 + images.length) % images.length)
                    }
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-zinc-950/65 text-white hover:bg-accent transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveImgIdx((prev) => (prev + 1) % images.length)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-zinc-950/65 text-white hover:bg-accent transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-zinc-950/70 text-white text-[11px] font-medium">
                    {activeImgIdx + 1} / {images.length}
                  </span>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    className={`rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                      activeImgIdx === idx
                        ? 'border-accent'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <SmartImage
                      src={img}
                      alt={`${project.title[lang]} ${idx + 1}`}
                      className="w-16 h-12 rounded-md"
                      compact
                      fallbackLabel={`#${idx + 1}`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="mt-6 space-y-4">
          {project.problem[lang] && (
            <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/50 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1.5">
                <Target className="w-3.5 h-3.5 text-accent" />
                {copy.problem}
              </div>
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {project.problem[lang]}
              </p>
            </div>
          )}

          {project.approach[lang] && (
            <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/50 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-accent" />
                {copy.approach}
              </div>
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {project.approach[lang]}
              </p>
            </div>
          )}

          {project.outcome[lang] && (
            <div className="rounded-xl border border-accent/25 bg-accent/5 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-accent mb-1.5">
                <Award className="w-3.5 h-3.5" />
                {copy.outcome}
              </div>
              <p className="text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
                {project.outcome[lang]}
              </p>
            </div>
          )}

          {project.stack.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-2.5">
                <Wrench className="w-3.5 h-3.5 text-accent" />
                {copy.stack}
              </div>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-medium px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-800/70 text-zinc-700 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {allExternalLinks.length > 0 && (
            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-2.5">
                <Link2 className="w-3.5 h-3.5 text-accent" />
                {copy.links}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {allExternalLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/60 text-xs font-semibold hover:border-accent hover:text-accent transition-colors"
                  >
                    {link.label.toLowerCase().includes('github') ? (
                      <Github className="w-3.5 h-3.5" />
                    ) : (
                      <ExternalLink className="w-3.5 h-3.5" />
                    )}
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
