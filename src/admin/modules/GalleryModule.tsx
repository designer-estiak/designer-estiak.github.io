import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Plus, Trash2, X } from 'lucide-react';
import type { GalleryItem, GitHubConfig, ProjectCategory } from '../../types/portfolio';
import { reorderByDirection } from '../../utils/portfolioLogic';
import { ConfirmModal } from '../components/ConfirmModal';
import { ImageUploader } from '../components/ImageUploader';
import { MediaFrame } from '../../components/common/MediaFrame';

interface GalleryModuleProps {
  gallery: GalleryItem[];
  githubConfig: GitHubConfig;
  token: string | null;
  onChange: (next: GalleryItem[]) => void;
}

const CATEGORIES: ProjectCategory[] = ['Cinematography', 'Photography', 'Graphic Design'];

export function GalleryModule({
  gallery,
  githubConfig,
  token,
  onChange,
}: GalleryModuleProps) {
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<GalleryItem | null>(null);

  const sorted = useMemo(() => [...gallery].sort((a, b) => a.order - b.order), [gallery]);

  const startNew = () => {
    setError('');
    setIsCreating(true);
    setEditing({
      id: `gal-${Date.now().toString(36)}`,
      title: '',
      category: 'Photography',
      imageUrl: '',
      caption: '',
      published: true,
      order: gallery.length + 1,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.title.trim()) {
      setError('Frame title is required.');
      return;
    }
    if (!editing.imageUrl.trim()) {
      setError('Upload an image or provide a valid image path.');
      return;
    }

    const cleaned: GalleryItem = {
      ...editing,
      title: editing.title.trim(),
      caption: editing.caption.trim(),
      imageUrl: editing.imageUrl.trim(),
    };

    if (isCreating) {
      onChange([...gallery, cleaned]);
    } else {
      onChange(gallery.map((g) => (g.id === cleaned.id ? cleaned : g)));
    }
    setEditing(null);
    setIsCreating(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#F8F4F0]">
            Gallery Management
          </h2>
          <p className="mt-1 text-sm text-[#A69A92]">
            Upload individual photography stills, behind-the-scenes frames, and visual artworks.
          </p>
        </div>

        <button
          type="button"
          onClick={startNew}
          className="inline-flex min-h-[42px] items-center gap-2 bg-[#FF6B24] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#090807] hover:bg-[#ff7f42] shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>Add Gallery Frame</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="space-y-5 border border-[#FF6B24]/40 bg-[#15100E] p-6"
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <h3 className="text-lg font-semibold text-[#F8F4F0]">
              {isCreating ? 'New Gallery Frame' : `Edit: ${editing.title}`}
            </h3>
            <button type="button" onClick={() => setEditing(null)} className="text-[#A69A92]">
              <X className="h-5 w-5" />
            </button>
          </div>

          {error && (
            <div role="alert" className="border border-red-500/40 bg-red-950/40 p-3 text-xs text-red-300">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                Title *
              </label>
              <input
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                Category
              </label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value as ProjectCategory })
                }
                className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Caption (Optional)
            </label>
            <input
              type="text"
              value={editing.caption}
              onChange={(e) => setEditing({ ...editing, caption: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <ImageUploader
            label="Gallery Image *"
            value={editing.imageUrl}
            onChange={(next) => setEditing({ ...editing, imageUrl: next })}
            githubConfig={githubConfig}
            token={token}
            prefix="gallery"
          />

          <label className="inline-flex items-center gap-2 text-sm text-[#F8F4F0] cursor-pointer">
            <input
              type="checkbox"
              checked={editing.published}
              onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              className="h-4 w-4 accent-[#FF6B24]"
            />
            <span>Published</span>
          </label>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="border border-white/[0.14] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F4F0]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#FF6B24] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#090807]"
            >
              {isCreating ? 'Add Frame' : 'Save Frame'}
            </button>
          </div>
        </form>
      )}

      {sorted.length === 0 ? (
        <div className="border border-white/[0.08] bg-[#15100E] p-10 text-center text-sm text-[#A69A92]">
          No standalone gallery frames added yet. Click &ldquo;Add Gallery Frame&rdquo; to upload stills.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((item, idx) => (
            <div key={item.id} className="border border-white/[0.09] bg-[#15100E]">
              <MediaFrame
                src={item.imageUrl}
                alt={item.title}
                category={item.category}
                aspectClass="aspect-[4/3]"
              />
              <div className="p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-[#FF6B24]">
                  {item.category}
                </p>
                <p className="mt-1 truncate text-sm font-semibold text-[#F8F4F0]">{item.title}</p>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => onChange(reorderByDirection(gallery, item.id, 'up'))}
                      aria-label={`Move ${item.title} up`}
                      className="p-1.5 text-[#A69A92] hover:text-[#F8F4F0] disabled:opacity-30"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === sorted.length - 1}
                      onClick={() => onChange(reorderByDirection(gallery, item.id, 'down'))}
                      aria-label={`Move ${item.title} down`}
                      className="p-1.5 text-[#A69A92] hover:text-[#F8F4F0] disabled:opacity-30"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        onChange(
                          gallery.map((g) =>
                            g.id === item.id ? { ...g, published: !g.published } : g
                          )
                        )
                      }
                      aria-label={`Toggle publish for ${item.title}`}
                      className="p-1.5 text-[#A69A92]"
                    >
                      {item.published ? (
                        <Eye className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <EyeOff className="h-4 w-4 text-amber-400" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCreating(false);
                        setEditing(item);
                      }}
                      aria-label={`Edit ${item.title}`}
                      className="p-1.5 text-[#A69A92] hover:text-[#FF6B24]"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      aria-label={`Delete ${item.title}`}
                      className="p-1.5 text-[#A69A92] hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Gallery Frame"
        message={`Remove "${deleteTarget?.title}" from the gallery?`}
        onConfirm={() => {
          if (!deleteTarget) return;
          onChange(
            gallery
              .filter((g) => g.id !== deleteTarget.id)
              .map((g, idx) => ({ ...g, order: idx + 1 }))
          );
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
