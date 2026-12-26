import {
  Briefcase,
  Building2,
  Film,
  Flower2,
  Globe2,
  Landmark,
  Leaf,
  PawPrint,
  Shuffle,
  Trophy,
  Tv,
  Utensils,
} from 'lucide-react';

interface CategoryIconProps {
  iconName: string;
  className?: string;
}

export function CategoryIcon({ iconName, className = 'w-5 h-5' }: CategoryIconProps) {
  switch (iconName) {
    case 'Globe2':
      return <Globe2 className={className} />;
    case 'Flower2':
      return <Flower2 className={className} />;
    case 'Leaf':
      return <Leaf className={className} />;
    case 'PawPrint':
      return <PawPrint className={className} />;
    case 'Landmark':
      return <Landmark className={className} />;
    case 'Building2':
      return <Building2 className={className} />;
    case 'Tv':
      return <Tv className={className} />;
    case 'Film':
      return <Film className={className} />;
    case 'Trophy':
      return <Trophy className={className} />;
    case 'Utensils':
      return <Utensils className={className} />;
    case 'Briefcase':
      return <Briefcase className={className} />;
    case 'Shuffle':
    default:
      return <Shuffle className={className} />;
  }
}
