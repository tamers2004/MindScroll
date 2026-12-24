import {
  Atom,
  BookOpen,
  Brain,
  Crown,
  Flag,
  Globe2,
  Landmark,
  Scale,
  Sprout,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { GenreIconKey } from '../../types';

const ICONS: Record<GenreIconKey, LucideIcon> = {
  crown: Crown,
  brain: Brain,
  target: Target,
  scale: Scale,
  landmark: Landmark,
  globe: Globe2,
  'trending-up': TrendingUp,
  users: Users,
  atom: Atom,
  'book-open': BookOpen,
  flag: Flag,
  sprout: Sprout,
};

export function GenreIcon({ icon, className }: { icon: GenreIconKey; className?: string }) {
  const Icon = ICONS[icon] ?? BookOpen;
  return <Icon className={className} aria-hidden="true" />;
}
