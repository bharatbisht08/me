import { SiWhatsapp } from 'react-icons/si';
import {
  Activity,
  Gift,
  ArrowDown,
  ChevronDown,
  Headphones,
  KeyRound,
  Landmark,
  Minus,
  Plus,
  Search,
  ShoppingCart,
  Tag,
  Wallet,

  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Braces,
  Briefcase,
  Building2,
  Calendar,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cloud,
  Code2,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  FileText,
  Gauge,
  GitPullRequest,
  Globe,
  GraduationCap,
  Languages,
  Laptop,
  Layers,
  LayoutTemplate,
  Loader2,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Monitor,
  Moon,
  Network,
  Palette,
  PenTool,
  Phone,
  Plug,
  Quote,
  RefreshCw,
  Rocket,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Sun,
  Workflow,
  Wrench,
  X,
  Zap,
} from 'lucide-react';

/*
 * Brand icons (lucide-react no longer ships brand marks).
 * Simplified single-path glyphs that inherit currentColor and accept `size`.
 */
function brandIcon(displayName, path) {
  const Component = ({ size = 24, className, strokeWidth: _ignored, ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d={path} />
    </svg>
  );
  Component.displayName = displayName;
  return Component;
}

const GitHubIcon = brandIcon(
  'GitHubIcon',
  'M12 .5C5.73.5.67 5.56.67 11.83c0 5 3.24 9.25 7.74 10.75.57.1.78-.25.78-.55v-1.93c-3.15.69-3.81-1.52-3.81-1.52-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.44.11-3 0 0 .95-.31 3.12 1.16a10.8 10.8 0 0 1 5.68 0c2.17-1.47 3.12-1.16 3.12-1.16.62 1.56.23 2.71.11 3 .73.79 1.17 1.8 1.17 3.04 0 4.35-2.66 5.31-5.19 5.59.41.35.77 1.04.77 2.1v3.11c0 .3.21.66.79.55a11.34 11.34 0 0 0 7.73-10.75C23.33 5.56 18.27.5 12 .5Z',
);

const LinkedInIcon = brandIcon(
  'LinkedInIcon',
  'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z',
);

const XBrandIcon = brandIcon(
  'XBrandIcon',
  'M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z',
);

/** Name → component registry. Data files reference icons by these keys. */
export const icons = {
  // brands
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  x: XBrandIcon,
  whatsapp: SiWhatsapp,
  // ui
  activity: Activity,
  gift: Gift,
  'arrow-down': ArrowDown,
  'chevron-down': ChevronDown,
  'headphones': Headphones,
  'key': KeyRound,
  'landmark': Landmark,
  'minus': Minus,
  'plus': Plus,
  'search': Search,
  'shopping-cart': ShoppingCart,
  'tag': Tag,
  'wallet': Wallet,

  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'arrow-up': ArrowUp,
  'arrow-up-right': ArrowUpRight,
  'badge-check': BadgeCheck,
  braces: Braces,
  briefcase: Briefcase,
  building: Building2,
  calendar: Calendar,
  'calendar-check': CalendarCheck,
  check: Check,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  clock: Clock,
  close: X,
  cloud: Cloud,
  code: Code2,
  copy: Copy,
  'credit-card': CreditCard,
  download: Download,
  external: ExternalLink,
  file: FileText,
  gauge: Gauge,
  'git-pull-request': GitPullRequest,
  globe: Globe,
  'graduation-cap': GraduationCap,
  languages: Languages,
  laptop: Laptop,
  layers: Layers,
  layout: LayoutTemplate,
  loader: Loader2,
  mail: Mail,
  'map-pin': MapPin,
  menu: Menu,
  message: MessageSquare,
  monitor: Monitor,
  moon: Moon,
  network: Network,
  palette: Palette,
  'pen-tool': PenTool,
  phone: Phone,
  plug: Plug,
  quote: Quote,
  refresh: RefreshCw,
  rocket: Rocket,
  send: Send,
  server: Server,
  shield: ShieldCheck,
  smartphone: Smartphone,
  sparkles: Sparkles,
  star: Star,
  sun: Sun,
  workflow: Workflow,
  wrench: Wrench,
  zap: Zap,
};

/**
 * Render an icon by name (from data) or pass a component directly.
 *   <Icon name="github" size={18} />
 */
export default function Icon({ name, as, size = 18, strokeWidth = 1.75, ...props }) {
  const Component = as ?? icons[name];
  if (!Component) return null;
  return <Component size={size} strokeWidth={strokeWidth} aria-hidden="true" {...props} />;
}
