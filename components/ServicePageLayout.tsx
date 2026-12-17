import Image from 'next/image';
import Link from 'next/link';
import { ArrowIcon } from './Icons';

type ServiceHeroProps = {
  title: string;
  description: string;
  category: string;
  image: string;
  alt: string;
  imagePosition?: string;
  cta: string;
  ctaId?: string;
  scopeHref: string;
};

export function ServiceHero({
  title, description, category, image, alt, imagePosition, cta, ctaId, scopeHref,
}: ServiceHeroProps) {
  return (
    <header className="service-page-hero" aria-labelledby="service-page-heading">
      <div className="service-page-hero-copy">
        <Link className="service-back" href="/services">← All services</Link>
        <p className="eyebrow">{category}</p>
        <h1 id="service-page-heading">{title}</h1>
        <p className="service-hero-description">{description}</p>
        <div className="service-hero-actions">
          <Link id={ctaId} className="button primary" href="/contact-us">{cta} <ArrowIcon /></Link>
          <a className="service-secondary-cta" href={scopeHref}>Explore the scope <ArrowIcon /></a>
        </div>
      </div>
      <figure className="service-page-hero-photo">
        <Image src={image} alt={alt} fill priority style={{ objectPosition: imagePosition }} sizes="(max-width: 466px) 90vw, (max-width: 700px) 420px, (max-width: 1333px) 31.5vw, 420px" />
      </figure>
    </header>
  );
}

export function ServiceJumpNav({ links }: { links: { href: string; label: string }[] }) {
  return (
    <nav className="service-layout-jumps" aria-label="On this service page">
      {links.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
    </nav>
  );
}
