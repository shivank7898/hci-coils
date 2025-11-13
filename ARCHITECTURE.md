# Project Architecture

## Folder Structure

```
app/
├── (tabs)/
│   ├── index.tsx              → Re-exports HomeScreen from components/pages/home
│   ├── categories.tsx         → Re-exports CategoriesScreen
│   ├── cart.tsx              → Re-exports CartScreen
│   ├── custom-coils.tsx      → Re-exports CustomCoilsScreen
│   ├── more.tsx              → Re-exports MoreScreen
│   └── _layout.tsx           → Tab navigation layout
├── (pages)/
│   ├── about.tsx             → Re-exports AboutScreen
│   ├── contact.tsx           → Re-exports ContactScreen
│   ├── gallery.tsx           → Re-exports GalleryScreen
│   ├── profile.tsx           → Re-exports ProfileScreen
│   └── _layout.tsx           → Pages navigation layout
└── _layout.tsx               → Root layout

components/
├── pages/                     → Page-specific components
│   ├── home/
│   │   ├── index.tsx         → HomeScreen (main component)
│   │   └── LatestProducts.tsx → Home-specific product list
│   ├── categories/
│   │   └── index.tsx         → CategoriesScreen
│   ├── cart/
│   │   └── index.tsx         → CartScreen
│   ├── custom-coils/
│   │   └── index.tsx         → CustomCoilsScreen
│   ├── more/
│   │   └── index.tsx         → MoreScreen
│   ├── about/
│   │   └── index.tsx         → AboutScreen
│   ├── contact/
│   │   └── index.tsx         → ContactScreen
│   ├── gallery/
│   │   └── index.tsx         → GalleryScreen
│   └── profile/
│       └── index.tsx         → ProfileScreen
├── shared/                    → Reusable UI components
│   ├── AppHeader.tsx
│   ├── Breadcrumb.tsx
│   ├── CategoryCard.tsx
│   ├── CertCategory.tsx
│   ├── ContactForm.tsx
│   ├── ContactInfo.tsx
│   ├── PageHero.tsx
│   ├── ProductCard.tsx
│   ├── SearchBar.tsx
│   ├── VideoHeader.tsx
│   ├── haptic-tab.tsx
│   ├── ui/
│   │   ├── CustomInput.tsx
│   │   ├── collapsible.tsx
│   │   ├── icon-symbol.tsx
│   │   └── icon-symbol.ios.tsx
│   └── index.ts              → Barrel export
└── index.ts                   → Re-exports shared + pages

api/
├── axiosInstance.ts          → Axios configuration
├── endpoints.ts              → API endpoint constants
├── mutation.ts               → Mutation functions (POST, PUT, DELETE)
├── queries.ts                → Query functions (GET)
└── index.ts                  → Barrel export

store/
├── dynamicStore.ts           → Zustand dynamic state store
├── storage.ts                → AsyncStorage wrapper
└── index.ts                  → Barrel export

types/
├── apiTypes.ts               → API request/response types
├── productTypes.ts           → Product-related types
└── index.ts                  → Barrel export

hooks/
├── useApiQuery.ts            → React Query wrapper for GET
├── useApiMutaion.ts          → React Query wrapper for mutations
└── index.ts                  → Barrel export

helper/
├── apiHelper.ts              → API request helper function
└── index.ts                  → Barrel export

provider/
├── QueryProvider.tsx         → React Query provider
├── SafeAreaProvider.tsx      → Safe area context provider
├── MainProvider.tsx          → Combined providers
└── index.ts                  → Barrel export

constants/
├── certificate.ts            → Certificate-related constants
├── contact.ts                → Contact info constants
└── index.ts                  → Barrel export
```

## Architecture Principles

### 1. Separation of Concerns
- **App routes** (`app/`) - Only handle routing, re-export components
- **Page components** (`components/pages/`) - Contain page logic and page-specific sub-components
- **Shared components** (`components/shared/`) - Reusable UI components

### 2. Colocation
- Page-specific components live with their parent page
- Example: `LatestProducts.tsx` lives in `components/pages/home/` since it's only used on home page

### 3. Import Paths
```typescript
// Shared components
import { ProductCard } from '@/components/shared/ProductCard';
import { VideoHeader } from '@/components/shared';

// Page components (from within same page)
import LatestProducts from './LatestProducts';

// API functions
import { getProducts } from '@/api/queries';

// Types
import { Product } from '@/types';
```

### 4. File Naming
- **Page components**: `index.tsx` (default export)
- **Sub-components**: `ComponentName.tsx` (default export)
- **Shared components**: `ComponentName.tsx` (named or default export)
- **Barrel files**: `index.ts` (re-exports)

### 5. Component Structure
```typescript
// Page component structure
export default function PageScreen() {
  // State
  // Handlers
  // Render
  return <View>...</View>;
}

// Sub-component with ref
const SubComponent = forwardRef<RefHandle>((props, ref) => {
  // Logic
  useImperativeHandle(ref, () => ({ ... }));
  return <View>...</View>;
});
```

## Benefits

✅ **Clean Routes** - App files are just re-exports, no logic
✅ **Colocation** - Related components stay together
✅ **Reusability** - Shared components are clearly separated
✅ **Scalability** - Easy to add new pages and components
✅ **Maintainability** - Clear structure, easy to navigate
✅ **Type Safety** - Strong typing throughout
✅ **Performance** - Code splitting at page level

## Adding New Pages

1. Create page component:
   ```typescript
   // components/pages/new-page/index.tsx
   export default function NewPageScreen() {
     return <View>...</View>;
   }
   ```

2. Create route file:
   ```typescript
   // app/(tabs)/new-page.tsx
   export { default } from '@/components/pages/new-page';
   ```

3. Add to tab navigation in `app/(tabs)/_layout.tsx`

## Adding Shared Components

1. Create component in `components/shared/`:
   ```typescript
   // components/shared/NewComponent.tsx
   export function NewComponent() {
     return <View>...</View>;
   }
   ```

2. Export from `components/shared/index.ts`:
   ```typescript
   export * from './NewComponent';
   ```

3. Use anywhere:
   ```typescript
   import { NewComponent } from '@/components/shared';
   ```

