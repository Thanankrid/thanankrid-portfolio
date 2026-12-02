import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpToLine,
  Check,
  Download,
  Edit3,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { GitHubPublishConfig, usePortfolio } from "../context/PortfolioContext";
import {
  ExperienceItem,
  ExternalLink,
  JourneyType,
  Lang,
  MarqueeItem,
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  SkillGroup,
  SkillItem,
} from "../types/portfolio";
import { compressImageFile } from "../utils/crypto";
import { SmartImage } from "./SmartImage";

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onNotify: (msg: string) => void;
}

type AdminTab =
  | "projects"
  | "journey"
  | "skills"
  | "marquee"
  | "profile"
  | "publish";

const EMPTY_PROJECT = (): ProjectItem => ({
  id: `proj-${Date.now()}`,
  category: "web-ui",
  year: new Date().getFullYear().toString(),
  coverImage: "",
  gallery: [],
  title: { th: "", en: "" },
  subtitle: { th: "", en: "" },
  roleTag: { th: "Frontend · UX/UI", en: "Frontend · UX/UI" },
  impactBadge: { th: "", en: "" },
  summary: { th: "", en: "" },
  problem: { th: "", en: "" },
  approach: { th: "", en: "" },
  outcome: { th: "", en: "" },
  stack: ["React", "TypeScript", "Tailwind CSS"],
  links: { github: "", demo: "" },
});

const EMPTY_EXPERIENCE = (type: JourneyType): ExperienceItem => ({
  id: `exp-${Date.now()}`,
  period: new Date().getFullYear().toString(),
  type,
  image: "",
  title: { th: "", en: "" },
  org: { th: "", en: "" },
  detail: { th: "", en: "" },
  highlight: { th: "", en: "" },
});

export const AdminModal: React.FC<AdminModalProps> = ({
  open,
  onClose,
  lang,
  onNotify,
}) => {
  const {
    data,
    isAdmin,
    hasLocalDraft,
    verifyPasscode,
    logoutAdmin,
    changePasscode,
    updateProfile,
    addProject,
    updateProject,
    deleteProject,
    reorderProject,
    addExperience,
    updateExperience,
    deleteExperience,
    reorderExperience,
    addSkillGroup,
    deleteSkillGroup,
    reorderSkillGroup,
    addSkillItem,
    updateSkillItem,
    deleteSkillItem,
    reorderSkillItem,
    addMarqueeItem,
    deleteMarqueeItem,
    reorderMarqueeItem,
    exportJson,
    importJson,
    resetToDefault,
    syncFromLiveJson,
    publishToGitHub,
  } = usePortfolio();

  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState(false);
  const [tab, setTab] = useState<AdminTab>("projects");

  // Project editing state
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(
    null,
  );
  const [isNewProject, setIsNewProject] = useState(false);
  const [stackInput, setStackInput] = useState("");

  // Journey editing state
  const [journeyFilter, setJourneyFilter] = useState<JourneyType>("experience");
  const [editingExp, setEditingExp] = useState<ExperienceItem | null>(null);
  const [isNewExp, setIsNewExp] = useState(false);

  // Skill editing state
  const [newGroupTitleTh, setNewGroupTitleTh] = useState("");
  const [newGroupTitleEn, setNewGroupTitleEn] = useState("");
  const [newGroupCat, setNewGroupCat] =
    useState<Exclude<SkillCategory, "all">>("frontend");
  const [editingSkillTarget, setEditingSkillTarget] = useState<{
    groupId: string;
    item: SkillItem;
    isNew: boolean;
  } | null>(null);

  // Publish & security state
  const [ghConfig, setGhConfig] = useState<GitHubPublishConfig>(() => {
    try {
      const saved = localStorage.getItem("portfolio_gh_cfg");
      if (saved) return JSON.parse(saved) as GitHubPublishConfig;
    } catch {
      // ignore
    }
    return {
      owner: "Thanankrid",
      repo: "portfolio",
      branch: "main",
      token: "",
    };
  });
  const [publishing, setPublishing] = useState(false);
  const [publishResult, setPublishResult] = useState<string | null>(null);
  const [newPass, setNewPass] = useState("");

  // Marquee new item state
  const [newMarqueeImg, setNewMarqueeImg] = useState("");
  const [newMarqueeCapTh, setNewMarqueeCapTh] = useState("");
  const [newMarqueeCapEn, setNewMarqueeCapEn] = useState("");

  // Extra link draft in project form
  const [linkLabelDraft, setLinkLabelDraft] = useState("");
  const [linkUrlDraft, setLinkUrlDraft] = useState("");

  if (!open) return null;

  const t = (th: string, en: string) => (lang === "th" ? th : en);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await verifyPasscode(passcode);
    if (ok) {
      setAuthError(false);
      setPasscode("");
      onNotify(t("เข้าสู่โหมดแอดมินแล้ว", "Admin mode unlocked"));
    } else {
      setAuthError(true);
    }
  };

  const handleImageUpload = async (
    file: File | undefined,
    onDone: (dataUrl: string) => void,
  ) => {
    if (!file) return;

    let targetFile = file;
    const lowerName = file.name.toLowerCase();

    // แปลงไฟล์ .HEIC / .HEIF จาก iPhone เป็น .JPG อัตโนมัติ
    if (lowerName.endsWith(".heic") || lowerName.endsWith(".heif")) {
      try {
        onNotify(
          t("กำลังแปลงไฟล์ .HEIC เป็น .JPG...", "Converting HEIC to JPG..."),
        );
        const converted = await heic2any({
          blob: file,
          toType: "image/jpeg",
          quality: 0.9,
        });
        const jpegBlob = Array.isArray(converted) ? converted[0] : converted;
        const newName = file.name.replace(/\.(heic|heif)$/i, ".jpg");
        targetFile = new File([jpegBlob], newName, { type: "image/jpeg" });
      } catch (err) {
        console.error("HEIC conversion error:", err);
        onNotify(
          t(
            "แปลงไฟล์ .HEIC ไม่สำเร็จ กรุณาลองแปลงเป็น .JPG ก่อนอัปโหลดครับ",
            "Failed to convert HEIC file. Please convert to JPG first.",
          ),
        );
        return;
      }
    }

    try {
      const compressed = await compressImageFile(targetFile);
      onDone(compressed);
      onNotify(t("อัปโหลดและย่อรูปเรียบร้อย", "Image loaded & compressed"));
    } catch (err) {
      console.error("Image upload error:", err);

      // กรณีย่อรูปไม่ผ่าน (เช่น ไฟล์ .SVG หรือ .GIF) แต่ไฟล์เล็กกว่า 1.5MB ให้โหลดตรงแทน
      if (targetFile.size <= 1.5 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            onDone(reader.result);
            onNotify(t("อัปโหลดรูปเรียบร้อย", "Image loaded"));
          }
        };
        reader.onerror = () => {
          onNotify(
            t(
              "ไม่สามารถอ่านไฟล์รูปได้ (ไฟล์อาจเสียหาย)",
              "Could not read image file",
            ),
          );
        };
        reader.readAsDataURL(targetFile);
        return;
      }

      onNotify(
        t(
          "ไม่สามารถอ่านไฟล์รูปได้ (ลองใช้ไฟล์ .JPG หรือ .PNG ขนาดไม่เกิน 5MB)",
          "Could not read image file (try JPG/PNG under 5MB)",
        ),
      );
    }
  };

  const openNewProjectForm = () => {
    const fresh = EMPTY_PROJECT();
    setEditingProject(fresh);
    setStackInput(fresh.stack.join(", "));
    setIsNewProject(true);
  };

  const openEditProjectForm = (p: ProjectItem) => {
    setEditingProject({ ...p, gallery: p.gallery ? [...p.gallery] : [] });
    setStackInput(p.stack.join(", "));
    setIsNewProject(false);
  };

  const saveProjectForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    const cleanedStack = stackInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    // ถ้ามีลิงก์พิมพ์ค้างอยู่ในช่อง draft ให้ดึงมารวมให้อัตโนมัติตอนกดบันทึก
    const finalExternalLinks: ExternalLink[] = [
      ...(editingProject.externalLinks || []),
    ];
    if (linkUrlDraft.trim()) {
      const rawUrl = linkUrlDraft.trim();
      const normalizedUrl = /^https?:\/\//i.test(rawUrl)
        ? rawUrl
        : `https://${rawUrl}`;
      finalExternalLinks.push({
        id: `lnk-${Date.now()}`,
        label: linkLabelDraft.trim() || 'External Link',
        url: normalizedUrl,
      });
    }

    const finalProj: ProjectItem = {
      ...editingProject,
      title: {
        th: editingProject.title.th || editingProject.title.en,
        en: editingProject.title.en || editingProject.title.th,
      },
      stack: cleanedStack,
      externalLinks: finalExternalLinks,
      links:
        editingProject.links?.github || editingProject.links?.demo
          ? editingProject.links
          : undefined,
    };

    if (isNewProject) {
      addProject(finalProj);
      onNotify(t('เพิ่มผลงานใหม่แล้ว', 'Project added'));
    } else {
      updateProject(finalProj.id, finalProj);
      onNotify(t('บันทึกการแก้ไขผลงานแล้ว', 'Project updated'));
    }

    setLinkLabelDraft('');
    setLinkUrlDraft('');
    setEditingProject(null);
  };

  const saveExpForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExp) return;
    const cleaned: ExperienceItem = {
      ...editingExp,
      title: {
        th: editingExp.title.th || editingExp.title.en,
        en: editingExp.title.en || editingExp.title.th,
      },
      highlight:
        editingExp.highlight?.th || editingExp.highlight?.en
          ? editingExp.highlight
          : undefined,
    };
    if (isNewExp) {
      addExperience(cleaned);
      onNotify(t("เพิ่มรายการใหม่แล้ว", "Item added"));
    } else {
      updateExperience(cleaned.id, cleaned);
      onNotify(t("อัปเดตรายการแล้ว", "Item updated"));
    }
    setEditingExp(null);
  };

  const handleDownloadJson = () => {
    const json = exportJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-data.json";
    a.click();
    URL.revokeObjectURL(url);
    onNotify(
      t("ดาวน์โหลด portfolio-data.json แล้ว", "Downloaded portfolio-data.json"),
    );
  };

  const handleImportJsonFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importJson(reader.result as string);
        onNotify(t("นำเข้าข้อมูลสำเร็จ", "Imported portfolio data"));
      } catch {
        onNotify(t("ไฟล์ JSON ไม่ถูกต้อง", "Invalid JSON file"));
      }
    };
    reader.readAsText(file);
  };

  const handlePublishGitHub = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ghConfig.token || !ghConfig.owner || !ghConfig.repo) {
      setPublishResult(
        t(
          "กรุณากรอก Owner, Repo และ Token ให้ครบ",
          "Please fill Owner, Repo, and Token",
        ),
      );
      return;
    }
    setPublishing(true);
    setPublishResult(null);
    try {
      localStorage.setItem(
        "portfolio_gh_cfg",
        JSON.stringify({ ...ghConfig, token: ghConfig.token }),
      );
      const url = await publishToGitHub(ghConfig);
      setPublishResult(
        `${t("เผยแพร่ขึ้น GitHub สำเร็จ!", "Published to GitHub!")} (${url})`,
      );
      onNotify(t("บันทึกขึ้น GitHub แล้ว", "Published to GitHub"));
    } catch (err) {
      setPublishResult(err instanceof Error ? err.message : "Publish failed");
    } finally {
      setPublishing(false);
    }
  };

  const handleChangePasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass.trim().length < 4) {
      onNotify(
        t(
          "รหัสผ่านต้องมีอย่างน้อย 4 ตัวอักษร",
          "Passcode must be at least 4 characters",
        ),
      );
      return;
    }
    await changePasscode(newPass);
    setNewPass("");
    onNotify(
      t(
        "เปลี่ยนรหัสผ่านแอดมินแล้ว (อย่าลืม Publish หรือ Export เพื่ออัปเดตบนเว็บจริง)",
        "Passcode updated (publish or export to apply live)",
      ),
    );
  };

  const filteredExperiences = data.experiences.filter(
    (e) => e.type === journeyFilter,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-zinc-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden animate-fade-up">
        {/* Header */}
        <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-accent/10 text-accent">
              <Lock className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-base font-bold">
                {t("จัดการข้อมูล Portfolio (Admin)", "Portfolio Admin")}
              </h2>
              {isAdmin && (
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {hasLocalDraft
                    ? t(
                        "มีรายการแก้ไขที่บันทึกบนเครื่องแล้ว (รอ Publish ขึ้นเว็บจริง)",
                        "Unsaved draft stored locally",
                      )
                    : t(
                        "ข้อมูลซิงค์กับไฟล์ล่าสุดแล้ว",
                        "Synced with live data",
                      )}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                onClick={logoutAdmin}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:border-red-400 hover:text-red-500 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                {t("ล็อกเอาท์", "Lock")}
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Auth Gate */}
        {!isAdmin ? (
          <form
            onSubmit={handleLogin}
            className="p-8 max-w-md mx-auto w-full space-y-4"
          >
            <div className="text-center space-y-1.5">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mx-auto mb-3">
                <KeyRound className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">
                {t("ยืนยันสิทธิ์แอดมิน", "Admin Verification")}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400"></p>
            </div>

            <input
              type="password"
              autoFocus
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                setAuthError(false);
              }}
              placeholder={t("รหัสผ่านแอดมิน...", "Admin passcode...")}
              className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm focus:outline-none focus:border-accent"
            />
            {authError && (
              <p className="text-xs text-red-500 font-medium">
                {t("รหัสผ่านไม่ถูกต้อง", "Incorrect passcode")}
              </p>
            )}
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              {t("เข้าสู่โหมดจัดการ", "Unlock Admin")}
            </button>
          </form>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div className="px-5 py-2.5 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-1.5 bg-zinc-50/70 dark:bg-zinc-950/40">
              {(
                [
                  {
                    id: "projects",
                    label: t(
                      `ผลงาน (${data.projects.length})`,
                      `Projects (${data.projects.length})`,
                    ),
                  },
                  {
                    id: "journey",
                    label: t(
                      `ประสบการณ์/รางวัล (${data.experiences.length})`,
                      `Journey (${data.experiences.length})`,
                    ),
                  },
                  {
                    id: "skills",
                    label: t(
                      `ทักษะ (${data.skills.length})`,
                      `Skills (${data.skills.length})`,
                    ),
                  },
                  {
                    id: "marquee",
                    label: t(
                      `รูปเลื่อน (${data.marquee.length})`,
                      `Marquee (${data.marquee.length})`,
                    ),
                  },
                  { id: "profile", label: t("ข้อมูลส่วนตัว", "Profile") },
                  {
                    id: "publish",
                    label: t("เผยแพร่ & รหัสผ่าน", "Publish & Security"),
                  },
                ] as { id: AdminTab; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setTab(item.id);
                    setEditingProject(null);
                    setEditingExp(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    tab === item.id
                      ? "bg-accent text-white shadow-sm"
                      : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {/* TAB 1: PROJECTS CRUD + REORDER */}
              {tab === "projects" && !editingProject && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {t(
                        "กดปุ่มลูกศร ขึ้น / ลง เพื่อจัดลำดับการแสดงผลผลงาน (อันบนสุดจะขึ้นเป็นอันดับแรก)",
                        "Use Up / Down arrows to control exact project order on your site.",
                      )}
                    </p>
                    <button
                      onClick={openNewProjectForm}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:opacity-90"
                    >
                      <Plus className="w-4 h-4" />
                      {t("เพิ่มผลงานใหม่", "Add Project")}
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {data.projects.map((p, idx) => (
                      <div
                        key={p.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-xs font-bold text-zinc-400 w-6 text-center shrink-0">
                            #{idx + 1}
                          </span>
                          <SmartImage
                            src={p.coverImage}
                            alt={p.title[lang]}
                            className="w-14 h-10 rounded-lg shrink-0"
                            compact
                          />
                          <div className="min-w-0">
                            <div className="text-sm font-bold truncate">
                              {p.title[lang]}
                            </div>
                            <div className="text-xs text-zinc-500 truncate">
                              {p.year} · {p.category} · {p.impactBadge[lang]}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 self-end sm:self-auto shrink-0">
                          <button
                            onClick={() => reorderProject(idx, "top")}
                            disabled={idx === 0}
                            title={t("ย้ายไปอันดับ 1", "Move to top")}
                            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 disabled:opacity-30 hover:border-accent"
                          >
                            <ArrowUpToLine className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => reorderProject(idx, "up")}
                            disabled={idx === 0}
                            title={t("เลื่อนขึ้น", "Move up")}
                            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 disabled:opacity-30 hover:border-accent"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => reorderProject(idx, "down")}
                            disabled={idx === data.projects.length - 1}
                            title={t("เลื่อนลง", "Move down")}
                            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 disabled:opacity-30 hover:border-accent"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => openEditProjectForm(p)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-semibold hover:border-accent hover:text-accent"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            {t("แก้ไข", "Edit")}
                          </button>
                          <button
                            onClick={() => {
                              if (
                                window.confirm(
                                  t(
                                    `ลบผลงาน "${p.title.th}"?`,
                                    `Delete "${p.title.en}"?`,
                                  ),
                                )
                              ) {
                                deleteProject(p.id);
                                onNotify(t("ลบผลงานแล้ว", "Project deleted"));
                              }
                            }}
                            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-red-500 hover:bg-red-500/10"
                            title={t("ลบ", "Delete")}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PROJECT CREATE/EDIT FORM */}
              {tab === "projects" && editingProject && (
                <form onSubmit={saveProjectForm} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold">
                      {isNewProject
                        ? t("เพิ่มผลงานใหม่", "New Project")
                        : t("แก้ไขผลงาน", "Edit Project")}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setEditingProject(null)}
                      className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                    >
                      {t("← กลับรายการ", "← Back to list")}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t("หมวดหมู่", "Category")}
                      </label>
                      <select
                        value={editingProject.category}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            category: e.target.value as Exclude<
                              ProjectCategory,
                              "all"
                            >,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      >
                        <option value="web-ui">Web & UX/UI</option>
                        <option value="iot-system">IoT & Systems</option>
                        <option value="ux-dataviz">Data Viz</option>
                        <option value="hackathon">Hackathon</option>
                        <option value="other">
                          {t("ผลงานอื่นๆ", "Other Works")}
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t("ปี", "Year")}
                      </label>
                      <input
                        value={editingProject.year}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            year: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t(
                          "Tech Stack (คั่นด้วยจุลภาค)",
                          "Stack (comma-separated)",
                        )}
                      </label>
                      <input
                        value={stackInput}
                        onChange={(e) => setStackInput(e.target.value)}
                        placeholder="React, TypeScript, Figma"
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                  </div>

                  {/* Cover Image Upload or Path */}
                  <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2.5">
                    <label className="block text-xs font-semibold">
                      {t(
                        "รูปปกผลงาน (อัปโหลดไฟล์หรือใส่ Path/URL)",
                        "Cover Image (upload or path/URL)",
                      )}
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                      <SmartImage
                        src={editingProject.coverImage}
                        alt="preview"
                        className="w-24 h-16 rounded-lg shrink-0"
                        compact
                      />
                      <div className="flex-1 w-full space-y-2">
                        <input
                          value={editingProject.coverImage || ""}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              coverImage: e.target.value,
                            })
                          }
                          placeholder="/images/projects/my-project.jpg"
                          className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                        />
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-semibold cursor-pointer hover:border-accent">
                          <Upload className="w-3.5 h-3.5" />
                          {t("เลือกรูปจากเครื่อง", "Upload from device")}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleImageUpload(e.target.files?.[0], (url) =>
                                setEditingProject((prev) =>
                                  prev
                                    ? {
                                        ...prev,
                                        coverImage: url,
                                        gallery: prev.gallery?.length
                                          ? [url, ...prev.gallery.slice(1)]
                                          : [url],
                                      }
                                    : prev,
                                ),
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Bilingual Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        ชื่อผลงาน (TH)
                      </label>
                      <input
                        required
                        value={editingProject.title.th}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            title: {
                              ...editingProject.title,
                              th: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Project Title (EN)
                      </label>
                      <input
                        value={editingProject.title.en}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            title: {
                              ...editingProject.title,
                              en: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        บทบาท (TH)
                      </label>
                      <input
                        value={editingProject.roleTag.th}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            roleTag: {
                              ...editingProject.roleTag,
                              th: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Role Tag (EN)
                      </label>
                      <input
                        value={editingProject.roleTag.en}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            roleTag: {
                              ...editingProject.roleTag,
                              en: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        จุดเด่น/รางวัล (TH)
                      </label>
                      <input
                        value={editingProject.impactBadge.th}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            impactBadge: {
                              ...editingProject.impactBadge,
                              th: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Highlight Badge (EN)
                      </label>
                      <input
                        value={editingProject.impactBadge.en}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            impactBadge: {
                              ...editingProject.impactBadge,
                              en: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        สรุปย่อบนการ์ด (TH)
                      </label>
                      <textarea
                        rows={2}
                        value={editingProject.summary.th}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            summary: {
                              ...editingProject.summary,
                              th: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Card Summary (EN)
                      </label>
                      <textarea
                        rows={2}
                        value={editingProject.summary.en}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            summary: {
                              ...editingProject.summary,
                              en: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        ปัญหาที่เจอ (TH)
                      </label>
                      <textarea
                        rows={2}
                        value={editingProject.problem.th}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            problem: {
                              ...editingProject.problem,
                              th: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Problem (EN)
                      </label>
                      <textarea
                        rows={2}
                        value={editingProject.problem.en}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            problem: {
                              ...editingProject.problem,
                              en: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        สิ่งที่ทำ (TH)
                      </label>
                      <textarea
                        rows={2}
                        value={editingProject.approach.th}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            approach: {
                              ...editingProject.approach,
                              th: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        What I Did (EN)
                      </label>
                      <textarea
                        rows={2}
                        value={editingProject.approach.en}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            approach: {
                              ...editingProject.approach,
                              en: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        ผลลัพธ์ (TH)
                      </label>
                      <textarea
                        rows={2}
                        value={editingProject.outcome.th}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            outcome: {
                              ...editingProject.outcome,
                              th: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Result (EN)
                      </label>
                      <textarea
                        rows={2}
                        value={editingProject.outcome.en}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            outcome: {
                              ...editingProject.outcome,
                              en: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        GitHub URL
                      </label>
                      <input
                        value={editingProject.links?.github || ""}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            links: {
                              ...editingProject.links,
                              github: e.target.value,
                            },
                          })
                        }
                        placeholder="https://github.com/Thanankrid/..."
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Live Demo / Figma URL
                      </label>
                      <input
                        value={editingProject.links?.demo || ""}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            links: {
                              ...editingProject.links,
                              demo: e.target.value,
                            },
                          })
                        }
                        placeholder="https://..."
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                  </div>

                  {/* External Links Builder (News, Facebook, YouTube, etc.) */}
                  <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2.5">
                    <div className="text-xs font-semibold">
                      {t(
                        "ลิงก์เพิ่มเติม (เช่น ข่าวต้นฉบับ, โพสต์ Facebook, YouTube)",
                        "External Links (News, Facebook post, etc.)",
                      )}
                    </div>
                    {(editingProject.externalLinks || []).length > 0 && (
                      <div className="space-y-1.5">
                        {(editingProject.externalLinks || []).map((lnk) => (
                          <div
                            key={lnk.id}
                            className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs"
                          >
                            <div className="min-w-0 truncate">
                              <span className="font-semibold text-accent mr-2">
                                {lnk.label}
                              </span>
                              <span className="text-zinc-500">{lnk.url}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setEditingProject({
                                  ...editingProject,
                                  externalLinks: (
                                    editingProject.externalLinks || []
                                  ).filter((x) => x.id !== lnk.id),
                                })
                              }
                              className="text-red-500 p-1 hover:bg-red-500/10 rounded"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                      <input
                        value={linkLabelDraft}
                        onChange={(e) => setLinkLabelDraft(e.target.value)}
                        placeholder={t(
                          "ชื่อปุ่ม เช่น ข่าว Amarin TV / Facebook",
                          "Label e.g. Amarin TV / Facebook",
                        )}
                        className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                      />
                      <input
                        value={linkUrlDraft}
                        onChange={(e) => setLinkUrlDraft(e.target.value)}
                        placeholder="https://..."
                        className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!linkUrlDraft.trim()) return;
                          const item: ExternalLink = {
                            id: `lnk-${Date.now()}`,
                            label: linkLabelDraft.trim() || "External Link",
                            url: linkUrlDraft.trim(),
                          };
                          setEditingProject({
                            ...editingProject,
                            externalLinks: [
                              ...(editingProject.externalLinks || []),
                              item,
                            ],
                          });
                          setLinkLabelDraft("");
                          setLinkUrlDraft("");
                        }}
                        className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-accent/15 text-accent text-xs font-semibold hover:bg-accent/25"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        {t("เพิ่มลิงก์", "Add")}
                      </button>
                    </div>
                  </div>

                  {/* Gallery Photos Manager */}
                  <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold">
                        {t(
                          `รูปในแกลเลอรี (${(editingProject.gallery || []).length} รูป)`,
                          `Gallery Photos (${(editingProject.gallery || []).length})`,
                        )}
                      </span>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-semibold cursor-pointer hover:border-accent">
                        <Upload className="w-3.5 h-3.5" />
                        {t("เพิ่มรูปเข้าแกลเลอรี", "Add Photo")}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleImageUpload(e.target.files?.[0], (url) =>
                              setEditingProject((prev) =>
                                prev
                                  ? {
                                      ...prev,
                                      gallery: [...(prev.gallery || []), url],
                                    }
                                  : prev,
                              ),
                            )
                          }
                        />
                      </label>
                    </div>
                    {(editingProject.gallery || []).length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {(editingProject.gallery || []).map((img, gIdx) => (
                          <div
                            key={`${img.slice(0, 24)}-${gIdx}`}
                            className="relative group"
                          >
                            <SmartImage
                              src={img}
                              alt=""
                              className="w-16 h-12 rounded-lg"
                              compact
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setEditingProject({
                                  ...editingProject,
                                  gallery: (
                                    editingProject.gallery || []
                                  ).filter((_, i) => i !== gIdx),
                                })
                              }
                              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center text-[10px]"
                              title={t("ลบรูป", "Remove")}
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingProject(null)}
                      className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-semibold"
                    >
                      {t("ยกเลิก", "Cancel")}
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold"
                    >
                      <Save className="w-4 h-4" />
                      {t("บันทึกผลงาน", "Save Project")}
                    </button>
                  </div>
                </form>
              )}

              {/* TAB 2: JOURNEY CRUD + REORDER */}
              {tab === "journey" && !editingExp && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                      {(["experience", "award", "cert"] as JourneyType[]).map(
                        (jt) => (
                          <button
                            key={jt}
                            onClick={() => setJourneyFilter(jt)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                              journeyFilter === jt
                                ? "bg-white dark:bg-zinc-800 text-accent shadow-sm"
                                : "text-zinc-500"
                            }`}
                          >
                            {jt === "experience"
                              ? t("ประสบการณ์", "Experience")
                              : jt === "award"
                                ? t("รางวัล", "Awards")
                                : t("ใบรับรอง", "Certificates")}
                          </button>
                        ),
                      )}
                    </div>

                    <button
                      onClick={() => {
                        setEditingExp(EMPTY_EXPERIENCE(journeyFilter));
                        setIsNewExp(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent text-white text-xs font-semibold"
                    >
                      <Plus className="w-4 h-4" />
                      {t("เพิ่มรายการ", "Add Item")}
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {filteredExperiences.map((item, idx) => (
                      <div
                        key={item.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-bold truncate">
                            {item.title[lang]}
                          </div>
                          <div className="text-xs text-zinc-500 truncate">
                            {item.period} · {item.org[lang]}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => reorderExperience(item.id, "up")}
                            disabled={idx === 0}
                            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 disabled:opacity-30"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => reorderExperience(item.id, "down")}
                            disabled={idx === filteredExperiences.length - 1}
                            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 disabled:opacity-30"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              setEditingExp({ ...item });
                              setIsNewExp(false);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-semibold hover:border-accent"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            {t("แก้ไข", "Edit")}
                          </button>
                          <button
                            onClick={() => {
                              if (
                                window.confirm(
                                  t("ลบรายการนี้?", "Delete this item?"),
                                )
                              ) {
                                deleteExperience(item.id);
                                onNotify(t("ลบรายการแล้ว", "Deleted"));
                              }
                            }}
                            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-red-500 hover:bg-red-500/10"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === "journey" && editingExp && (
                <form onSubmit={saveExpForm} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold">
                      {isNewExp
                        ? t("เพิ่มรายการใหม่", "New Item")
                        : t("แก้ไขรายการ", "Edit Item")}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setEditingExp(null)}
                      className="text-xs text-zinc-500"
                    >
                      {t("← กลับรายการ", "← Back")}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t("ประเภท", "Type")}
                      </label>
                      <select
                        value={editingExp.type}
                        onChange={(e) =>
                          setEditingExp({
                            ...editingExp,
                            type: e.target.value as JourneyType,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      >
                        <option value="experience">
                          {t("ประสบการณ์", "Experience")}
                        </option>
                        <option value="award">{t("รางวัล", "Award")}</option>
                        <option value="cert">
                          {t("ใบรับรอง", "Certificate")}
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {t("ช่วงเวลา / ปี", "Period / Year")}
                      </label>
                      <input
                        value={editingExp.period}
                        onChange={(e) =>
                          setEditingExp({
                            ...editingExp,
                            period: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        หัวข้อ (TH)
                      </label>
                      <input
                        required
                        value={editingExp.title.th}
                        onChange={(e) =>
                          setEditingExp({
                            ...editingExp,
                            title: { ...editingExp.title, th: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Title (EN)
                      </label>
                      <input
                        value={editingExp.title.en}
                        onChange={(e) =>
                          setEditingExp({
                            ...editingExp,
                            title: { ...editingExp.title, en: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        หน่วยงาน (TH)
                      </label>
                      <input
                        value={editingExp.org.th}
                        onChange={(e) =>
                          setEditingExp({
                            ...editingExp,
                            org: { ...editingExp.org, th: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Organization (EN)
                      </label>
                      <input
                        value={editingExp.org.en}
                        onChange={(e) =>
                          setEditingExp({
                            ...editingExp,
                            org: { ...editingExp.org, en: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        รายละเอียด (TH)
                      </label>
                      <textarea
                        rows={2}
                        value={editingExp.detail.th}
                        onChange={(e) =>
                          setEditingExp({
                            ...editingExp,
                            detail: {
                              ...editingExp.detail,
                              th: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Details (EN)
                      </label>
                      <textarea
                        rows={2}
                        value={editingExp.detail.en}
                        onChange={(e) =>
                          setEditingExp({
                            ...editingExp,
                            detail: {
                              ...editingExp.detail,
                              en: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                  </div>

                  <div className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-2">
                    <label className="block text-xs font-semibold">
                      {t(
                        "รูปประกอบ / เกียรติบัตร (ไม่บังคับ)",
                        "Photo / Certificate Image (optional)",
                      )}
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        value={editingExp.image || ""}
                        onChange={(e) =>
                          setEditingExp({
                            ...editingExp,
                            image: e.target.value,
                          })
                        }
                        placeholder="/images/journey/cert.jpg"
                        className="flex-1 px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-semibold cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        {t("อัปโหลดรูป", "Upload")}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleImageUpload(e.target.files?.[0], (url) =>
                              setEditingExp((prev) =>
                                prev ? { ...prev, image: url } : prev,
                              ),
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingExp(null)}
                      className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-semibold"
                    >
                      {t("ยกเลิก", "Cancel")}
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold"
                    >
                      <Save className="w-4 h-4" />
                      {t("บันทึก", "Save")}
                    </button>
                  </div>
                </form>
              )}

              {/* TAB 3: SKILLS CRUD */}
              {tab === "skills" && (
                <div className="space-y-5">
                  {/* Add Group */}
                  <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-3">
                    <div className="text-xs font-bold">
                      {t("เพิ่มหมวดทักษะใหม่", "Add Skill Group")}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <input
                        value={newGroupTitleTh}
                        onChange={(e) => setNewGroupTitleTh(e.target.value)}
                        placeholder="ชื่อหมวด (TH)"
                        className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                      />
                      <input
                        value={newGroupTitleEn}
                        onChange={(e) => setNewGroupTitleEn(e.target.value)}
                        placeholder="Group Name (EN)"
                        className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                      />
                      <select
                        value={newGroupCat}
                        onChange={(e) =>
                          setNewGroupCat(
                            e.target.value as Exclude<SkillCategory, "all">,
                          )
                        }
                        className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                      >
                        <option value="frontend">Frontend & UX/UI</option>
                        <option value="fullstack">Backend & Data</option>
                        <option value="iot-ai">IoT, Automation & AI</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => {
                          if (!newGroupTitleTh && !newGroupTitleEn) return;
                          const g: SkillGroup = {
                            id: `grp-${Date.now()}`,
                            category: newGroupCat,
                            title: {
                              th: newGroupTitleTh || newGroupTitleEn,
                              en: newGroupTitleEn || newGroupTitleTh,
                            },
                            items: [],
                          };
                          addSkillGroup(g);
                          setNewGroupTitleTh("");
                          setNewGroupTitleEn("");
                          onNotify(
                            t("เพิ่มหมวดทักษะแล้ว", "Skill group added"),
                          );
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-accent text-white text-xs font-semibold"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        {t("เพิ่มหมวด", "Add Group")}
                      </button>
                    </div>
                  </div>

                  {editingSkillTarget && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (editingSkillTarget.isNew) {
                          addSkillItem(
                            editingSkillTarget.groupId,
                            editingSkillTarget.item,
                          );
                        } else {
                          updateSkillItem(
                            editingSkillTarget.groupId,
                            editingSkillTarget.item.id,
                            editingSkillTarget.item,
                          );
                        }
                        setEditingSkillTarget(null);
                        onNotify(t("บันทึกทักษะแล้ว", "Skill saved"));
                      }}
                      className="p-4 rounded-xl border-2 border-accent/50 bg-accent/5 space-y-3"
                    >
                      <div className="text-xs font-bold">
                        {editingSkillTarget.isNew
                          ? t("เพิ่มทักษะใหม่", "Add Skill")
                          : t("แก้ไขทักษะ", "Edit Skill")}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          required
                          value={editingSkillTarget.item.name}
                          onChange={(e) =>
                            setEditingSkillTarget({
                              ...editingSkillTarget,
                              item: {
                                ...editingSkillTarget.item,
                                name: e.target.value,
                              },
                            })
                          }
                          placeholder="Skill name (e.g. Next.js)"
                          className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs"
                        />
                        <input
                          value={editingSkillTarget.item.note.th}
                          onChange={(e) =>
                            setEditingSkillTarget({
                              ...editingSkillTarget,
                              item: {
                                ...editingSkillTarget.item,
                                note: {
                                  ...editingSkillTarget.item.note,
                                  th: e.target.value,
                                },
                              },
                            })
                          }
                          placeholder="คำอธิบายสั้น (TH)"
                          className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs"
                        />
                        <input
                          value={editingSkillTarget.item.note.en}
                          onChange={(e) =>
                            setEditingSkillTarget({
                              ...editingSkillTarget,
                              item: {
                                ...editingSkillTarget.item,
                                note: {
                                  ...editingSkillTarget.item.note,
                                  en: e.target.value,
                                },
                              },
                            })
                          }
                          placeholder="Short note (EN)"
                          className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold"
                        >
                          {t("บันทึก", "Save")}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingSkillTarget(null)}
                          className="px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs"
                        >
                          {t("ยกเลิก", "Cancel")}
                        </button>
                      </div>
                    </form>
                  )}

                  {data.skills.map((grp, gIdx) => (
                    <div
                      key={grp.id}
                      className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className="text-sm font-bold">
                            {grp.title[lang]}
                          </span>
                          <span className="ml-2 text-xs text-zinc-400">
                            ({grp.category})
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => reorderSkillGroup(gIdx, "up")}
                            disabled={gIdx === 0}
                            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 disabled:opacity-30"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => reorderSkillGroup(gIdx, "down")}
                            disabled={gIdx === data.skills.length - 1}
                            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 disabled:opacity-30"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() =>
                              setEditingSkillTarget({
                                groupId: grp.id,
                                isNew: true,
                                item: {
                                  id: `sk-${Date.now()}`,
                                  name: "",
                                  note: { th: "", en: "" },
                                },
                              })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-accent/10 text-accent text-xs font-semibold"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            {t("เพิ่มทักษะ", "Add Skill")}
                          </button>
                          <button
                            onClick={() => {
                              if (
                                window.confirm(
                                  t("ลบหมวดทักษะนี้?", "Delete skill group?"),
                                )
                              ) {
                                deleteSkillGroup(grp.id);
                              }
                            }}
                            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-red-500"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {grp.items.map((sk, sIdx) => (
                          <div
                            key={sk.id}
                            className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate">
                                {sk.name}
                              </div>
                              <div className="text-[11px] text-zinc-500 truncate">
                                {sk.note[lang]}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                onClick={() =>
                                  reorderSkillItem(grp.id, sIdx, "up")
                                }
                                disabled={sIdx === 0}
                                className="p-1 rounded border border-zinc-200 dark:border-zinc-700 disabled:opacity-30"
                              >
                                <ArrowUp className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() =>
                                  reorderSkillItem(grp.id, sIdx, "down")
                                }
                                disabled={sIdx === grp.items.length - 1}
                                className="p-1 rounded border border-zinc-200 dark:border-zinc-700 disabled:opacity-30"
                              >
                                <ArrowDown className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() =>
                                  setEditingSkillTarget({
                                    groupId: grp.id,
                                    isNew: false,
                                    item: { ...sk, note: { ...sk.note } },
                                  })
                                }
                                className="p-1 rounded border border-zinc-200 dark:border-zinc-700"
                              >
                                <Edit3 className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => deleteSkillItem(grp.id, sk.id)}
                                className="p-1 rounded border border-zinc-200 dark:border-zinc-700 text-red-500"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 3.5: MARQUEE PHOTOS */}
              {tab === "marquee" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-3">
                    <div className="text-xs font-bold">
                      {t(
                        "เพิ่มรูปเข้าแถบสไลด์อัตโนมัติ",
                        "Add Photo to Auto-Scrolling Marquee",
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        value={newMarqueeImg}
                        onChange={(e) => setNewMarqueeImg(e.target.value)}
                        placeholder={t(
                          "Path/URL รูป หรือกดอัปโหลด",
                          "Image Path/URL or upload",
                        )}
                        className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                      />
                      <input
                        value={newMarqueeCapTh}
                        onChange={(e) => setNewMarqueeCapTh(e.target.value)}
                        placeholder="คำบรรยายใต้รูป (TH)"
                        className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                      />
                      <input
                        value={newMarqueeCapEn}
                        onChange={(e) => setNewMarqueeCapEn(e.target.value)}
                        placeholder="Caption (EN)"
                        className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-semibold cursor-pointer hover:border-accent">
                        <Upload className="w-3.5 h-3.5" />
                        {t("เลือกรูปจากเครื่อง", "Upload Photo")}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleImageUpload(e.target.files?.[0], (url) =>
                              setNewMarqueeImg(url),
                            )
                          }
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          if (!newMarqueeImg.trim()) return;
                          const item: MarqueeItem = {
                            id: `mq-${Date.now()}`,
                            image: newMarqueeImg.trim(),
                            caption: {
                              th:
                                newMarqueeCapTh.trim() ||
                                newMarqueeCapEn.trim() ||
                                "ผลงานและกิจกรรม",
                              en:
                                newMarqueeCapEn.trim() ||
                                newMarqueeCapTh.trim() ||
                                "Activity highlight",
                            },
                          };
                          addMarqueeItem(item);
                          setNewMarqueeImg("");
                          setNewMarqueeCapTh("");
                          setNewMarqueeCapEn("");
                          onNotify(
                            t("เพิ่มรูปเข้าแถบเลื่อนแล้ว", "Added to marquee"),
                          );
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-accent text-white text-xs font-semibold"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        {t("เพิ่มรูป", "Add")}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {data.marquee.map((m, idx) => (
                      <div
                        key={m.id}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <SmartImage
                            src={m.image}
                            alt=""
                            className="w-16 h-11 rounded-lg shrink-0"
                            compact
                          />
                          <span className="text-xs font-medium truncate">
                            {m.caption[lang]}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => reorderMarqueeItem(idx, "up")}
                            disabled={idx === 0}
                            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 disabled:opacity-30"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => reorderMarqueeItem(idx, "down")}
                            disabled={idx === data.marquee.length - 1}
                            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 disabled:opacity-30"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteMarqueeItem(m.id)}
                            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-red-500"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: PROFILE & HERO COPY */}
              {tab === "profile" && (
                <div className="space-y-5">
                  {/* Avatar */}
                  <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <SmartImage
                      src={data.profile.avatar}
                      alt="avatar"
                      className="w-20 h-20 rounded-2xl shrink-0"
                      compact
                    />
                    <div className="flex-1 w-full space-y-2">
                      <label className="block text-xs font-semibold">
                        {t("รูปโปรไฟล์ (Avatar)", "Profile Avatar")}
                      </label>
                      <input
                        value={data.profile.avatar}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            avatar: e.target.value,
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-semibold cursor-pointer hover:border-accent">
                        <Upload className="w-3.5 h-3.5" />
                        {t("อัปโหลดรูปใหม่", "Upload New Photo")}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleImageUpload(e.target.files?.[0], (url) =>
                              updateProfile((p) => ({ ...p, avatar: url })),
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>

                  {/* Bilingual Hero & Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        ชื่อเต็มบนแท็บบน (TH)
                      </label>
                      <input
                        value={data.profile.th.name}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            th: { ...p.th, name: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Full Name (EN)
                      </label>
                      <input
                        value={data.profile.en.name}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            en: { ...p.en, name: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        ป้ายสถานะด้านบน (TH)
                      </label>
                      <input
                        value={data.profile.th.badge}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            th: { ...p.th, badge: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Top Status Badge (EN)
                      </label>
                      <input
                        value={data.profile.en.badge}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            en: { ...p.en, badge: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        คำทักทาย (TH)
                      </label>
                      <input
                        value={data.profile.th.greeting}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            th: { ...p.th, greeting: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Greeting (EN)
                      </label>
                      <input
                        value={data.profile.en.greeting}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            en: { ...p.en, greeting: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        หัวข้อหลัก Hero (TH)
                      </label>
                      <textarea
                        rows={2}
                        value={data.profile.th.headline}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            th: { ...p.th, headline: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Hero Headline (EN)
                      </label>
                      <textarea
                        rows={2}
                        value={data.profile.en.headline}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            en: { ...p.en, headline: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        คำอธิบายตัวตน (TH)
                      </label>
                      <textarea
                        rows={3}
                        value={data.profile.th.subheadline}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            th: { ...p.th, subheadline: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Bio / Subheadline (EN)
                      </label>
                      <textarea
                        rows={3}
                        value={data.profile.en.subheadline}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            en: { ...p.en, subheadline: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                  </div>

                  {/* Role Tags */}
                  <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-semibold">
                        แท็กทักษะใต้คำอธิบาย ({data.profile.roleTags.length}{" "}
                        รายการ — เกิน 8 จะย่ออัตโนมัติ)
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          updateProfile((p) => ({
                            ...p,
                            roleTags: [...p.roleTags, ""],
                          }))
                        }
                        className="text-xs font-semibold text-accent hover:underline"
                      >
                        + เพิ่มแท็ก
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {data.profile.roleTags.map((tag, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <input
                            value={tag}
                            placeholder="เช่น Next.js · Docker"
                            onChange={(e) => {
                              const next = [...data.profile.roleTags];
                              next[idx] = e.target.value;
                              updateProfile((p) => ({ ...p, roleTags: next }));
                            }}
                            className="flex-1 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateProfile((p) => ({
                                ...p,
                                roleTags: p.roleTags.filter(
                                  (_, i) => i !== idx,
                                ),
                              }))
                            }
                            className="px-2.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-400 hover:text-red-500"
                            title="ลบแท็ก"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

{/* 3-Hat Focus Lenses */}
                  <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-semibold">
                        {t(
                          `แถบงานที่ถนัด (${data.profile.lenses.length} สายงาน)`,
                          `Focus Lenses (${data.profile.lenses.length})`,
                        )}
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          updateProfile((p) => ({
                            ...p,
                            lenses: [
                              ...p.lenses,
                              {
                                key: `lens-${Date.now()}`,
                                label: 'New Skill',
                                title: { th: '', en: '' },
                                desc: { th: '', en: '' },
                              },
                            ],
                          }))
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        {t('เพิ่มสายงาน', 'Add Lens')}
                      </button>
                    </div>

                    <div className="space-y-3">
                      {data.profile.lenses.map((lens, idx) => (
                        <div
                          key={lens.key}
                          className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/60 space-y-2.5"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-accent/15 text-accent shrink-0">
                              #{idx + 1}
                            </span>
                            <input
                              value={lens.label}
                              placeholder="ชื่อปุ่ม เช่น UX / UI"
                              onChange={(e) => {
                                const next = [...data.profile.lenses];
                                next[idx] = { ...lens, label: e.target.value };
                                updateProfile((p) => ({ ...p, lenses: next }));
                              }}
                              className="flex-1 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-semibold"
                            />
                            {data.profile.lenses.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  updateProfile((p) => ({
                                    ...p,
                                    lenses: p.lenses.filter((_, i) => i !== idx),
                                  }))
                                }
                                className="p-1.5 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-red-500/10"
                                title={t('ลบสายงานนี้', 'Remove')}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input
                              value={lens.title.th}
                              placeholder="หัวข้อเด่น (TH) เช่น เริ่มจากคนใช้งานจริง"
                              onChange={(e) => {
                                const next = [...data.profile.lenses];
                                next[idx] = {
                                  ...lens,
                                  title: { ...lens.title, th: e.target.value },
                                };
                                updateProfile((p) => ({ ...p, lenses: next }));
                              }}
                              className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs"
                            />
                            <input
                              value={lens.title.en}
                              placeholder="Highlight Title (EN)"
                              onChange={(e) => {
                                const next = [...data.profile.lenses];
                                next[idx] = {
                                  ...lens,
                                  title: { ...lens.title, en: e.target.value },
                                };
                                updateProfile((p) => ({ ...p, lenses: next }));
                              }}
                              className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <textarea
                              rows={2}
                              value={lens.desc.th}
                              placeholder="คำอธิบายสั้นๆ (TH)"
                              onChange={(e) => {
                                const next = [...data.profile.lenses];
                                next[idx] = {
                                  ...lens,
                                  desc: { ...lens.desc, th: e.target.value },
                                };
                                updateProfile((p) => ({ ...p, lenses: next }));
                              }}
                              className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs"
                            />
                            <textarea
                              rows={2}
                              value={lens.desc.en}
                              placeholder="Short Description (EN)"
                              onChange={(e) => {
                                const next = [...data.profile.lenses];
                                next[idx] = {
                                  ...lens,
                                  desc: { ...lens.desc, en: e.target.value },
                                };
                                updateProfile((p) => ({ ...p, lenses: next }));
                              }}
                              className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Contact */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Email
                      </label>
                      <input
                        value={data.profile.contact.email}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            contact: { ...p.contact, email: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Phone
                      </label>
                      <input
                        value={data.profile.contact.phone}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            contact: { ...p.contact, phone: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        GitHub URL
                      </label>
                      <input
                        value={data.profile.contact.github}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            contact: { ...p.contact, github: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm"
                      />
                    </div>
                  </div>

                  {/* 2x2 Stats Cards */}
                  {(() => {
                    const positionNames = [
                      "ช่องที่ 1 (บนซ้าย)",
                      "ช่องที่ 2 (บนขวา)",
                      "ช่องที่ 3 (ล่างซ้าย)",
                      "ช่องที่ 4 (ล่างขวา)",
                    ];
                    const currentStats =
                      data.profile.stats && data.profile.stats.length > 0
                        ? data.profile.stats
                        : [
                            {
                              id: "stat-gpax",
                              icon: "graduation" as const,
                              topTag: "CS Year 3",
                              value: {
                                th: data.profile.th.gpax.split(" ")[0],
                                en: data.profile.en.gpax.split(" ")[0],
                              },
                              label: {
                                th: data.profile.th.gpaxLabel,
                                en: data.profile.en.gpaxLabel,
                              },
                            },
                            {
                              id: "stat-grants",
                              icon: "award" as const,
                              topTag: "2026",
                              value: {
                                th: data.profile.th.grantsValue,
                                en: data.profile.en.grantsValue,
                              },
                              label: {
                                th: data.profile.th.grantsLabel,
                                en: data.profile.en.grantsLabel,
                              },
                            },
                            {
                              id: "stat-hackathon",
                              icon: "sparkles" as const,
                              topTag: "NIA",
                              value: {
                                th: data.profile.th.hackathonValue,
                                en: data.profile.en.hackathonValue,
                              },
                              label: {
                                th: data.profile.th.hackathonLabel,
                                en: data.profile.en.hackathonLabel,
                              },
                            },
                            {
                              id: "stat-media",
                              icon: "tv" as const,
                              topTag: "CH 34",
                              value: {
                                th: data.profile.th.mediaValue,
                                en: data.profile.en.mediaValue,
                              },
                              label: {
                                th: data.profile.th.mediaLabel,
                                en: data.profile.en.mediaLabel,
                              },
                            },
                          ];

                    return (
                      <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                            การ์ดสถิติ 4 ช่อง (Stats 2x2)
                          </h4>
                          <span className="text-[11px] text-zinc-400">
                            แก้ได้ทั้งไอคอน ป้ายมุมขวาบน ตัวเลขหลัก และคำอธิบาย
                            (TH / EN)
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {currentStats.map((stat, idx) => (
                            <div
                              key={stat.id}
                              className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 space-y-2.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-accent">
                                  {positionNames[idx] || `ช่องที่ ${idx + 1}`}
                                </span>
                                <select
                                  value={stat.icon}
                                  onChange={(e) => {
                                    const nextIcon = e.target.value as
                                      | "graduation"
                                      | "award"
                                      | "sparkles"
                                      | "tv"
                                      | "code";
                                    const nextStats = currentStats.map(
                                      (item, i) =>
                                        i === idx
                                          ? { ...item, icon: nextIcon }
                                          : item,
                                    );
                                    updateProfile((p) => ({
                                      ...p,
                                      stats: nextStats,
                                    }));
                                  }}
                                  className="px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs"
                                >
                                  <option value="graduation">
                                    ไอคอน: หมวกปริญญา
                                  </option>
                                  <option value="award">
                                    ไอคอน: เหรียญรางวัล
                                  </option>
                                  <option value="sparkles">
                                    ไอคอน: ประกายดาว
                                  </option>
                                  <option value="tv">ไอคอน: ทีวี / สื่อ</option>
                                  <option value="code">ไอคอน: โค้ด</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                                  ป้ายมุมขวาบน (เช่น CS Year 3, 2026, NIA, CH
                                  34)
                                </label>
                                <input
                                  value={stat.topTag}
                                  onChange={(e) => {
                                    const nextStats = currentStats.map(
                                      (item, i) =>
                                        i === idx
                                          ? { ...item, topTag: e.target.value }
                                          : item,
                                    );
                                    updateProfile((p) => ({
                                      ...p,
                                      stats: nextStats,
                                    }));
                                  }}
                                  className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs"
                                />
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                                    ตัวเลข / หัวข้อหลัก (TH)
                                  </label>
                                  <input
                                    value={stat.value.th}
                                    onChange={(e) => {
                                      const nextStats = currentStats.map(
                                        (item, i) =>
                                          i === idx
                                            ? {
                                                ...item,
                                                value: {
                                                  ...item.value,
                                                  th: e.target.value,
                                                },
                                              }
                                            : item,
                                      );
                                      updateProfile((p) => ({
                                        ...p,
                                        stats: nextStats,
                                      }));
                                    }}
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                                    Main Value (EN)
                                  </label>
                                  <input
                                    value={stat.value.en}
                                    onChange={(e) => {
                                      const nextStats = currentStats.map(
                                        (item, i) =>
                                          i === idx
                                            ? {
                                                ...item,
                                                value: {
                                                  ...item.value,
                                                  en: e.target.value,
                                                },
                                              }
                                            : item,
                                      );
                                      updateProfile((p) => ({
                                        ...p,
                                        stats: nextStats,
                                      }));
                                    }}
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs"
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                                    คำอธิบายด้านล่าง (TH)
                                  </label>
                                  <input
                                    value={stat.label.th}
                                    onChange={(e) => {
                                      const nextStats = currentStats.map(
                                        (item, i) =>
                                          i === idx
                                            ? {
                                                ...item,
                                                label: {
                                                  ...item.label,
                                                  th: e.target.value,
                                                },
                                              }
                                            : item,
                                      );
                                      updateProfile((p) => ({
                                        ...p,
                                        stats: nextStats,
                                      }));
                                    }}
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                                    Sub-label (EN)
                                  </label>
                                  <input
                                    value={stat.label.en}
                                    onChange={(e) => {
                                      const nextStats = currentStats.map(
                                        (item, i) =>
                                          i === idx
                                            ? {
                                                ...item,
                                                label: {
                                                  ...item.label,
                                                  en: e.target.value,
                                                },
                                              }
                                            : item,
                                      );
                                      updateProfile((p) => ({
                                        ...p,
                                        stats: nextStats,
                                      }));
                                    }}
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs"
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* TAB 5: PUBLISH & SECURITY */}
              {/* TAB 5: PUBLISH & SECURITY */}
              {tab === "publish" && (
                <div className="space-y-6">
                  {/* Direct GitHub Publish */}
                  <form
                    onSubmit={handlePublishGitHub}
                    className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-3"
                  >
                    <div>
                      <h3 className="text-sm font-bold">
                        {t(
                          "เผยแพร่ขึ้นเว็บจริงผ่าน GitHub (ถาวรสำหรับทุกคน)",
                          "Publish Live via GitHub",
                        )}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                        {t(
                          "การแก้ไขปกติจะถูกเซฟไว้ในเบราว์เซอร์เครื่องนี้ทันที — หากต้องการให้คนอื่นเห็นข้อมูลล่าสุดบนเว็บจริง กด Publish ตรงนี้เพื่อบันทึกไฟล์ public/portfolio-data.json ขึ้น GitHub (ระบบ Hosting จะอัปเดตให้อัตโนมัติ)",
                          "Local edits save automatically in your browser. To publish live for all visitors, commit public/portfolio-data.json directly to your GitHub repo.",
                        )}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <input
                        value={ghConfig.owner}
                        onChange={(e) =>
                          setGhConfig({ ...ghConfig, owner: e.target.value })
                        }
                        placeholder="GitHub Username (e.g. Thanankrid)"
                        className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                      />
                      <input
                        value={ghConfig.repo}
                        onChange={(e) =>
                          setGhConfig({ ...ghConfig, repo: e.target.value })
                        }
                        placeholder="Repository Name"
                        className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                      />
                      <input
                        value={ghConfig.branch}
                        onChange={(e) =>
                          setGhConfig({ ...ghConfig, branch: e.target.value })
                        }
                        placeholder="Branch (main)"
                        className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                      />
                    </div>
                    <input
                      type="password"
                      value={ghConfig.token}
                      onChange={(e) =>
                        setGhConfig({ ...ghConfig, token: e.target.value })
                      }
                      placeholder="GitHub Personal Access Token (Contents: Read & Write)"
                      className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                    />
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        disabled={publishing}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold disabled:opacity-50"
                      >
                        <Check className="w-3.5 h-3.5" />
                        {publishing
                          ? t("กำลังเผยแพร่...", "Publishing...")
                          : t("เผยแพร่ขึ้น GitHub", "Publish Live")}
                      </button>
                      {publishResult && (
                        <span className="text-xs text-zinc-600 dark:text-zinc-300 break-all">
                          {publishResult}
                        </span>
                      )}
                    </div>
                  </form>

                  {/* Export / Import / Sync */}
                  <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-3">
                    <div className="text-sm font-bold">
                      {t("สำรองและกู้คืนข้อมูล (JSON)", "Backup & Sync")}
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={handleDownloadJson}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-semibold hover:border-accent"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {t("ดาวน์โหลด portfolio-data.json", "Export JSON")}
                      </button>

                      <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-semibold cursor-pointer hover:border-accent">
                        <Upload className="w-3.5 h-3.5" />
                        {t("นำเข้า JSON", "Import JSON")}
                        <input
                          type="file"
                          accept="application/json"
                          className="hidden"
                          onChange={handleImportJsonFile}
                        />
                      </label>

                      <button
                        type="button"
                        onClick={async () => {
                          const ok = await syncFromLiveJson();
                          onNotify(
                            ok
                              ? t(
                                  "ซิงค์ข้อมูลล่าสุดจากเซิร์ฟเวอร์แล้ว",
                                  "Synced with live JSON",
                                )
                              : t(
                                  "ไม่พบไฟล์ portfolio-data.json",
                                  "Live JSON not found",
                                ),
                          );
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-semibold hover:border-accent"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        {t("ดึงข้อมูลจากเว็บจริง", "Sync Live")}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (
                            window.confirm(
                              t(
                                "ล้างข้อมูลที่แก้บนเครื่องแล้วกลับไปใช้ค่าเริ่มต้น?",
                                "Reset local edits to default?",
                              ),
                            )
                          ) {
                            resetToDefault();
                            onNotify(
                              t(
                                "รีเซ็ตเป็นค่าเริ่มต้นแล้ว",
                                "Reset to default",
                              ),
                            );
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-300 dark:border-red-900/60 text-red-500 text-xs font-semibold hover:bg-red-500/10"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        {t("รีเซ็ตค่าเริ่มต้น", "Reset Default")}
                      </button>
                    </div>
                  </div>

                  {/* Change Passcode */}
                  <form
                    onSubmit={handleChangePasscode}
                    className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-3"
                  >
                    <div className="text-sm font-bold">
                      {t("เปลี่ยนรหัสผ่านแอดมิน", "Change Admin Passcode")}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="password"
                        value={newPass}
                        onChange={(e) => setNewPass(e.target.value)}
                        placeholder={t(
                          "รหัสผ่านใหม่ (อย่างน้อย 4 ตัว)...",
                          "New passcode (min 4 chars)...",
                        )}
                        className="flex-1 px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold"
                      >
                        {t("บันทึกรหัสใหม่", "Update Passcode")}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
