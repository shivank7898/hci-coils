import { Ionicons } from '@expo/vector-icons';
import { ComponentProps } from 'react';

export interface Category {
  id: string;
  title: string;
  icon: ComponentProps<typeof Ionicons>['name'];
}

export const PRODUCT_CATEGORIES: Category[] = [
  { 
    id: 'all', 
    title: 'View all', 
    icon: 'grid-outline' 
  },
  { 
    id: 'air-cool-condenser-r', 
    title: 'Air cool condenser - R MODEL', 
    icon: 'snow-outline' 
  },
  { 
    id: 'air-cool-condenser-rg', 
    title: 'Air cool condenser - RG MODEL', 
    icon: 'snow' 
  },
  { 
    id: 'air-cool-condenser-rgs', 
    title: 'Air cool condenser - RGS MODEL', 
    icon: 'thermometer-outline' 
  },
  { 
    id: 'l-type-condenser', 
    title: 'L-Type Condenser', 
    icon: 'construct-outline' 
  },
  { 
    id: 'window-ac-cooling-coils', 
    title: 'Window AC Cooling Coils', 
    icon: 'home-outline' 
  },
  { 
    id: 'indoor-cooling-coils', 
    title: 'Indoor Cooling Coils', 
    icon: 'business-outline' 
  },
  { 
    id: 'refrigeration-cooling-coils', 
    title: 'Refrigeration Cooling Coils', 
    icon: 'cube-outline' 
  },
  { 
    id: 'custom-heat-exchangers', 
    title: 'Custom Heat Exchangers', 
    icon: 'build-outline' 
  },
];

export const CATEGORY_GRADIENTS: Record<string, [string, string]> = {
  'air-cool-condenser-r': ['#E8F5F6', '#D4EDF0'], // Soft teal
  'air-cool-condenser-rg': ['#F0F8FF', '#E6F3FF'], // Alice blue
  'air-cool-condenser-rgs': ['#FFF0F5', '#FFE4E9'], // Soft pink
  'l-type-condenser': ['#F5FFFA', '#E8F8F5'], // Mint cream
  'window-ac-cooling-coils': ['#FFF8E1', '#FFF3C4'], // Soft yellow
  'indoor-cooling-coils': ['#F3E5F5', '#E1BEE7'], // Soft purple
  'refrigeration-cooling-coils': ['#E0F2F1', '#B2DFDB'], // Light teal
  'custom-heat-exchangers': ['#FCE4EC', '#F8BBD0'], // Light pink
};