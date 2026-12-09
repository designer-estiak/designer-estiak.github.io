import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ContactSettings, PortfolioProduct } from '../../types/portfolio';
import { filterAndSortProducts } from '../../utils/portfolioLogic';
import { AnimatedContent } from '../../components/animations/AnimatedContent';
import { BlurText } from '../../components/animations/BlurText';
import { TiltedCard } from '../../components/animations/TiltedCard';
import { MediaFrame } from '../../components/common/MediaFrame';
import { ProductModal } from '../../components/products/ProductModal';

interface ProductsSectionProps {
  products: PortfolioProduct[];
  contact: ContactSettings;
  visible: boolean;
}

export function ProductsSection({ products, contact, visible }: ProductsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProduct, setActiveProduct] = useState<PortfolioProduct | null>(null);

  const publishedAll = useMemo(
    () => filterAndSortProducts(products, 'All', false),
    [products]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(publishedAll.map((p) => p.category).filter(Boolean)));
    return ['All', ...unique];
  }, [publishedAll]);

  const filteredProducts = useMemo(
    () => filterAndSortProducts(products, selectedCategory, false),
    [products, selectedCategory]
  );

  // Automatically hide when disabled or empty
  if (!visible || publishedAll.length === 0) {
    return null;
  }

  return (
    <section
      id="products"
      className="relative border-t border-white/[0.08] bg-[#090807] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6B24]">
              Creative Products
            </p>
            <BlurText
              text="Digital Releases & Editions"
              as="h2"
              className="mt-3 text-balance font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F8F4F0]"
            />
          </div>

          {categories.length > 2 && (
            <div
              role="tablist"
              aria-label="Filter products by category"
              className="flex flex-wrap items-center gap-2 border border-white/[0.09] bg-[#15100E] p-1.5"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[38px] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#FF6B24] text-[#090807] font-semibold'
                        : 'text-[#A69A92] hover:text-[#F8F4F0]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredProducts.map((product, index) => (
            <AnimatedContent key={product.id} delay={index * 0.08}>
              <TiltedCard maxTilt={3.5} className="h-full">
                <article className="group flex h-full flex-col border border-white/[0.09] bg-[#1B1411] transition-colors duration-300 hover:border-[#FF6B24]/45">
                  <button
                    type="button"
                    onClick={() => setActiveProduct(product)}
                    aria-label={`Inspect product ${product.title}`}
                    className="flex h-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24]"
                  >
                    <div className="overflow-hidden border-b border-white/[0.08]">
                      <MediaFrame
                        src={product.coverImage}
                        alt={product.title}
                        title={product.title}
                        category={product.category}
                        aspectClass="aspect-[16/10]"
                        variant="product"
                        imgClassName="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-7">
                      <div>
                        <div className="flex items-center justify-between gap-4 text-xs text-[#A69A92]">
                          <span className="uppercase tracking-[0.18em] text-[#FF6B24]">
                            {product.category}
                          </span>
                          {product.priceText && (
                            <span className="font-mono-tabular text-[#F8F4F0]">
                              {product.priceText}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#F8F4F0] transition-colors group-hover:text-[#FF6B24]">
                          {product.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-[#A69A92]">
                          {product.shortDescription}
                        </p>
                      </div>

                      <div className="mt-7 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F4F0]">
                        <span>{product.inquiryLabel || 'Explore Details'}</span>
                        <ArrowUpRight className="h-4 w-4 text-[#FF6B24] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </button>
                </article>
              </TiltedCard>
            </AnimatedContent>
          ))}
        </div>
      </div>

      <ProductModal
        product={activeProduct}
        contact={contact}
        onClose={() => setActiveProduct(null)}
      />
    </section>
  );
}
