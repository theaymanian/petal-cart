import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useCart } from '@/hooks/useCart';
import type { Product, Category } from '@/types';
import { defaultProducts, defaultCategories } from '@/data/seed';
import { categoryCoverImages } from '@/data/seed';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import heroImage from '@/assets/hero-flowers.jpg';

export default function ProductDetail() {
  const { id } = useParams();
  const [products] = useLocalStorage<Product[]>('adam-products', defaultProducts);
  const [categories] = useLocalStorage<Category[]>('adam-categories', defaultCategories);
  const { addToCart } = useCart();
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const product = products.find(item => item.id === id);
  if (!product) {
    return (
      <div className="container py-20 text-center">
        <p className="text-muted-foreground">Product not found.</p>
        <Link to="/shop" className="mt-4 inline-block text-primary">Back to Shop</Link>
      </div>
    );
  }

  const category = categories.find(item => item.id === product.categoryId);
  const toggleAddon = (addon: string) => {
    setSelectedAddons(previous => previous.includes(addon) ? previous.filter(item => item !== addon) : [...previous, addon]);
  };

  return (
    <div className="collection-world min-h-[70vh]" data-color-theme={category?.theme ?? 'neutral'}>
      <div className="container py-8 md:py-12">
        <Link to={`/shop${category ? `?category=${encodeURIComponent(category.id)}` : ''}`} className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-collection-ink/70 transition-colors hover:text-collection-accent">
          <ArrowLeft size={15} /> Back to {category?.name || 'all flowers'}
        </Link>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="aspect-[4/4.2] overflow-hidden rounded-sm bg-muted">
            <img
              src={product.imageUrl}
              alt={product.name}
              onError={event => { event.currentTarget.src = category?.theme ? categoryCoverImages[category.theme] : heroImage; }}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="py-4 lg:py-10">
            {category && <span className="text-xs font-semibold uppercase tracking-[0.18em] text-collection-accent">{category.name}</span>}
            <h1 className="mt-3 text-4xl font-medium leading-tight text-collection-ink md:text-5xl">{product.name}</h1>
            <p className="mt-4 text-2xl font-medium text-collection-accent">${product.price}</p>
            <p className="mt-5 max-w-xl leading-relaxed text-collection-ink/75">{product.description}</p>

            {product.addons.length > 0 && (
              <div className="mt-8 border-t border-collection-ink/15 pt-5">
                <h2 className="font-serif text-lg font-medium text-collection-ink">Add a finishing touch</h2>
                <div className="mt-4 space-y-3">
                  {product.addons.map(addon => (
                    <label key={addon} className="flex cursor-pointer items-center gap-3 text-sm text-collection-ink">
                      <Checkbox checked={selectedAddons.includes(addon)} onCheckedChange={() => toggleAddon(addon)} />
                      <span>{addon}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <Button onClick={() => addToCart(product, selectedAddons)} className="mt-8 w-full gap-2 py-6 text-base sm:w-auto sm:px-10" size="lg">
              Add to bag <ArrowUpRight size={17} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}