import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Gift, Heart, Leaf, Sparkles, Star, Truck } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { Category, Product, LandingContent } from '@/types';
import { defaultLandingContent } from '@/data/defaultLandingContent';
import { categoryCoverImages, defaultProducts, defaultCategories } from '@/data/seed';
import ProductCard from '@/components/shop/ProductCard';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-flowers.jpg';
import weddingImage from '@/assets/wedding-flowers.jpg';
import ceremonialImage from '@/assets/ceremonial-flowers.jpg';
import headerFilm from '@/assets/flower-atelier-header.mp4.asset.json';

const serviceIcons = [Heart, Star, Sparkles, Truck];
const whyIcons = [Leaf, Gift, Truck];

export default function Index() {
  const [products] = useLocalStorage<Product[]>('adam-products', defaultProducts);
  const [categories] = useLocalStorage<Category[]>('adam-categories', defaultCategories);
  const [content] = useLocalStorage<LandingContent>('adam-landing', defaultLandingContent);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const featured = products.filter(product => product.featured).slice(0, 4);
  const heroPoster = content.hero.imageUrl || heroImage;

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(motionPreference.matches);
    updatePreference();
    motionPreference.addEventListener('change', updatePreference);
    return () => motionPreference.removeEventListener('change', updatePreference);
  }, []);

  return (
    <div>
      <section className="relative h-[72svh] min-h-[560px] max-h-[820px] overflow-hidden bg-foreground">
        <img src={heroPoster} alt="" className="absolute inset-0 h-full w-full object-cover" />
        {!prefersReducedMotion && !videoFailed && (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={heroPoster}
            aria-hidden="true"
            tabIndex={-1}
            onError={() => setVideoFailed(true)}
          >
            <source src={headerFilm.url} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-foreground/45" />
        <div className="container relative z-10 flex h-full flex-col justify-center py-16 text-primary-foreground">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Adam Flowers · Dubai</p>
          <h1 className="mt-5 max-w-3xl text-5xl font-medium leading-[1.02] sm:text-6xl lg:text-7xl">{content.hero.title}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/85 md:text-lg">{content.hero.subtitle}</p>
          <Button asChild size="lg" className="mt-8 w-fit gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
            <Link to="/shop">{content.hero.buttonText || 'Discover the collections'} <ArrowRight size={17} /></Link>
          </Button>
          <div className="mt-12 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-primary-foreground/75">
            <span className="h-px w-10 bg-secondary" /> Made for the moments that matter
          </div>
        </div>
      </section>

      <section id="collections" className="container py-16 md:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Explore by color</p>
            <h2 className="mt-3 text-3xl font-medium text-foreground md:text-5xl">Choose your color story.</h2>
          </div>
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary">
            All flowers <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {categories.map((category, index) => {
            const product = products.find(item => item.categoryId === category.id);
            return (
              <Link
                key={category.id}
                to={`/shop?category=${encodeURIComponent(category.id)}`}
                className="collection-world group block overflow-hidden rounded-sm border border-border/70"
                data-color-theme={category.theme ?? 'neutral'}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={category.theme ? categoryCoverImages[category.theme] : product?.imageUrl || heroImage}
                  alt={product ? product.name : category.name}
                  onError={event => { event.currentTarget.src = heroImage; }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                  <span className="absolute left-3 top-3 bg-background/95 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-foreground">0{index + 1}</span>
                  <span className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-background text-foreground transition-transform group-hover:-translate-y-1">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <div className="px-3 py-4 sm:px-4">
                  <h3 className="font-serif text-lg font-medium text-collection-ink sm:text-xl">{category.name}</h3>
                  <p className="mt-1 text-xs text-collection-ink/70">{products.filter(item => item.categoryId === category.id).length} arrangements</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="bg-muted/55 py-16 md:py-24">
          <div className="container">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">The atelier edit</p>
                <h2 className="mt-3 text-3xl font-medium text-foreground md:text-5xl">Most loved, lately.</h2>
              </div>
              <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary">
                View all arrangements <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {featured.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
          </div>
        </section>
      )}

      <section className="container py-16 md:py-24">
        <div className="mb-8 max-w-2xl md:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{content.weddings.sectionLabel}</p>
          <h2 className="mt-3 text-3xl font-medium text-foreground md:text-5xl">{content.weddings.sectionTitle}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{content.weddings.sectionDescription}</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
          <article className="group relative min-h-[380px] overflow-hidden rounded-sm bg-foreground">
            <img src={content.weddings.weddingImageUrl || weddingImage} alt="Wedding floral arrangements" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
            <div className="absolute inset-0 bg-foreground/50" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">Weddings</p>
              <h3 className="mt-3 text-2xl font-medium md:text-3xl">{content.weddings.weddingTitle}</h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-primary-foreground/85">{content.weddings.weddingDescription}</p>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary-foreground">
                Request a consultation <ArrowUpRight size={16} />
              </Link>
            </div>
          </article>
          <article className="group relative min-h-[380px] overflow-hidden rounded-sm bg-foreground">
            <img src={content.weddings.ceremonialImageUrl || ceremonialImage} alt="Ceremonial flower decorations" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
            <div className="absolute inset-0 bg-foreground/50" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">Ceremonies</p>
              <h3 className="mt-3 text-2xl font-medium md:text-3xl">{content.weddings.ceremonialTitle}</h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-primary-foreground/85">{content.weddings.ceremonialDescription}</p>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary-foreground">
                Get a quote <ArrowUpRight size={16} />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-secondary py-7 text-secondary-foreground">
        <div className="container flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-14">
          {content.services.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            return <div key={service} className="flex items-center gap-2 text-sm font-semibold"><Icon size={16} /> {service}</div>;
          })}
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">The Adam Flowers difference</p>
          <h2 className="mt-3 text-3xl font-medium text-foreground md:text-5xl">Care in every detail.</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-3 md:gap-12">
          {content.whyChooseUs.map((item, index) => {
            const Icon = whyIcons[index % whyIcons.length];
            return (
              <article key={item.title} className="border-t border-border pt-5 text-center md:text-left">
                <div className="mx-auto flex size-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground md:mx-0"><Icon size={19} /></div>
                <h3 className="mt-4 font-serif text-xl font-medium text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}