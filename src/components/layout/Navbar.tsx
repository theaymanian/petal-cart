import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { Category, Product } from '@/types';
import { categoryCoverImages, defaultCategories, defaultProducts } from '@/data/seed';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-flowers.jpg';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';

const simpleLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

function categoryHref(category: Category) {
  return `/shop?category=${encodeURIComponent(category.id)}`;
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navigationValue, setNavigationValue] = useState('');
  const { itemCount } = useCart();
  const location = useLocation();
  const [products] = useLocalStorage<Product[]>('adam-products', defaultProducts);
  const [categories] = useLocalStorage<Category[]>('adam-categories', defaultCategories);

  const categoryImage = (category: Category) => category.theme
    ? categoryCoverImages[category.theme]
    : products.find(product => product.categoryId === category.id)?.imageUrl || heroImage;
  const categoryCount = (categoryId: string) => products.filter(product => product.categoryId === categoryId).length;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="container flex h-[74px] items-center justify-between gap-5">
        <Link to="/" className="flex shrink-0 items-center gap-3 text-foreground" aria-label="Adam Flowers home">
          <span className="font-serif text-2xl font-semibold leading-none">ADAM</span>
          <span className="hidden border-l border-border pl-3 text-[10px] font-semibold uppercase leading-tight tracking-[0.18em] text-muted-foreground sm:block">
            Flower<br />Atelier
          </span>
        </Link>

        <NavigationMenu value={navigationValue} onValueChange={setNavigationValue} className="hidden w-full max-w-none flex-1 justify-center md:flex" delayDuration={100}>
          <NavigationMenuList className="gap-1">
            {simpleLinks.slice(0, 1).map(link => (
              <NavigationMenuItem key={link.to}>
                <NavigationMenuLink asChild>
                  <Link to={link.to} className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${location.pathname === link.to ? 'text-primary' : 'text-muted-foreground'}`}>
                    {link.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}

            <NavigationMenuItem>
              <NavigationMenuTrigger className={`bg-transparent px-3 text-sm hover:bg-transparent hover:text-primary data-[state=open]:bg-transparent ${location.pathname.startsWith('/shop') || location.pathname.startsWith('/product/') ? 'text-primary' : 'text-muted-foreground'}`}>
                Shop
              </NavigationMenuTrigger>
              <NavigationMenuContent className="max-w-[94vw] overflow-hidden border-0 p-0 shadow-none md:w-[920px]">
                <div className="grid grid-cols-[190px_1fr] bg-card">
                  <div className="flex flex-col justify-between bg-primary p-6 text-primary-foreground">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary">The flower atelier</p>
                      <h2 className="mt-4 font-serif text-2xl leading-tight">Find your<br />color story.</h2>
                    </div>
                    <NavigationMenuLink asChild>
                      <Link to="/shop" onClick={() => setNavigationValue('')} className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary-foreground hover:text-secondary">
                        Explore everything <span aria-hidden="true">↗</span>
                      </Link>
                    </NavigationMenuLink>
                  </div>
                  <div className="grid grid-cols-2 gap-3 p-4 lg:grid-cols-4">
                    {categories.map(category => (
                      <NavigationMenuLink key={category.id} asChild>
                        <Link to={categoryHref(category)} onClick={() => setNavigationValue('')} className="collection-world group overflow-hidden rounded-sm border border-border/70" data-color-theme={category.theme ?? 'neutral'}>
                          <div className="aspect-[4/3] overflow-hidden bg-muted">
                            <img src={categoryImage(category)} alt="" onError={event => { event.currentTarget.src = heroImage; }} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                          </div>
                          <div className="p-3">
                            <span className="block text-sm font-medium leading-tight">{category.name}</span>
                            <span className="mt-1 block text-xs text-collection-ink/70">{categoryCount(category.id)} designs</span>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {simpleLinks.slice(1).map(link => (
              <NavigationMenuItem key={link.to}>
                <NavigationMenuLink asChild>
                  <Link to={link.to} className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${location.pathname === link.to ? 'text-primary' : 'text-muted-foreground'}`}>
                    {link.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex shrink-0 items-center gap-2">
          <Link to="/cart" className="relative inline-flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted" aria-label={`Shopping bag, ${itemCount} items`}>
            <ShoppingBag size={20} strokeWidth={1.7} />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-bold text-secondary-foreground">
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </Link>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(open => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="container space-y-5 py-5" aria-label="Mobile navigation">
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {[simpleLinks[0], { to: '/shop', label: 'Shop all' }, ...simpleLinks.slice(1)].map(link => (
                <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className="text-sm font-medium text-foreground hover:text-primary">
                  {link.label}
                </Link>
              ))}
            </div>
            <div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Collections</p>
              <div className="grid grid-cols-2 gap-2">
                {categories.map(category => (
                  <Link
                    key={category.id}
                    to={categoryHref(category)}
                    onClick={() => setMobileOpen(false)}
                    className="collection-world flex min-h-14 items-center justify-between gap-2 rounded-sm border border-border px-3 py-2 text-sm font-medium"
                    data-color-theme={category.theme ?? 'neutral'}
                  >
                    <span>{category.name}</span><span className="text-xs text-collection-ink/70">{categoryCount(category.id)}</span>
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}