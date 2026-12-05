import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { Product, Category } from '@/types';
import { categoryCoverImages, defaultProducts, defaultCategories } from '@/data/seed';
import ProductCard from '@/components/shop/ProductCard';
import heroImage from '@/assets/hero-flowers.jpg';

function collectionHref(categoryId: string) {
  return `/shop?category=${encodeURIComponent(categoryId)}`;
}

export default function Shop() {
  const [searchParams] = useSearchParams();
  const activeCategoryId = searchParams.get('category') || 'all';
  const [products] = useLocalStorage<Product[]>('adam-products', defaultProducts);
  const [categories] = useLocalStorage<Category[]>('adam-categories', defaultCategories);

  const activeCategory = categories.find(category => category.id === activeCategoryId);
  const filtered = activeCategoryId === 'all'
    ? products
    : products.filter(product => product.categoryId === activeCategoryId);
  const featureProduct = filtered[0];
  const heading = activeCategory?.name ?? 'Flowers, in every color';
  const description = activeCategory
    ? `A considered collection of ${activeCategory.name.toLowerCase()} arrangements, made to bring a little more feeling to the day.`
    : 'Find the arrangement that says exactly what you mean.';

  return (
    <div className="collection-world" data-color-theme={activeCategory?.theme ?? 'neutral'}>
      <section className="container py-10 md:py-14">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.88fr]">
          <div className="max-w-2xl pb-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-collection-accent">Adam Flowers · The collection</p>
            <h1 className="mt-4 text-4xl font-medium leading-[1.05] text-collection-ink sm:text-5xl lg:text-6xl">{heading}</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-collection-ink/75 md:text-lg">{description}</p>
            <div className="mt-7 flex items-center gap-3 text-sm text-collection-ink/70">
              <span className="h-px w-9 bg-collection-accent" />
              <span>{filtered.length} {filtered.length === 1 ? 'arrangement' : 'arrangements'} to discover</span>
            </div>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-muted">
            <img
              src={activeCategory?.theme ? categoryCoverImages[activeCategory.theme] : featureProduct?.imageUrl || heroImage}
              alt={activeCategory?.name ? `${activeCategory.name} flower arrangement` : featureProduct?.name || 'A selection of fresh flower arrangements'}
              onError={event => { event.currentTarget.src = heroImage; }}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 max-w-[80%] bg-background/95 px-4 py-3 text-foreground">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">Freshly gathered</p>
              <p className="mt-1 font-serif text-lg">{featureProduct?.name || 'Made for the moment'}</p>
            </div>
          </div>
        </div>
      </section>

      <nav className="border-y border-collection-ink/15" aria-label="Flower collections">
        <div className="container flex gap-6 overflow-x-auto py-4 text-sm">
          <Link to="/shop" className={`shrink-0 border-b-2 pb-1 font-medium transition-colors ${activeCategoryId === 'all' ? 'border-collection-accent text-collection-accent' : 'border-transparent text-collection-ink/70 hover:text-collection-ink'}`}>
            All flowers
          </Link>
          {categories.map(category => (
            <Link
              key={category.id}
              to={collectionHref(category.id)}
              className={`shrink-0 border-b-2 pb-1 font-medium transition-colors ${activeCategoryId === category.id ? 'border-collection-accent text-collection-accent' : 'border-transparent text-collection-ink/70 hover:text-collection-ink'}`}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </nav>

      <section className="container pb-20 pt-10 md:pb-24 md:pt-14">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-collection-accent">Thoughtfully arranged</p>
            <h2 className="mt-2 text-2xl font-medium text-collection-ink md:text-3xl">{activeCategory ? `The ${activeCategory.name.toLowerCase()}` : 'Made to be remembered'}</h2>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-1 text-sm font-medium text-collection-ink hover:text-collection-accent">
            Request something personal <ArrowUpRight size={15} />
          </Link>
        </div>

        {filtered.length === 0 ? (
          <div className="border-y border-collection-ink/15 py-16 text-center">
            <p className="font-serif text-2xl text-collection-ink">This collection is being gathered.</p>
            <p className="mt-2 text-sm text-collection-ink/70">Check back soon for new arrangements.</p>
            <Link to="/shop" className="mt-5 inline-block text-sm font-semibold text-collection-accent">Browse all flowers</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </section>
    </div>
  );
}