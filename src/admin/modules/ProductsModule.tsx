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
import type { GitHubConfig, PortfolioProduct } from '../../types/portfolio';
import { reorderByDirection, validateProductInput } from '../../utils/portfolioLogic';
import { ConfirmModal } from '../components/ConfirmModal';
import { ImageUploader } from '../components/ImageUploader';
import { MediaFrame } from '../../components/common/MediaFrame';

interface ProductsModuleProps {
  products: PortfolioProduct[];
  githubConfig: GitHubConfig;
  token: string | null;
  onChange: (next: PortfolioProduct[]) => void;
}

const EMPTY_PRODUCT: Omit<PortfolioProduct, 'id' | 'order'> = {
  title: '',
  category: 'Color & LUTs',
  shortDescription: '',
  fullDescription: '',
  coverImage: '',
  previewImages: [],
  priceText: '',
  externalUrl: '',
  inquiryLabel: 'Inquire About This Product',
  featured: false,
  published: true,
  isSample: false,
};

export function ProductsModule({
  products,
  githubConfig,
  token,
  onChange,
}: ProductsModuleProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [editing, setEditing] = useState<PortfolioProduct | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<PortfolioProduct | null>(null);
  const [pendingPreviewUpload, setPendingPreviewUpload] = useState('');

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));
    return ['All', ...uniq];
  }, [products]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...products]
      .sort((a, b) => a.order - b.order)
      .filter((p) => (categoryFilter === 'All' ? true : p.category === categoryFilter))
      .filter((p) =>
        q
          ? p.title.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
          : true
      );
  }, [products, search, categoryFilter]);

  const startNew = () => {
    setFormErrors([]);
    setIsCreating(true);
    setEditing({
      ...EMPTY_PRODUCT,
      id: `prod-${Date.now().toString(36)}`,
      order: products.length + 1,
    });
  };

  const startEdit = (product: PortfolioProduct) => {
    setFormErrors([]);
    setIsCreating(false);
    setEditing({ ...product, previewImages: [...product.previewImages] });
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const errors = validateProductInput(editing);
    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    const cleaned: PortfolioProduct = {
      ...editing,
      title: editing.title.trim(),
      category: editing.category.trim(),
      shortDescription: editing.shortDescription.trim(),
      fullDescription: editing.fullDescription.trim() || editing.shortDescription.trim(),
      priceText: editing.priceText.trim(),
      externalUrl: editing.externalUrl.trim(),
      inquiryLabel: editing.inquiryLabel.trim() || 'Inquire About This Product',
      isSample: false,
    };

    if (isCreating) {
      onChange([...products, cleaned]);
    } else {
      onChange(products.map((p) => (p.id === cleaned.id ? cleaned : p)));
    }
    setEditing(null);
    setIsCreating(false);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    onChange(
      products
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
            Product Showcase
          </h2>
          <p className="mt-1 text-sm text-[#A69A92]">
            Manage digital products, LUT packs, presets, prints, and inquiry-based catalog items.
          </p>
        </div>

        <button
          type="button"
          onClick={startNew}
          className="inline-flex min-h-[42px] items-center gap-2 bg-[#FF6B24] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#090807] hover:bg-[#ff7f42] shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>Add Product</span>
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
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full border border-white/[0.12] bg-[#090807] py-2 pl-9 pr-3 text-sm text-[#F8F4F0] placeholder-[#A69A92]/60 focus:border-[#FF6B24] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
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
              {isCreating ? 'New Product' : `Edit: ${editing.title}`}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              aria-label="Close product editor"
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
                Product Title *
              </label>
              <input
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                placeholder="e.g. Studio Amber LUT Suite"
                className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                Category *
              </label>
              <input
                type="text"
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                placeholder="e.g. Color & LUTs, Prints, Design Kits"
                className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                Price Text (Optional)
              </label>
              <input
                type="text"
                value={editing.priceText}
                onChange={(e) => setEditing({ ...editing, priceText: e.target.value })}
                placeholder="e.g. $29 or By Inquiry"
                className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
                External Product URL (Optional)
              </label>
              <input
                type="url"
                value={editing.externalUrl}
                onChange={(e) => setEditing({ ...editing, externalUrl: e.target.value })}
                placeholder="https://..."
                className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Short Description *
            </label>
            <textarea
              rows={2}
              value={editing.shortDescription}
              onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Full Product Description
            </label>
            <textarea
              rows={3}
              value={editing.fullDescription}
              onChange={(e) => setEditing({ ...editing, fullDescription: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A69A92]">
              Inquiry Button Label
            </label>
            <input
              type="text"
              value={editing.inquiryLabel}
              onChange={(e) => setEditing({ ...editing, inquiryLabel: e.target.value })}
              className="mt-1.5 w-full border border-white/[0.12] bg-[#090807] px-3.5 py-2.5 text-sm text-[#F8F4F0] focus:border-[#FF6B24] focus:outline-none"
            />
          </div>

          <ImageUploader
            label="Product Cover Image"
            value={editing.coverImage}
            onChange={(next) => setEditing({ ...editing, coverImage: next })}
            githubConfig={githubConfig}
            token={token}
            prefix="product-cover"
          />

          <div className="space-y-4 border-t border-white/[0.08] pt-5">
            <ImageUploader
              label="Add Preview Gallery Image"
              value={pendingPreviewUpload}
              onChange={(next) => {
                if (next) {
                  setEditing((prev) =>
                    prev
                      ? { ...prev, previewImages: [...prev.previewImages, next] }
                      : null
                  );
                  setPendingPreviewUpload('');
                }
              }}
              githubConfig={githubConfig}
              token={token}
              prefix="product-preview"
            />

            {editing.previewImages.length > 0 && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {editing.previewImages.map((img, idx) => (
                  <div key={`${img}-${idx}`} className="relative border border-white/[0.1] bg-[#090807]">
                    <MediaFrame src={img} alt={`Preview ${idx + 1}`} aspectClass="aspect-[4/3]" />
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          previewImages: editing.previewImages.filter((_, i) => i !== idx),
                        })
                      }
                      aria-label={`Remove preview image ${idx + 1}`}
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
              <span>Featured Product</span>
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
              {isCreating ? 'Add to Draft' : 'Update Product'}
            </button>
          </div>
        </form>
      )}

      {/* Products List */}
      {filtered.length === 0 ? (
        <div className="border border-white/[0.08] bg-[#15100E] p-10 text-center text-sm text-[#A69A92]">
          No products found. Add a creative product to display in your showcase.
        </div>
      ) : (
        <div className="divide-y divide-white/[0.08] border border-white/[0.09] bg-[#15100E]">
          {filtered.map((product, index) => (
            <div
              key={product.id}
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-24 shrink-0 overflow-hidden border border-white/[0.08]">
                  <MediaFrame
                    src={product.coverImage}
                    alt={product.title}
                    category={product.category}
                    aspectClass="aspect-[4/3]"
                    variant="product"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#A69A92]">
                    <span className="text-[#FF6B24]">{product.category}</span>
                    {product.priceText && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{product.priceText}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className={product.published ? 'text-emerald-400' : 'text-amber-400'}>
                      {product.published ? 'Published' : 'Hidden'}
                    </span>
                  </div>
                  <h3 className="mt-1 truncate text-base font-semibold text-[#F8F4F0]">
                    {product.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-[#A69A92]">
                    {product.shortDescription}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onChange(reorderByDirection(products, product.id, 'up'))}
                  disabled={index === 0}
                  aria-label={`Move ${product.title} up`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-[#090807] text-[#A69A92] hover:text-[#F8F4F0] disabled:opacity-30"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onChange(reorderByDirection(products, product.id, 'down'))}
                  disabled={index === filtered.length - 1}
                  aria-label={`Move ${product.title} down`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-[#090807] text-[#A69A92] hover:text-[#F8F4F0] disabled:opacity-30"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChange(
                      products.map((p) =>
                        p.id === product.id ? { ...p, featured: !p.featured } : p
                      )
                    )
                  }
                  aria-label={`Toggle featured for ${product.title}`}
                  className={`inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-[#090807] ${
                    product.featured ? 'text-[#FF6B24]' : 'text-[#A69A92] hover:text-[#F8F4F0]'
                  }`}
                >
                  <Star className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChange(
                      products.map((p) =>
                        p.id === product.id ? { ...p, published: !p.published } : p
                      )
                    )
                  }
                  aria-label={`Toggle publish for ${product.title}`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-[#090807] text-[#A69A92] hover:text-[#F8F4F0]"
                >
                  {product.published ? (
                    <Eye className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <EyeOff className="h-4 w-4 text-amber-400" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(product)}
                  aria-label={`Edit ${product.title}`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-[#090807] text-[#A69A92] hover:text-[#FF6B24]"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(product)}
                  aria-label={`Delete ${product.title}`}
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
        title="Delete Product"
        message={`Remove "${deleteTarget?.title}" from your product showcase? Publish to GitHub to persist.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
