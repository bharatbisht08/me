import portfolio from '@/data/portfolio';
import { interpolate } from '@/utils/format';
import { scrollToTop } from '@/utils/scroll';
import { Container, Icon } from '@/components/ui';

export default function Footer() {
  const { personal, footer } = portfolio;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="text-sm text-fg-secondary">{interpolate(footer.copyright, { year })}</p>
          <p className="font-mono text-xs text-fg-muted">{footer.builtWith}</p>
        </div>

        <div className="flex items-center gap-2">
          {personal.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={social.label}
              className="grid h-9 w-9 place-items-center rounded-btn border border-border text-fg-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-bg-raised hover:text-fg"
            >
              <Icon name={social.icon} size={16} />
            </a>
          ))}

          <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />

          <button
            type="button"
            onClick={scrollToTop}
            aria-label={footer.backToTop}
            className="grid h-9 w-9 place-items-center rounded-btn border border-border text-fg-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent-hover"
          >
            <Icon name="arrow-up" size={16} />
          </button>
        </div>
      </Container>
    </footer>
  );
}
