import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type { GitHubConfig, PortfolioProject, ProjectCategory } from '../../types/portfolio';
import {
  parseVideoEmbed,
  reorderByDirection,
  validateProjectInput,
} from '../../utils/portfolioLogic';
import { ConfirmModal } from '../components/ConfirmModal';
import { ImageUploader } from '../components/ImageUploader';
import { MediaFrame } from '../../components/common/MediaFrame';

interface ProjectsModuleProps {
  projects: PortfolioProject[];
  githubConfig: GitHubConfig;
  token: string | null;
  onChange: (next: PortfolioProject[]) => void;
}

const CATEGORIES: ProjectCategory[] = ['Cinematography', 'Photography', 'Graphic Design'];

const EMPTY_PROJECT: Omit<PortfolioProject, 'id' | 'order'> = {
  title: '',
  category: 'Cinematography',
  year: new Date().getFullYear().toString(),
  summary: '',
  description: '',
  coverImage: '',
  galleryImages: [],
  videoUrl: '',
  role: '',
  featured: false,
  published: true,
  isSample: false,
};

export function ProjectsModule({
  projects,
  githubConfig,
  token,
  onChange,
}: ProjectsModuleProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | ProjectCategory>('All');
  const [editing, setEditing] = useState<PortfolioProject | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<PortfolioProject | null>(null);
  const [pendingGalleryUpload, setPendingGalleryUpload] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...projects]
      .sort((a, b) => a.order - b.order)
      .filter((p) => (categoryFilter === 'All' ? true : p.category === categoryFilter))
      .filter((p) =>
        q
          ? p.title.toLowerCase().includes(q) ||
            p.summary.toLowerCase().includes(q) ||
            p.role.toLowerCase().includes(q)
          : true
      );
  }, [projects, search, categoryFilter]);

  const startNew = () => {
    setFormErrors([]);
    setIsCreating(true);
    setEditing({
      ...EMPTY_PROJECT,
      id: `proj-${Date.now().toString(36)}`,
      order: projects.length + 1,
    });
  };

  const startEdit = (proj: PortfolioProject) => {
    setFormErrors([]);
    setIsCreating(false);
    setEditing({ ...proj, galleryImages: [...proj.galleryImages] });
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const errors = validateProjectInput(editing);
    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    const cleaned: PortfolioProject = {
      ...editing,
      title: editing.title.trim(),
      summary: editing.summary.trim(),
      description: editing.description.trim() || editing.summary.trim(),
      role: editing.role.trim(),
      year: editing.year.trim(),
      videoUrl: editing.videoUrl.trim(),
      isSample: false,
    };

    if (isCreating) {
      onChange([...projects, cleaned]);
    } else {
      onChange(projects.map((p) => (p.id === cleaned.id ? cleaned : p)));
    }
    setEditing(null);
    setIsCreating(false);
  };

  const handleTogglePublished = (id: string) => {
    onChange(projects.map((p) => (p.id === id ? { ...p, published: !p.published } : p)));
  };

  const handleToggleFeatured = (id: string) => {
    onChange(projects.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p)));
  };

  const handleReorder = (id: string, dir: 'up' | 'down') => {
    onChange(reorderByDirection(projects, id, dir));
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    onChange(
      projects
        .filter((p) => p.id !== deleteTarget.id)
        .map((p, idx) => ({ ...p, order: idx + 1 }))
    );
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#F8F4F0]">
            Portfolio Projects
          </h2>
          <p className="mt-1 text-sm text-[#A69A92]">
            Add, edit, reorder, feature, and publish cinematography, photography, and design works.
          </p>
        </div>

        <button
          type="button"
          onClick={startNew}
          className="inline-flex min-h-[42px] items-center gap-2 bg-[#FF6B24] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#090807] hover:bg-[#ff7f42] shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>Add Project</span>
        </button>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col gap-3 border border-white/[0.08] bg-[#15100E] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A69A92]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="w-full border border-white/[0.12] bg-[#090807] py-2 pl-9 pr-3 text-sm text-[#F8F4F0] placeholder-[#A69A92]/60 focus:border-[#FF6B24] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['All', ...CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium uppercase tracking-[0.12em] ${
                categoryFilter === cat
                  ? 'bg-[#FF6B24] text-[#090807] font-semibold'
                  : 'border border-white/[0.1] bg-[#090807] text-[#A69A92] hover:text-[#F8F4F0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Create / Edit Editor Panel */}
      {editing && (
        <form
          onSubmit={handleSaveForm}
          className="space-y-6 border border-[#FF6B24]/40 bg-[#15100E] p-6"
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <h3 className="text-lg font-semibold text-[#F8F4F0]">
              {isCreating ? 'New Portfolio Project' : `Edit: ${editing.title}`}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              aria-label="Close project editor"
              className="p-1.5 text-[#A69A92] hover:text-[#F8F4F0]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {formErrors.length > 0 && (
            <div role="alert" className="border border-red-500/40 bg-red-950/40 p-4 text-xs text-red-300 space-y-1">
              {formErrors.map((err) => (
                <p key={err}>{err}</p>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                Project Title *
              </label>
              <input
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                placeholder="e.g. Dusk Over Dhaka"
                className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                Category *
              </label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value as ProjectCategory })
                }
                className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                Role / Credits
              </label>
              <input
                type="text"
                value={editing.role}
                onChange={(e) => setEditing({ ...editing, role: e.target.value })}
                placeholder="e.g. Director of Photography"
                className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                Year / Tag
              </label>
              <input
                type="text"
                value={editing.year}
                onChange={(e) => setEditing({ ...editing, year: e.target.value })}
                placeholder="2026"
                className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Short Summary *
            </label>
            <textarea
              rows={2}
              value={editing.summary}
              onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
              placeholder="Concise 1-2 sentence overview shown on cards..."
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Full Project Description
            </label>
            <textarea
              rows={4}
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              placeholder="Creative treatment, lighting approach, and storytelling notes..."
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              YouTube or Vimeo URL (Optional)
            </label>
            <input
              type="url"
              value={editing.videoUrl}
              onChange={(e) => setEditing({ ...editing, videoUrl: e.target.value })}
              placeholder="https://www.youtube.com/watch?v=... or https://vimeo.com/..."
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
            {editing.videoUrl && parseVideoEmbed(editing.videoUrl) && (
              <p className="mt-1 text-xs text-emerald-400">
                Valid {parseVideoEmbed(editing.videoUrl)?.provider} embed detected.
              </p>
            )}
          </div>

          <ImageUploader
            label="Project Cover Image"
            value={editing.coverImage}
            onChange={(next) => setEditing({ ...editing, coverImage: next })}
            githubConfig={githubConfig}
            token={token}
            prefix="project-cover"
          />

          {/* Additional Gallery Images */}
          <div className="space-y-4 border-t border-white/[0.08] pt-5">
            <ImageUploader
              label="Add Gallery Image"
              value={pendingGalleryUpload}
              onChange={(next) => {
                if (next) {
                  setEditing((prev) =>
                    prev
                      ? { ...prev, galleryImages: [...prev.galleryImages, next] }
                      : null
                  );
                  setPendingGalleryUpload('');
                }
              }}
              githubConfig={githubConfig}
              token={token}
              prefix="project-gallery"
              helperText="Upload or enter a path to append an image to this project's lightbox gallery."
            />

            {editing.galleryImages.length > 0 && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {editing.galleryImages.map((img, idx) => (
                  <div key={`${img}-${idx}`} className="relative border border-white/[0.1] bg-[#090807]">
                    <MediaFrame src={img} alt={`Gallery ${idx + 1}`} aspectClass="aspect-[4/3]" />
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          galleryImages: editing.galleryImages.filter((_, i) => i !== idx),
                        })
                      }
                      aria-label={`Remove gallery image ${idx + 1}`}
                      className="absolute right-1.5 top-1.5 bg-black/80 p-1 text-red-400 hover:text-red-300"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-white/[0.08] pt-5">
            <label className="inline-flex items-center gap-2 text-sm text-[#F8F4F0] cursor-pointer">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                className="h-4 w-4 accent-[#FF6B24]"
              />
              <span>Featured Project</span>
            </label>

            <label className="inline-flex items-center gap-2 text-sm text-[#F8F4F0] cursor-pointer">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                className="h-4 w-4 accent-[#FF6B24]"
              />
              <span>Published</span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="min-h-[42px] border border-white/[0.14] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F4F0]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[42px] bg-[#FF6B24] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#090807] hover:bg-[#ff7f42]"
            >
              {isCreating ? 'Add to Draft' : 'Update Project'}
            </button>
          </div>
        </form>
      )}

      {/* Projects List */}
      {filtered.length === 0 ? (
        <div className="border border-white/[0.08] bg-[#15100E] p-10 text-center text-sm text-[#A69A92]">
          No projects match the current filter.
        </div>
      ) : (
        <div className="divide-y divide-white/[0.08] border border-white/[0.09] bg-[#15100E]">
          {filtered.map((project, index) => (
            <div
              key={project.id}
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-24 shrink-0 overflow-hidden border border-white/[0.08]">
                  <MediaFrame
                    src={project.coverImage}
                    alt={project.title}
                    category={project.category}
                    aspectClass="aspect-[4/3]"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#A69A92]">
                    <span className="text-[#FF6B24]">{project.category}</span>
                    {project.year && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className={project.published ? 'text-emerald-400' : 'text-amber-400'}>
                      {project.published ? 'Published' : 'Hidden'}
                    </span>
                    {project.featured && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#FF6B24]">Featured</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-1 truncate text-base font-semibold text-[#F8F4F0]">
                    {project.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-[#A69A92]">{project.summary}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleReorder(project.id, 'up')}
                  disabled={index === 0}
                  aria-label={`Move ${project.title} up`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-[#090807] text-[#A69A92] hover:text-[#F8F4F0] disabled:opacity-30"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleReorder(project.id, 'down')}
                  disabled={index === filtered.length - 1}
                  aria-label={`Move ${project.title} down`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-[#090807] text-[#A69A92] hover:text-[#F8F4F0] disabled:opacity-30"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleFeatured(project.id)}
                  aria-label={`Toggle featured for ${project.title}`}
                  className={`inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-[#090807] ${
                    project.featured ? 'text-[#FF6B24]' : 'text-[#A69A92] hover:text-[#F8F4F0]'
                  }`}
                >
                  <Star className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleTogglePublished(project.id)}
                  aria-label={`Toggle publish for ${project.title}`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-[#090807] text-[#A69A92] hover:text-[#F8F4F0]"
                >
                  {project.published ? (
                    <Eye className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <EyeOff className="h-4 w-4 text-amber-400" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(project)}
                  aria-label={`Edit ${project.title}`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-[#090807] text-[#A69A92] hover:text-[#FF6B24]"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(project)}
                  aria-label={`Delete ${project.title}`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-[#090807] text-[#A69A92] hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Project"
        message={`Are you sure you want to remove "${deleteTarget?.title}"? Publish to GitHub afterward to persist this removal.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
