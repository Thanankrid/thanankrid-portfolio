import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Command,
  Copy,
  Cpu,
  Edit3,
  Github,
  GraduationCap,
  Images,
  Layers,
  Link2,
  Linkedin,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Moon,
  Palette,
  Phone,
  Send,
  Sparkles,
  Sun,
  Tv,
  UserCheck,
} from 'lucide-react';
import { AdminModal } from './components/AdminModal';
import { BentoCard } from './components/BentoCard';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CommandPalette } from './components/CommandPalette';
import { MomentsMarquee } from './components/MomentsMarquee';
import { SmartImage } from './components/SmartImage';
import { usePortfolio } from './context/PortfolioContext';
import { UI_LABELS } from './data/defaultData';
import { AccentKey, Lang, ProjectCategory, ProjectItem, SkillCategory } from './types/portfolio';

const ACCENT_OPTIONS: { key: AccentKey; swatch: string; name: string }[] = [
  { key: 'emerald', swatch: 'bg-emerald-500', name: 'Emerald' },
  { key: 'cobalt', swatch: 'bg-blue-500', name: 'Cobalt' },
  { key: 'amber', swatch: 'bg-amber-500', name: 'Amber' },
  { key: 'violet', swatch: 'bg-violet-500', name: 'Violet' },
];

export function App() {
  const { data, isAdmin } = usePortfolio();

  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('portfolio_lang');
    return saved === 'en' || saved === 'th' ? saved : 'th';
  });

  const [dark, setDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('portfolio_theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true;
  });

  const [accent, setAccent] = useState<AccentKey>(() => {
    const saved = localStorage.getItem('portfolio_accent') as AccentKey | null;
    return saved && ['emerald', 'cobalt', 'amber', 'violet'].includes(saved) ? saved : 'emerald';
  });

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeLens, setActiveLens] = useState<number>(0);
  const [showAllTags, setShowAllTags] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [skillFilter, setSkillFilter] = useState<SkillCategory>('all');
  const [journeyTab, setJourneyTab] = useState<'experience' | 'award' | 'cert'>('experience');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [accentOpen, setAccentOpen] = useState(false);

  // Direct email form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topicIdx, setTopicIdx] = useState(0);
  const [messageText, setMessageText] = useState('');
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sent' | 'error'>('idle');

  const labels = UI_LABELS[lang];
  const profile = data.profile[lang];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('portfolio_theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('portfolio_lang', lang);
    document.title = `${profile.name} — Portfolio`;
  }, [lang, profile.name]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
    localStorage.setItem('portfolio_accent', accent);
  }, [accent]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  const copyText = async (value: string, label?: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(label || labels.contact.copied);
    } catch {
      showToast(value);
    }
  };

  const filteredProjects =
    projectFilter === 'all'
      ? data.projects
      : data.projects.filter((p) => p.category === projectFilter);

  const filteredSkillGroups =
    skillFilter === 'all'
      ? data.skills
      : data.skills.filter((g) => g.category === skillFilter);

  const filteredJourney = data.experiences.filter((item) => item.type === journeyTab);

  const handleSendEmailDirect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !messageText.trim()) return;

    setSendingEmail(true);
    setEmailStatus('idle');
    const topic = labels.contact.topics[topicIdx] || labels.contact.topics[0];

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(data.profile.contact.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: senderName.trim(),
          email: senderEmail.trim(),
          topic,
          message: messageText.trim(),
          _subject: `[Portfolio] ${topic} — ${senderName.trim()}`,
          _template: 'table',
        }),
      });

      if (!res.ok) throw new Error('Request failed');
      setEmailStatus('sent');
      setSenderName('');
      setSenderEmail('');
      setMessageText('');
      showToast(labels.contact.sentSuccess);
    } catch {
      setEmailStatus('error');
    } finally {
      setSendingEmail(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 relative overflow-x-hidden">
      {/* Top Scroll Progress Line */}
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-accent z-50 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Subtle Grid & Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]" />
      <div
        className="pointer-events-none fixed -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full blur-[130px] opacity-15 dark:opacity-20"
        style={{ background: 'rgb(var(--accent-rgb))' }}
      />

      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/70 dark:border-zinc-800/70 bg-zinc-50/85 dark:bg-[#09090b]/85 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <a href="#" className="flex items-center gap-2.5 group min-w-0">
            <span className="w-8 h-8 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-sm flex items-center justify-center tracking-tight shrink-0 group-hover:scale-105 transition-transform">
              TC<span className="text-accent">.</span>
            </span>
            <span className="font-semibold text-sm sm:text-[15px] tracking-tight truncate">
              {profile.name}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <a href="#work" className="px-3 py-1.5 rounded-lg hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/60 transition-colors">
              {labels.nav.work}
            </a>
            <a href="#skills" className="px-3 py-1.5 rounded-lg hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/60 transition-colors">
              {labels.nav.skills}
            </a>
            <a href="#journey" className="px-3 py-1.5 rounded-lg hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/60 transition-colors">
              {labels.nav.journey}
            </a>
            <a href="#contact" className="px-3 py-1.5 rounded-lg hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/60 transition-colors">
              {labels.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {isAdmin && (
              <button
                onClick={() => setAdminOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-accent/15 text-accent border border-accent/30 text-xs font-semibold"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{lang === 'th' ? 'จัดการ' : 'Admin'}</span>
              </button>
            )}

            <button
              onClick={() => setCmdOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 text-xs text-zinc-500 dark:text-zinc-400 hover:border-accent/60 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              title="Ctrl + K"
            >
              <Command className="w-3.5 h-3.5" />
              <span>{labels.nav.cmdHint}</span>
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
                Ctrl K
              </kbd>
            </button>

            <button
              onClick={() => setLang((prev) => (prev === 'th' ? 'en' : 'th'))}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 text-xs font-semibold hover:border-accent transition-colors"
              aria-label="Switch language"
            >
              <span className={lang === 'th' ? 'text-accent' : 'text-zinc-400'}>TH</span>
              <span className="text-zinc-300 dark:text-zinc-700">/</span>
              <span className={lang === 'en' ? 'text-accent' : 'text-zinc-400'}>EN</span>
            </button>

            <div className="relative">
              <button
                onClick={() => setAccentOpen((prev) => !prev)}
                className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 hover:border-accent transition-colors"
                aria-label="Accent color"
                title="Accent Color"
              >
                <Palette className="w-4 h-4 text-accent" />
              </button>
              {accentOpen && (
                <div
                  className="absolute right-0 mt-2 p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xl flex items-center gap-1.5 z-50"
                  onMouseLeave={() => setAccentOpen(false)}
                >
                  {ACCENT_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      onClick={() => {
                        setAccent(opt.key);
                        setAccentOpen(false);
                      }}
                      title={opt.name}
                      className={`w-6 h-6 rounded-lg ${opt.swatch} flex items-center justify-center transition-transform hover:scale-110 ${
                        accent === opt.key ? 'ring-2 ring-offset-2 ring-zinc-900 dark:ring-white dark:ring-offset-zinc-900' : ''
                      }`}
                    >
                      {accent === opt.key && <Check className="w-3.5 h-3.5 text-white" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setDark((prev) => !prev)}
              className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 hover:border-accent transition-colors"
              aria-label="Toggle theme"
            >
              {dark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-700" />}
            </button>
          </div>
        </div>

        {/* Mobile Quick Anchor Strip */}
        <div className="flex md:hidden items-center justify-around border-t border-zinc-200/60 dark:border-zinc-800/60 py-2 px-3 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <a href="#work" className="hover:text-accent">{labels.nav.work}</a>
          <a href="#skills" className="hover:text-accent">{labels.nav.skills}</a>
          <a href="#journey" className="hover:text-accent">{labels.nav.journey}</a>
          <a href="#contact" className="hover:text-accent">{labels.nav.contact}</a>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-16 sm:space-y-20">
        
        {/* HERO BENTO GRID */}
        <section className="space-y-4 sm:space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            {/* Left: Main Intro Card + 2x2 Stats */}
            <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5 order-2 lg:order-1">
              <BentoCard className="p-6 sm:p-8 lg:p-9 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/25">
                      <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                      {profile.badge}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                      <MapPin className="w-3.5 h-3.5" />
                      {profile.location}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-accent font-semibold mb-2">
                    {profile.greeting}
                  </p>
                  <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.55rem] font-bold tracking-tight leading-[1.18] text-zinc-900 dark:text-zinc-50">
                    {profile.headline}
                  </h1>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {profile.subheadline}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {(showAllTags
                      ? data.profile.roleTags
                      : data.profile.roleTags.slice(0, 8)
                    ).map((tag, idx) => (
                      <span
                        key={`${tag}-${idx}`}
                        className="text-xs font-medium px-3 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200/70 dark:border-zinc-700/60"
                      >
                        {tag}
                      </span>
                    ))}

                    {data.profile.roleTags.length > 8 && (
                      <button
                        type="button"
                        onClick={() => setShowAllTags((prev) => !prev)}
                        className="text-xs font-semibold px-3 py-1 rounded-lg bg-accent/10 text-accent border border-accent/25 hover:bg-accent/15 transition-colors"
                      >
                        {showAllTags
                          ? lang === 'th'
                            ? 'ย่อลง'
                            : 'Show less'
                          : lang === 'th'
                          ? `+ ดูเพิ่มเติม (${data.profile.roleTags.length - 8})`
                          : `+${data.profile.roleTags.length - 8} more`}
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-zinc-200/70 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                    <a
                      href="#work"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity"
                    >
                      {labels.hero.ctaProjects}
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => copyText(data.profile.contact.email, labels.hero.copied)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm font-semibold hover:border-accent hover:text-accent transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                      {labels.hero.ctaCopyEmail}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={data.profile.contact.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-accent hover:border-accent transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={data.profile.contact.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-accent hover:border-accent transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </BentoCard>

              {/* 2x2 Stats Grid (ดึงข้อมูลจาก data.profile.stats แก้ผ่าน Admin ได้) */}
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                {(data.profile.stats && data.profile.stats.length > 0
                  ? data.profile.stats
                  : [
                      {
                        id: 'stat-gpax',
                        icon: 'graduation' as const,
                        topTag: 'CS Year 3',
                        value: { th: profile.gpax.split(' ')[0], en: profile.gpax.split(' ')[0] },
                        label: { th: profile.gpaxLabel, en: profile.gpaxLabel },
                      },
                      {
                        id: 'stat-grants',
                        icon: 'award' as const,
                        topTag: '2026',
                        value: { th: profile.grantsValue, en: profile.grantsValue },
                        label: { th: profile.grantsLabel, en: profile.grantsLabel },
                      },
                      {
                        id: 'stat-hackathon',
                        icon: 'sparkles' as const,
                        topTag: 'NIA',
                        value: { th: profile.hackathonValue, en: profile.hackathonValue },
                        label: { th: profile.hackathonLabel, en: profile.hackathonLabel },
                      },
                      {
                        id: 'stat-media',
                        icon: 'tv' as const,
                        topTag: 'CH 34',
                        value: { th: profile.mediaValue, en: profile.mediaValue },
                        label: { th: profile.mediaLabel, en: profile.mediaLabel },
                      },
                    ]
                ).map((stat) => (
                  <BentoCard key={stat.id} className="p-4 sm:p-5">
                    <div className="flex items-center justify-between text-zinc-400 mb-1.5">
                      {stat.icon === 'graduation' ? (
                        <GraduationCap className="w-4 h-4 text-accent" />
                      ) : stat.icon === 'award' ? (
                        <Award className="w-4 h-4 text-accent" />
                      ) : stat.icon === 'sparkles' ? (
                        <Sparkles className="w-4 h-4 text-accent" />
                      ) : stat.icon === 'tv' ? (
                        <Tv className="w-4 h-4 text-accent" />
                      ) : (
                        <Code2 className="w-4 h-4 text-accent" />
                      )}
                      <span className="text-[11px] font-medium">{stat.topTag}</span>
                    </div>
                    <div className="text-base sm:text-lg font-bold tracking-tight">
                      {stat.value[lang]}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {stat.label[lang]}
                    </div>
                  </BentoCard>
                ))}
              </div>
            </div>

            {/* Right: Full-Height Prominent Portrait */}
            <div className="lg:col-span-5 flex flex-col order-1 lg:order-2">
              <BentoCard className="p-2.5 flex-1 min-h-[360px] lg:min-h-[520px]">
                <div className="relative w-full h-full min-h-[350px] lg:min-h-[510px] rounded-xl overflow-hidden bg-zinc-900">
                  <SmartImage
                    src={data.profile.avatar}
                    alt={profile.name}
                    objectPosition="object-top"
                    className="w-full h-full object-cover object-top"
                    fallbackLabel={profile.name}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/45 to-transparent p-4 sm:p-5 text-white">
                    <div className="text-base sm:text-lg font-bold tracking-tight">
                      {profile.name} ({profile.nickname})
                    </div>
                    <div className="text-xs text-zinc-300 mt-0.5">{profile.university}</div>
                  </div>
                </div>
              </BentoCard>
            </div>
          </div>

        {/* 3-Hat Focus Strip */}
          <BentoCard className="p-4 sm:p-5">
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-5">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 shrink-0">
                <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mr-1 shrink-0">
                  {labels.hero.lensesHeading}:
                </span>
                {data.profile.lenses.map((lens, idx) => (
                  <button
                    key={lens.key}
                    onClick={() => setActiveLens(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                      (data.profile.lenses[activeLens] ? activeLens : 0) === idx
                        ? 'bg-accent text-white shadow-sm'
                        : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:text-accent'
                    }`}
                  >
                    {lens.label}
                  </button>
                ))}
              </div>

              {(() => {
                const currentLens =
                  data.profile.lenses[activeLens] || data.profile.lenses[0];
                if (!currentLens) return null;
                return (
                  <div className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 flex-1 text-left leading-relaxed md:border-l md:border-zinc-200 dark:md:border-zinc-800 md:pl-5">
                    <span className="font-bold text-zinc-900 dark:text-zinc-100 mr-2">
                      {currentLens.title[lang]} —
                    </span>
                    <span>{currentLens.desc[lang]}</span>
                  </div>
                );
              })()}
            </div>
          </BentoCard>
        </section>

        {/* WORK & CASE STUDIES */}
        <section id="work" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">{labels.projects.heading}</h2>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">
                {labels.projects.subheading}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-zinc-200/60 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 self-start">
              {(['all', 'web-ui', 'iot-system', 'ux-dataviz', 'hackathon', 'other'] as ProjectCategory[]).map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setProjectFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      projectFilter === cat
                        ? 'bg-white dark:bg-zinc-800 text-accent shadow-sm'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    {labels.projects.filters[cat]}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredProjects.map((project) => {
              const photoCount = project.gallery?.length || (project.coverImage ? 1 : 0);
              const linkCount =
                (project.externalLinks?.length || 0) +
                (project.links?.github ? 1 : 0) +
                (project.links?.demo ? 1 : 0);

              return (
                <BentoCard
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="p-5 cursor-pointer group hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative rounded-xl overflow-hidden mb-4">
                      <SmartImage
                        src={project.coverImage}
                        alt={project.title[lang]}
                        className="w-full h-44 group-hover:scale-105 transition-transform duration-500"
                        compact
                        fallbackLabel={project.title[lang]}
                      />
                      {photoCount > 1 && (
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-zinc-950/75 text-white text-[11px] font-medium backdrop-blur-sm">
                          <Images className="w-3 h-3" />
                          {photoCount}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                        {project.year}
                      </span>
                      <span className="text-xs font-medium text-accent truncate">
                        {project.impactBadge[lang]}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 group-hover:text-accent transition-colors">
                      {project.title[lang]}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      {project.roleTag[lang]}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-3">
                      {project.summary[lang]}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-zinc-200/70 dark:border-zinc-800/80">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800/70 text-zinc-600 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 group-hover:text-accent transition-colors">
                      <span className="inline-flex items-center gap-1.5">
                        {labels.projects.readCaseStudy}
                        {linkCount > 0 && (
                          <span className="inline-flex items-center gap-0.5 text-[11px] text-accent">
                            <Link2 className="w-3 h-3" />
                            {linkCount}
                          </span>
                        )}
                      </span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </BentoCard>
              );
            })}
          </div>

          {/* GitHub Repositories Strip */}
          <BentoCard className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent shrink-0">
                <Github className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold">{labels.projects.githubBannerTitle}</h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                  {labels.projects.githubBannerDesc}
                </p>
              </div>
            </div>
            <a
              href={data.profile.contact.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs sm:text-sm font-semibold hover:border-accent hover:text-accent transition-colors self-start sm:self-auto shrink-0"
            >
              {labels.projects.githubBannerBtn}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </BentoCard>
        </section>

        {/* AUTO-SCROLLING MOMENTS MARQUEE */}
        <MomentsMarquee items={data.marquee} lang={lang} />

        {/* SKILLS MATRIX */}
        <section id="skills" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">{labels.skills.heading}</h2>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">{labels.skills.subheading}</p>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-zinc-200/60 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 self-start">
              {(['all', 'frontend', 'fullstack', 'iot-ai'] as SkillCategory[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSkillFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    skillFilter === cat
                      ? 'bg-white dark:bg-zinc-800 text-accent shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {labels.skills.filters[cat]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {filteredSkillGroups.map((group) => (
              <BentoCard key={group.id} className="p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="p-2 rounded-xl bg-accent/10 text-accent">
                    {group.category === 'frontend' ? (
                      <Layers className="w-4 h-4" />
                    ) : group.category === 'fullstack' ? (
                      <Code2 className="w-4 h-4" />
                    ) : (
                      <Cpu className="w-4 h-4" />
                    )}
                  </span>
                  <h3 className="text-base font-bold">{group.title[lang]}</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {group.items.map((skill) => (
                    <div
                      key={skill.id}
                      className="p-3 rounded-xl border border-zinc-200/70 dark:border-zinc-800/80 bg-zinc-50/60 dark:bg-zinc-950/40"
                    >
                      <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        {skill.name}
                      </div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{skill.note[lang]}</div>
                    </div>
                  ))}
                </div>
              </BentoCard>
            ))}
          </div>
        </section>

        {/* JOURNEY: EXPERIENCE, AWARDS & CERTS */}
        <section id="journey" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">{labels.journey.heading}</h2>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">{labels.journey.subheading}</p>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-zinc-200/60 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 self-start">
              {(['experience', 'award', 'cert'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setJourneyTab(tab)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    journeyTab === tab
                      ? 'bg-white dark:bg-zinc-800 text-accent shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {tab === 'experience' ? (
                    <Briefcase className="w-3.5 h-3.5" />
                  ) : tab === 'award' ? (
                    <Award className="w-3.5 h-3.5" />
                  ) : (
                    <UserCheck className="w-3.5 h-3.5" />
                  )}
                  {labels.journey.tabs[tab]}
                </button>
              ))}
            </div>
          </div>
<div className="columns-1 md:columns-2 gap-4 space-y-4">
            {filteredJourney.map((item) => (
              <BentoCard key={item.id} className="p-5 sm:p-6 break-inside-avoid">
                {item.image && (
                  <SmartImage
                    src={item.image}
                    alt={item.title[lang]}
                    objectFit="none"
                    className="w-full h-auto block rounded-xl mb-4"
                    compact
                    fallbackLabel={item.title[lang]}
                  />
                )}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">
                    {item.period}
                  </span>
                  {item.highlight?.[lang] && (
                    <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      {item.highlight[lang]}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">{item.title[lang]}</h3>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">{item.org[lang]}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.detail[lang]}
                </p>
              </BentoCard>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <BentoCard className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">{labels.contact.heading}</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {labels.contact.subheading}
                </p>

                <div className="mt-6 space-y-3">
                  <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    {labels.contact.directTitle}
                  </div>

                  <button
                    onClick={() => copyText(data.profile.contact.email)}
                    className="w-full flex items-center justify-between gap-3 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-accent transition-colors text-left group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="w-4 h-4 text-accent shrink-0" />
                      <span className="text-sm font-medium truncate">{data.profile.contact.email}</span>
                    </div>
                    <span className="text-xs font-medium text-zinc-400 group-hover:text-accent shrink-0">
                      {labels.contact.copyEmail}
                    </span>
                  </button>

                  <button
                    onClick={() => copyText(data.profile.contact.phone)}
                    className="w-full flex items-center justify-between gap-3 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-accent transition-colors text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-accent shrink-0" />
                      <span className="text-sm font-medium">{data.profile.contact.phone}</span>
                    </div>
                    <span className="text-xs font-medium text-zinc-400 group-hover:text-accent">
                      {labels.contact.copyPhone}
                    </span>
                  </button>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-200/70 dark:border-zinc-800/80 flex flex-wrap gap-2.5">
                <a
                  href={data.profile.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs font-semibold hover:border-accent hover:text-accent transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
                <a
                  href={data.profile.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs font-semibold hover:border-accent hover:text-accent transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
                <a
                  href={data.profile.contact.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs font-semibold hover:border-accent hover:text-accent transition-colors"
                >
                  @thanan.chn
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </BentoCard>

            {/* Direct Email Form */}
            <BentoCard className="lg:col-span-7 p-6 sm:p-8">
              <h3 className="text-lg font-bold">{labels.contact.formTitle}</h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                {labels.contact.formHint}
              </p>

              <form onSubmit={handleSendEmailDirect} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
                      {labels.contact.nameLabel}
                    </label>
                    <input
                      required
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={labels.contact.namePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
                      {labels.contact.emailLabel}
                    </label>
                    <input
                      required
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder={labels.contact.emailPlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
                    {labels.contact.topicLabel}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {labels.contact.topics.map((topic, idx) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setTopicIdx(idx)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                          topicIdx === idx
                            ? 'bg-accent/15 border-accent text-accent'
                            : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400'
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
                    {labels.contact.messageLabel}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder={labels.contact.messagePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 text-sm focus:outline-none focus:border-accent resize-none"
                  />
                </div>

                {emailStatus === 'sent' && (
                  <div className="p-3 rounded-xl bg-accent/10 border border-accent/30 text-accent text-xs font-semibold flex items-center gap-2">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>{labels.contact.sentSuccess}</span>
                  </div>
                )}

                {emailStatus === 'error' && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-medium">
                    {labels.contact.sentError}
                  </div>
                )}

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={sendingEmail}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:opacity-90 disabled:opacity-60 transition-opacity"
                  >
                    {sendingEmail ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    {sendingEmail ? labels.contact.sendingBtn : labels.contact.sendMailBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        `[${labels.contact.topics[topicIdx]}] From: ${senderName || '-'} (${senderEmail || '-'})\n${messageText}`
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 text-sm font-semibold hover:border-accent hover:text-accent transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                    {labels.contact.copyMsgBtn}
                  </button>
                </div>
              </form>
            </BentoCard>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-zinc-200/70 dark:border-zinc-800/70 py-7 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <span>{labels.footer.copyright}</span>
          <button
            onClick={() => setAdminOpen(true)}
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-accent transition-colors"
          >
            <Lock className="w-3 h-3" />
            <span>{labels.footer.adminBtn}</span>
          </button>
        </div>
      </footer>

      {/* Case Study Modal */}
      <CaseStudyModal project={selectedProject} lang={lang} onClose={() => setSelectedProject(null)} />

      {/* Admin CRUD Modal */}
      <AdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        lang={lang}
        onNotify={showToast}
      />

      {/* Command Palette */}
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'th' ? 'en' : 'th'))}
        dark={dark}
        onToggleTheme={() => setDark((prev) => !prev)}
        accent={accent}
        onChangeAccent={setAccent}
        onCopyEmail={() => copyText(data.profile.contact.email)}
        onOpenProject={(p) => setSelectedProject(p)}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold shadow-xl flex items-center gap-2 animate-fade-up">
          <Check className="w-4 h-4 text-accent" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
