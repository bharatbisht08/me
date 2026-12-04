import portfolio from '@/data/portfolio';
import { cn } from '@/utils/cn';
import { scrollToTop } from '@/utils/scroll';

/** Name wordmark in Space Grotesk with an accent dot. Click scrolls to top. */
export default function Logo({ className, onClick }) {
  const { meta, navigation } = portfolio;

  return (
    <a
      href="#home"
      aria-label={`${meta.logoText} — ${navigation.homeLabel}`}
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
        scrollToTop();
      }}
      className={cn(
        'touch-target group inline-flex items-baseline rounded-btn font-heading text-lg font-semibold tracking-tight text-fg',
        className,
      )}
    >
      {meta.logoText}
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-300 ease-out-expo group-hover:scale-150"
      />
    </a>
  );
}
