import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  ArrowRight,
  Sun,
  Moon,
  Languages,
  Copy,
  Github,
  Linkedin,
  FolderOpen,
  Palette,
  Lock,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { UI_LABELS } from '../data/defaultData';
import { AccentKey, Lang, ProjectItem } from '../types/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onToggleLang: () => void;
  dark: boolean;
  onToggleTheme: () => void;
  accent: AccentKey;
  onChangeAccent: (a: AccentKey) => void;
  onCopyEmail: () => void;
  onOpenProject: (p: ProjectItem) => void;
  onOpenAdmin: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  sublabel?: string;
  icon: React.ReactNode;
  action: () => void;
}

const ACCENTS: { key: AccentKey; label: string }[] = [
  { key: 'emerald', label: 'Emerald' },
  { key: 'cobalt', label: 'Cobalt' },
  { key: 'amber', label: 'Amber' },
  { key: 'violet', label: 'Violet' },
];

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  lang,
  onToggleLang,
  dark,
  onToggleTheme,
  accent,
  onChangeAccent,
  onCopyEmail,
  onOpenProject,
  onOpenAdmin,
}) => {
  const [query, setQuery] = useState('');
  const { data } = usePortfolio();
  const copy = UI_LABELS[lang];

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const commands = useMemo<CommandItem[]>(() => {
    const jumpTo = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const items: CommandItem[] = [
      {
        id: 'nav-work',
        group: copy.cmd.sections,
        label: copy.nav.work,
        icon: <ArrowRight className="w-4 h-4" />,
        action: () => jumpTo('work'),
      },
      {
        id: 'nav-skills',
        group: copy.cmd.sections,
        label: copy.nav.skills,
        icon: <ArrowRight className="w-4 h-4" />,
        action: () => jumpTo('skills'),
      },
      {
        id: 'nav-journey',
        group: copy.cmd.sections,
        label: copy.nav.journey,
        icon: <ArrowRight className="w-4 h-4" />,
        action: () => jumpTo('journey'),
      },
      {
        id: 'nav-contact',
        group: copy.cmd.sections,
        label: copy.nav.contact,
        icon: <ArrowRight className="w-4 h-4" />,
        action: () => jumpTo('contact'),
      },
      ...data.projects.map((p) => ({
        id: `proj-${p.id}`,
        group: copy.cmd.projects,
        label: p.title[lang],
        sublabel: p.impactBadge[lang],
        icon: <FolderOpen className="w-4 h-4 text-accent" />,
        action: () => {
          onClose();
          onOpenProject(p);
        },
      })),
      {
        id: 'pref-lang',
        group: copy.cmd.preferences,
        label: lang === 'th' ? 'Switch to English (EN)' : 'เปลี่ยนเป็นภาษาไทย (TH)',
        icon: <Languages className="w-4 h-4 text-accent" />,
        action: () => {
          onToggleLang();
          onClose();
        },
      },
      {
        id: 'pref-theme',
        group: copy.cmd.preferences,
        label: dark
          ? lang === 'th'
            ? 'โหมดสว่าง (Light Mode)'
            : 'Light Mode'
          : lang === 'th'
            ? 'โหมดมืด (Dark Mode)'
            : 'Dark Mode',
        icon: dark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />,
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      ...ACCENTS.map((a) => ({
        id: `accent-${a.key}`,
        group: copy.cmd.preferences,
        label: `${lang === 'th' ? 'สีธีม' : 'Accent'}: ${a.label}${accent === a.key ? ' ✓' : ''}`,
        icon: <Palette className="w-4 h-4" />,
        action: () => {
          onChangeAccent(a.key);
          onClose();
        },
      })),
      {
        id: 'act-email',
        group: copy.cmd.actions,
        label: `${copy.hero.ctaCopyEmail} (${data.profile.contact.email})`,
        icon: <Copy className="w-4 h-4 text-accent" />,
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-github',
        group: copy.cmd.actions,
        label: 'GitHub',
        icon: <Github className="w-4 h-4" />,
        action: () => {
          window.open(data.profile.contact.github, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: copy.cmd.actions,
        label: 'LinkedIn',
        icon: <Linkedin className="w-4 h-4" />,
        action: () => {
          window.open(data.profile.contact.linkedin, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'act-admin',
        group: copy.cmd.actions,
        label: lang === 'th' ? 'จัดการข้อมูล (Admin)' : 'Admin Dashboard',
        icon: <Lock className="w-4 h-4 text-accent" />,
        action: () => {
          onClose();
          onOpenAdmin();
        },
      },
    ];

    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || (i.sublabel && i.sublabel.toLowerCase().includes(q))
    );
  }, [
    query,
    lang,
    dark,
    accent,
    copy,
    data,
    onClose,
    onToggleLang,
    onToggleTheme,
    onChangeAccent,
    onCopyEmail,
    onOpenProject,
    onOpenAdmin,
  ]);

  if (!open) return null;

  const groups = Array.from(new Set(commands.map((c) => c.group)));

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-zinc-950/65 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800">
          <Search className="w-4 h-4 text-zinc-400 shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.cmd.placeholder}
            className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none"
          />
          <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-700 text-zinc-400">
            ESC
          </kbd>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {commands.length === 0 ? (
            <p className="text-center text-sm text-zinc-500 py-8">{copy.cmd.noResults}</p>
          ) : (
            groups.map((group) => (
              <div key={group} className="mb-2 last:mb-0">
                <div className="px-3 py-1.5 text-[11px] font-semibold text-zinc-400">{group}</div>
                {commands
                  .filter((c) => c.group === group)
                  .map((cmd) => (
                    <button
                      key={cmd.id}
                      onClick={cmd.action}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-zinc-400 shrink-0">{cmd.icon}</span>
                        <span className="truncate font-medium">{cmd.label}</span>
                      </div>
                      {cmd.sublabel && (
                        <span className="text-xs text-zinc-400 shrink-0 hidden sm:inline">
                          {cmd.sublabel}
                        </span>
                      )}
                    </button>
                  ))}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
