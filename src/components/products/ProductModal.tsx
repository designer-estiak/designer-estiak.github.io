import React, { useEffect, useState } from 'react';
import { ExternalLink, Mail, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ContactSettings, PortfolioProduct } from '../../types/portfolio';
import { MediaFrame } from '../common/MediaFrame';

interface ProductModalProps {
  product: PortfolioProduct | null;
  contact: ContactSettings;
  onClose: () => void;
}

export function ProductModal({ product, contact, onClose }: ProductModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const images = [
    ...(product.coverImage ? [product.coverImage] : []),
    ...product.previewImages.filter(Boolean),
  ];
  const currentImg = images[activeImageIdx] || '';

  const mailtoSubject = encodeURIComponent(`Product Inquiry: ${product.title}`);
  const mailtoBody = encodeURIComponent(
    `Hi Estiak,\n\nI would like to inquire about "${product.title}" (${product.category}).\n\nThank you.`
  );
  const mailtoHref = `mailto:${contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={product.title}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-md"
      >
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          data-lenis-prevent
          className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-white/[0.12] bg-[#15100E] text-[#F8F4F0]"
        >
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.08] bg-[#15100E]/95 px-6 py-4 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A69A92]">
              <span className="text-[#FF6B24]">{product.category}</span>
              {product.priceText && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{product.priceText}</span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.12] text-[#F8F4F0] hover:border-[#FF6B24] hover:text-[#FF6B24]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
            {/* Left: Preview Media */}
            <div className="lg:col-span-7 space-y-3">
              <div className="overflow-hidden border border-white/[0.08]">
                <MediaFrame
                  src={currentImg}
                  alt={product.title}
                  title={product.title}
                  category={product.category}
                  aspectClass="aspect-[4/3]"
                  variant="product"
                />
              </div>

              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-2.5">
                  {images.map((img, idx) => (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`Select preview ${idx + 1}`}
                      className={`overflow-hidden border transition-colors ${
                        activeImageIdx === idx
                          ? 'border-[#FF6B24]'
                          : 'border-white/[0.09] hover:border-white/30'
                      }`}
                    >
                      <MediaFrame
                        src={img}
                        alt={`${product.title} preview ${idx + 1}`}
                        aspectClass="aspect-[4/3]"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Details & Inquiry Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F8F4F0]">
                  {product.title}
                </h3>
                {product.priceText && (
                  <p className="mt-3 font-mono-tabular text-sm text-[#FF6B24]">
                    {product.priceText}
                  </p>
                )}
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A69A92]">
                  {product.fullDescription || product.shortDescription}
                </p>
              </div>

              <div className="space-y-3 border-t border-white/[0.08] pt-6">
                <a
                  href={mailtoHref}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#FF6B24] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#090807] transition-colors hover:bg-[#ff7f42]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{product.inquiryLabel || 'Inquire via Email'}</span>
                </a>

                <a
                  href={`tel:${contact.phone}`}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 border border-white/[0.14] bg-[#090807] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F4F0] transition-colors hover:border-[#FF6B24] hover:text-[#FF6B24]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {contact.phone}</span>
                </a>

                {product.externalUrl && (
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 border border-white/[0.1] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#A69A92] transition-colors hover:border-white/30 hover:text-[#F8F4F0]"
                  >
                    <span>View External Link</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
