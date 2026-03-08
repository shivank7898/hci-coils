## Project Status

### Project structure

- **`app/` (Expo Router)**
  - `app/(tabs)/`: main tabbed experience – Home, Products, Categories, Custom Coils, Cart, More, and `product-detail`.
  - `app/(auth)/`: auth stack – `sign-in`, `sign-up`, `forget-password`, `otp-verification`, with a dedicated auth layout.
  - `app/(pages)/`: secondary/top-level pages – `about`, `gallery`, `contact`, `profile` wrapper, with their own layout.
  - `app/_layout.tsx`: root layout that wires up theming and navigation.

- **`components/`**
  - `components/pages/`: feature screens broken down by domain:
    - `home/`, `products/`, `categories/`, `product-detail/`, `cart/`
    - `profile/` (Settings, Orders, Enquiry, Custom Coils, Dashboard, modals)
    - `auth/` (SignIn, SignUp, ForgetPassword, OTPVerification)
    - `about/`, `gallery/`, `contact/`, `more/`, `custom-coils/`
  - `components/shared/`: reusable UI primitives and shared building blocks:
    - App shell pieces (`AppHeader`, `SearchBar`, `PageHero`, `VideoHeader`, `Breadcrumb`)
    - Cards (`ProductCard`, `CategoryCard`, `CartItemCard`, `OrderCard`, `CertCategory`)
    - Form/UX components (`CustomInput`, `AnimatedButton`, `Modal`, `ImageModal`, `LottieAnimation`, `ResponsiveContainer`)
    - Shared exports in `components/index.ts` and `components/shared/index.ts`.

- **Other core folders**
  - `hooks/`: custom hooks like `useResponsiveGrid` and API hooks such as `useApiMutation`.
  - `store/`: Zustand stores for auth/user and cart (`useUserStore`, `useCartStore`, etc.).
  - `api/`: API client and mutations (e.g. `submitContactForm`, `verifyEmail`, `resendVerification`).
  - `assets/`: images, icons, and Lottie animations (e.g. `SuccessAnimation`).
  - Root config: `eas.json`, `package.json`, Tailwind, ESLint/TS config.

### Project layout & navigation

- **Auth flow**
  - `/ (auth)/sign-in`, `/sign-up`, `/forget-password`, `/otp-verification` share a consistent centered card layout with `maxWidth: 420`.
  - OTP verification follows the same layout and animation patterns as the other auth forms.

- **Main app (tabs)**
  - `/(tabs)` hosts the primary bottom tab navigation: Home, Products, Categories, Custom Coils, Cart, More.
  - Each tab screen delegates to a corresponding `components/pages/...` feature module (e.g. Products → `components/pages/products/ProductList`).
  - Tab layout is responsive for tablets (larger logo, adjusted tab bar spacing).

- **Secondary pages**
  - `/(pages)/about`, `/(pages)/gallery`, `/(pages)/contact`, `/(pages)/profile` are routed pages that reuse the shared layout components and responsive grids.
  - Profile page mounts `ProfileTabs` (Profile, My Orders, My Enquiry, Custom Coils) with their own internal navigation.

### Completed (current phase)

- **Responsive layout**
  - Implemented responsive grids for product, category, gallery, orders, enquiry, and profile sections using `useResponsiveGrid`.
  - Adjusted layouts for tablets and large screens (more columns, better spacing, no weird wrapping).

- **Tabs and navigation**
  - Updated main tab layout for better tablet support (larger logo, tab bar tweaks).
  - Refined profile tabs (Profile, My Orders, My Enquiry, Custom Coils) to look consistent and touch-friendly.

- **Cart experience**
  - Replaced quantity steppers with a text input field and kept debounce behavior.
  - Normalized cart item titles (removed trailing `00`, matches product cards).
  - Improved cart bottom actions layout and responsiveness.

- **Search & header**
  - Updated `SearchBar` and `AppHeader` with a right-side logout action only when a user is logged in.

- **Auth screens**
  - Centered Sign In, Sign Up, Forgot Password with a shared `maxWidth` for nicer desktop and tablet layouts.
  - Updated OTP verification screen to match other auth forms (centered card with same max width).

- **Profile area**
  - Settings screen uses a responsive grid for sections (Personal Information, Account Settings) with inline layout on large screens and stacked layout on small screens.
  - Personal info update and change password are fully wired to backend APIs with consistent `AnimatedButton` loading/success/error states and inline error messaging.
  - Profile stats row uses a max-width cap so cards don’t stretch too wide on large screens.
  - Orders and Enquiry lists show one card per row on small screens and switch to a responsive grid on larger screens.

- **Content pages**
  - About, Gallery, Contact, and More pages made responsive while still using full-width layouts where appropriate.
  - Contact form centered with max-width on the form card only; submit/success buttons now full-width across all screen sizes.

### Pending / next phases

- **Real API data for profile lists**
  - Replace `mockOrders` and `mockEnquiries` with live API integrations.
  - Wire up “Re-order” and “Place Order” actions to actual cart/order flows.

- **End-to-end auth flow polish**
  - Confirm all auth endpoints (sign up, sign in, OTP verify, resend OTP, forgot password, reset) are wired to the production backend and handle all error states gracefully.
  - Add better UX feedback for common auth errors (invalid code, expired link, network errors).

- **Observability & quality**
  - Add basic analytics / event tracking for key flows (auth, cart, checkout, enquiries).
  - Do a pass for edge cases on tablet / desktop sizes and very small phone widths.
  - Prepare a manual QA checklist for critical journeys (browse → cart → order, enquiry submission, contact form, auth).

- **Store readiness**
  - Finalize app metadata and assets for Play Store and App Store.
  - Stabilize a production EAS pipeline (Android + iOS production profiles) and document the release steps.

