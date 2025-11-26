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