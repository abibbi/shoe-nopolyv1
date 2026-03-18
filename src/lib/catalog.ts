export type Gender = "MEN" | "WOMEN" | "YOUTH";

export type Sneaker = {
  id: string;
  slug: string;
  brand:
    | "NIKE"
    | "AIR JORDAN"
    | "ADIDAS"
    | "NEW BALANCE"
    | "ASICS"
    | "PUMA"
    | "REEBOK"
    | "VANS"
    | "CONVERSE";
  name: string;
  colorway: string;
  gender: Gender;
  sizes: number[];
  priceUsd: number;
  condition: "NEW" | "USED";
  year: number;
  isUpcoming?: boolean;
  isOnSale?: boolean;
  salePercent?: number;
};

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function mk(
  brand: Sneaker["brand"],
  name: string,
  colorway: string,
  priceUsd: number,
  gender: Gender,
  sizes: number[],
  year: number,
  extra?: Partial<Sneaker>,
): Sneaker {
  const id = `${brand}-${name}-${colorway}-${year}`.replace(/\s+/g, " ");
  const slug = slugify(`${brand} ${name} ${colorway} ${year}`);
  return {
    id,
    slug,
    brand,
    name,
    colorway,
    gender,
    sizes,
    priceUsd,
    condition: "NEW",
    year,
    ...extra,
  };
}

export const BRANDS: Sneaker["brand"][] = [
  "ADIDAS",
  "AIR JORDAN",
  "ASICS",
  "CONVERSE",
  "NEW BALANCE",
  "NIKE",
  "PUMA",
  "REEBOK",
  "VANS",
];

export const SIZES: number[] = [
  1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5,
  10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 15, 16, 17, 18,
];

export const CATALOG: Sneaker[] = [
  mk(
    "AIR JORDAN",
    "Air Jordan 11 Gamma",
    "Black / Maize",
    324,
    "MEN",
    [8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    2026,
  ),
  mk(
    "AIR JORDAN",
    "Air Jordan 4 Black Cat",
    "2025",
    270,
    "MEN",
    [7, 7.5, 8, 8.5, 9, 9.5, 10, 11, 12],
    2025,
  ),
  mk(
    "AIR JORDAN",
    "Air Jordan 12 Taxi",
    "2025",
    178,
    "MEN",
    [8, 9, 9.5, 10, 10.5, 11, 12],
    2025,
    { isOnSale: true, salePercent: 15 },
  ),
  mk(
    "NIKE",
    "Nike P-6000 Premium",
    "Cordura Olive Flak / Black",
    138,
    "MEN",
    [7, 8, 8.5, 9, 9.5, 10, 11, 12, 13],
    2026,
  ),
  mk(
    "ADIDAS",
    "Adidas Samba",
    "White / Burnt Orange",
    160,
    "MEN",
    [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
    2026,
  ),
  mk(
    "ASICS",
    "ASICS GEL-1130",
    "Blue / White",
    194,
    "WOMEN",
    [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10],
    2026,
  ),
  mk(
    "NEW BALANCE",
    "New Balance 2002R",
    "Rain Cloud",
    210,
    "MEN",
    [8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    2026,
  ),
  mk(
    "NIKE",
    "Nike Air Max Muse",
    "Black / Metallic Silver",
    209,
    "WOMEN",
    [5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10],
    2026,
    { isUpcoming: true },
  ),
  mk(
    "VANS",
    "Vans Old Skool",
    "Black / White",
    75,
    "MEN",
    [6, 7, 8, 9, 10, 11, 12, 13],
    2026,
    { condition: "NEW" },
  ),
  mk(
    "CONVERSE",
    "Converse Chuck 70",
    "Parchment",
    95,
    "MEN",
    [6, 7, 8, 9, 10, 11, 12],
    2026,
  ),
];

export type SortKey =
  | "TOP_SELLERS"
  | "UPCOMING"
  | "PAST"
  | "PRICE_LOW"
  | "PRICE_HIGH";

export type CatalogFilters = {
  q?: string;
  brands?: Sneaker["brand"][];
  sizes?: number[];
  genders?: Gender[];
  sort?: SortKey;
};

export function filterCatalog(items: Sneaker[], filters: CatalogFilters) {
  const q = (filters.q ?? "").trim().toLowerCase();
  const brandSet = new Set(filters.brands ?? []);
  const sizeSet = new Set(filters.sizes ?? []);
  const genderSet = new Set(filters.genders ?? []);

  let out = items.filter((s) => {
    if (q) {
      const haystack = `${s.brand} ${s.name} ${s.colorway}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (brandSet.size && !brandSet.has(s.brand)) return false;
    if (genderSet.size && !genderSet.has(s.gender)) return false;
    if (sizeSet.size) {
      const hasAny = s.sizes.some((sz) => sizeSet.has(sz));
      if (!hasAny) return false;
    }
    return true;
  });

  switch (filters.sort) {
    case "PRICE_LOW":
      out = out.sort((a, b) => a.priceUsd - b.priceUsd);
      break;
    case "PRICE_HIGH":
      out = out.sort((a, b) => b.priceUsd - a.priceUsd);
      break;
    case "UPCOMING":
      out = out
        .sort((a, b) => Number(Boolean(b.isUpcoming)) - Number(Boolean(a.isUpcoming)))
        .sort((a, b) => b.year - a.year);
      break;
    case "PAST":
      out = out.sort((a, b) => a.year - b.year);
      break;
    case "TOP_SELLERS":
    default:
      // Mock “top sellers” by higher price + on-sale boost.
      out = out.sort((a, b) => {
        const score = (s: Sneaker) =>
          s.priceUsd + (s.isOnSale ? 50 : 0) + (s.brand === "AIR JORDAN" ? 25 : 0);
        return score(b) - score(a);
      });
      break;
  }

  return out;
}

export function parseSearchParams(searchParams: Record<string, string | string[] | undefined>): CatalogFilters {
  const getOne = (k: string) => {
    const v = searchParams[k];
    if (!v) return undefined;
    return Array.isArray(v) ? v[0] : v;
  };

  const getMany = (k: string) => {
    const v = searchParams[k];
    if (!v) return [];
    return Array.isArray(v) ? v : [v];
  };

  const q = getOne("q");
  const sort = (getOne("sort") as SortKey | undefined) ?? "TOP_SELLERS";

  const brands = getMany("brand").filter((b): b is Sneaker["brand"] =>
    (BRANDS as string[]).includes(b),
  ) as Sneaker["brand"][];

  const genders = getMany("gender").filter(
    (g): g is Gender => g === "MEN" || g === "WOMEN" || g === "YOUTH",
  );

  const sizes = getMany("size")
    .map((s) => Number(s))
    .filter((n) => Number.isFinite(n));

  return { q, sort, brands, genders, sizes };
}
