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
    id: 'air-cool-r', 
    title: 'Air cool condenser - R MODEL', 
    icon: 'snow-outline' 
  },
  { 
    id: 'air-cool-rg', 
    title: 'Air cool condenser - RG MODEL', 
    icon: 'snow' 
  },
  { 
    id: 'air-cool-rgs', 
    title: 'Air cool condenser - RGS MODEL', 
    icon: 'thermometer-outline' 
  },
  { 
    id: 'l-type', 
    title: 'L-Type Condenser', 
    icon: 'construct-outline' 
  },
  { 
    id: 'window-ac', 
    title: 'Window AC Cooling Coils', 
    icon: 'home-outline' 
  },
  { 
    id: 'indoor', 
    title: 'Indoor Cooling Coils', 
    icon: 'business-outline' 
  },
  { 
    id: 'refrigeration', 
    title: 'Refrigeration Cooling Coils', 
    icon: 'cube-outline' 
  },
  { 
    id: 'custom', 
    title: 'Custom Heat Exchangers', 
    icon: 'build-outline' 
  },
];