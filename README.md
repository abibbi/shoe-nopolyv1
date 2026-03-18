# Shoe-nopoly (Next.js marketplace clone)

This is a local demo-friendly sneaker marketplace UI with a **seller signup/login flow**, a **seller dashboard**, and listings that show up on the **home page**.

## Start the dev server

The project is configured to run on port `3005`:

```powershell
npm run dev -- -p 3005
```

Open:

- `http://localhost:3005/` (marketplace)
- `http://localhost:3005/seller/signup` (seller sign up)
- `http://localhost:3005/seller/login` (seller log in)

## Useful commands

```powershell
npm run lint
npm run build
```

## How the code is organized

### Frontend routes (App Router: `src/app`)
Public marketplace:
- `src/app/page.tsx` — home grid + filters + sort; also merges **seller listings** into the feed
- `src/app/sneakers/[slug]/page.tsx` — base sneaker detail (mock catalog)
- `src/app/listings/[id]/page.tsx` — **seller listing** detail (uses only seller-selected sizes)
- `src/app/buy/[slug]/page.tsx` — checkout stub after clicking “Buy now”

Seller area:
- `src/app/seller/signup/page.tsx` — seller signup UI
- `src/app/seller/login/page.tsx` — seller login UI
- `src/app/seller/dashboard/page.tsx` — protected dashboard
- `src/app/seller/listings/page.tsx` — protected inventory (Edit + Delete)
- `src/app/seller/listings/new/page.tsx` — protected “create listing”
- `src/app/seller/listings/[id]/edit/page.tsx` — protected “edit listing” (prefilled)

### UI components (`src/components`)
- `src/components/SiteHeader.tsx` / `src/components/SiteFooter.tsx` — site chrome
- `src/components/FiltersPanel.tsx` — filters + sort UI
- `src/components/ProductCard.tsx` — shared card used for both catalog items and seller listings
- `src/components/seller/*` — seller forms + actions (login/signup/editor/delete/logout)

### Mock catalog & filtering (`src/lib/catalog.ts`)
The base sneaker catalog is hard-coded:
- `CATALOG` — list of sneakers
- `filterCatalog()` — applies search/brand/size/gender + sorting

### Seller “database” (demo persistence: `src/lib/sellerStorage.ts`)
Seller data is stored as JSON files under the project’s `data/` folder:
- `data/sellers.json`
- `data/sessions.json`
- `data/listings.json`

Stored types include:
- `Seller` (email, displayName, passwordHash)
- `SellerSession` (token + expiration)
- `SellerListing` (sellerId, sneakerSlug, price, condition, **sizes[], description**)

### Seller auth & listing creation (`src/lib/sellerAuth.ts`)
Auth is cookie-based:
- Cookie name: `seller_session`
- Password hashing: `bcryptjs`

Important helper functions:
- `createSeller()` — sign up
- `createSessionForSeller()` — create session token (cookie is set in the API route)
- `getSellerFromSessionCookie()` / `requireSeller()` — protected access
- `createListingForSeller()` / `ensureListingSellerOwns()` — ownership checks

### Seller API routes (`src/app/api/seller/*`)
Seller UI calls these endpoints:
- `POST /api/seller/signup`
- `POST /api/seller/login`
- `POST /api/seller/logout`
- `GET /api/seller/me`
- `GET /api/seller/listings`
- `POST /api/seller/listings`
- `GET /api/seller/listings/[id]`
- `PATCH /api/seller/listings/[id]`
- `DELETE /api/seller/listings/[id]`

## Seller-selected sizes behavior (your requirement)
When a seller selects sizes while creating/editing a listing:
- the backend normalizes and saves only those selected sizes (unique + sorted)
- the public listing page renders **only** `listing.sizes`

So seller listings won’t accidentally display extra sizes from the catalog.
