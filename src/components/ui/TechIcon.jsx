import {
  SiBootstrap,
  SiCss,
  SiExpress,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiWordpress,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import Icon, { icons } from './Icon';

/** Brand logos (react-icons/si). AWS comes from Font Awesome — Simple Icons dropped it. */
export const techLogos = {
  aws: FaAws,
  bootstrap: SiBootstrap,
  css: SiCss,
  express: SiExpress,
  git: SiGit,
  html: SiHtml5,
  javascript: SiJavascript,
  jenkins: SiJenkins,
  laravel: SiLaravel,
  mongodb: SiMongodb,
  mysql: SiMysql,
  nestjs: SiNestjs,
  nextjs: SiNextdotjs,
  nodejs: SiNodedotjs,
  php: SiPhp,
  postgresql: SiPostgresql,
  react: SiReact,
  tailwind: SiTailwindcss,
  typescript: SiTypescript,
  wordpress: SiWordpress,
};

export const isBrandLogo = (name) => Boolean(techLogos[name]);

/**
 * Tech logo by key. Falls back to the UI icon registry for concepts without
 * a brand mark (e.g. "shield" for Auth & RBAC).
 */
export default function TechIcon({ name, size = 20, className, style }) {
  const Logo = techLogos[name];
  if (Logo) return <Logo size={size} className={className} style={style} aria-hidden="true" />;
  if (icons[name]) return <Icon name={name} size={size} className={className} style={style} />;
  return null;
}
