import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Plus, Trash2, X } from 'lucide-react';
import type { GitHubConfig, TestimonialItem } from '../../types/portfolio';
import { reorderByDirection } from '../../utils/portfolioLogic';
import { ConfirmModal } from '../components/ConfirmModal';
import { ImageUploader } from '../components/ImageUploader';

interface TestimonialsModuleProps {
  testimonials: TestimonialItem[];
  githubConfig: GitHubConfig;
  token: string | null;
  onChange: (next: TestimonialItem[]) => void;
}

export function TestimonialsModule({
  testimonials,
  githubConfig,
  token,
  onChange,
}: TestimonialsModuleProps) {
  const [editing, setEditing] = useState<TestimonialItem | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<TestimonialItem | null>(null);

  const sorted = useMemo(
    () => [...testimonials].sort((a, b) => a.order - b.order),
    [testimonials]
  );

  const startNew = () => {
    setError('');
    setIsCreating(true);
    setEditing({
      id: `test-${Date.now().toString(36)}`,
      clientName: '',
      clientRole: '',
      text: '',
      clientImage: '',
      projectRef: '',
      published: true,
      order: testimonials.length + 1,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.clientName.trim() || !editing.text.trim()) {
      setError('Client name and testimonial quote are required.');
      return;
    }

    const cleaned: TestimonialItem = {
      ...editing,
      clientName: editing.clientName.trim(),
      clientRole: editing.clientRole.trim(),
      text: editing.text.trim(),
      projectRef: editing.projectRef.trim(),
    };

    if (isCreating) {
      onChange([...testimonials, cleaned]);
    } else {
      onChange(testimonials.map((t) => (t.id === cleaned.id ? cleaned : t)));
    }
    setEditing(null);
    setIsCreating(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#F8F4F0]">
            Testimonials
          </h2>
          <p className="mt-1 text-sm text-[#A69A92]">
            The Testimonials section remains hidden on your public site until at least one item is published.
          </p>
        </div>

        <button
          type="button"
          onClick={startNew}
          className="inline-flex min-h-[42px] items-center gap-2 bg-[#FF6B24] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#090807] hover:bg-[#ff7f42] shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="space-y-5 border border-[#FF6B24]/40 bg-[#15100E] p-6"
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <h3 className="text-lg font-semibold text-[#F8F4F0]">
              {isCreating ? 'New Testimonial' : `Edit: ${editing.clientName}`}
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                Client Name *
              </label>
              <input
                type="text"
                value={editing.clientName}
                onChange={(e) => setEditing({ ...editing, clientName: e.target.value })}
                className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                Client Role
              </label>
              <input
                type="text"
                value={editing.clientRole}
                onChange={(e) => setEditing({ ...editing, clientRole: e.target.value })}
                className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                Project Reference (Optional)
              </label>
              <input
                type="text"
                value={editing.projectRef}
                onChange={(e) => setEditing({ ...editing, projectRef: e.target.value })}
                className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Testimonial Quote *
            </label>
            <textarea
              rows={3}
              value={editing.text}
              onChange={(e) => setEditing({ ...editing, text: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <ImageUploader
            label="Client Image (Optional)"
            value={editing.clientImage}
            onChange={(next) => setEditing({ ...editing, clientImage: next })}
            githubConfig={githubConfig}
            token={token}
            prefix="client"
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
              {isCreating ? 'Add Testimonial' : 'Save Testimonial'}
            </button>
          </div>
        </form>
      )}

      {sorted.length === 0 ? (
        <div className="border border-white/[0.08] bg-[#15100E] p-10 text-center text-sm text-[#A69A92]">
          No testimonials yet. Add genuine client feedback when ready to publish it.
        </div>
      ) : (
        <div className="divide-y divide-white/[0.08] border border-white/[0.09] bg-[#15100E]">
          {sorted.map((item, idx) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#F8F4F0]">
                  {item.clientName}
                  {item.clientRole ? (
                    <span className="font-normal text-[#A69A92]"> · {item.clientRole}</span>
                  ) : null}
                </p>
                <p className="mt-1 text-xs text-[#A69A92] line-clamp-2">&ldquo;{item.text}&rdquo;</p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => onChange(reorderByDirection(testimonials, item.id, 'up'))}
                  aria-label={`Move ${item.clientName} up`}
                  className="p-2 text-[#A69A92] hover:text-[#F8F4F0] disabled:opacity-30"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={idx === sorted.length - 1}
                  onClick={() => onChange(reorderByDirection(testimonials, item.id, 'down'))}
                  aria-label={`Move ${item.clientName} down`}
                  className="p-2 text-[#A69A92] hover:text-[#F8F4F0] disabled:opacity-30"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChange(
                      testimonials.map((t) =>
                        t.id === item.id ? { ...t, published: !t.published } : t
                      )
                    )
                  }
                  aria-label={`Toggle publish for ${item.clientName}`}
                  className="p-2"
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
                  aria-label={`Edit ${item.clientName}`}
                  className="p-2 text-[#A69A92] hover:text-[#FF6B24]"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  aria-label={`Delete ${item.clientName}`}
                  className="p-2 text-[#A69A92] hover:text-red-400"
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
        title="Delete Testimonial"
        message={`Delete testimonial from "${deleteTarget?.clientName}"?`}
        onConfirm={() => {
          if (!deleteTarget) return;
          onChange(
            testimonials
              .filter((t) => t.id !== deleteTarget.id)
              .map((t, idx) => ({ ...t, order: idx + 1 }))
          );
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
