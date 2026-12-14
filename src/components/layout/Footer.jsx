import { siteData } from '../../data/siteData';

// Verbatim footer line with external Terms of Service and Privacy Policy links.
export function Footer() {
  return (
    <footer className="py-4 px-2 text-center text-xs text-ink-muted">
      <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 leading-relaxed">
        <span>{siteData.brand.copyright}</span>
        {siteData.legalLinks.map((link) => (
          <span key={link.id} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true">|</span>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:underline text-ink-muted hover:text-primary transition-colors py-1"
            >
              {link.label}
            </a>
          </span>
        ))}
      </p>
    </footer>
  );
}
