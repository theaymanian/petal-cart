import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.4fr_0.8fr_0.8fr] md:py-16">
        <div className="max-w-sm">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary">Adam Flowers · Dubai</p>
          <h2 className="mt-4 font-serif text-3xl font-medium">Flowers that say it beautifully.</h2>
          <Link to="/shop" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary-foreground">
            Find your arrangement <ArrowUpRight size={15} />
          </Link>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/70">Explore</h3>
          <div className="mt-4 space-y-3">
            {[{ to: '/shop', label: 'Shop flowers' }, { to: '/about', label: 'Our atelier' }, { to: '/contact', label: 'Get in touch' }].map(link => (
              <Link key={link.to} to={link.to} className="block text-sm text-primary-foreground transition-colors hover:text-secondary">{link.label}</Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/70">Visit & enquire</h3>
          <div className="mt-4 space-y-2 text-sm text-primary-foreground/85">
            <p>hello@adamflowers.com</p>
            <p>+971 50 123 4567</p>
            <p>Dubai, UAE</p>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20">
        <div className="container flex flex-wrap justify-between gap-2 py-4 text-xs text-primary-foreground/70">
          <span>© 2026 AdamFlowersShop</span>
          <span>Made with care, arranged by hand.</span>
        </div>
      </div>
    </footer>
  );
}