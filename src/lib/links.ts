import { AFFILIATES } from '../config/site';
import type { Product } from '../data/products';

export interface BuyLink {
  label: string;
  href: string;
  affiliate: boolean;
  primary?: boolean;
}

/** Returns the buying links for a product: only programs that are enabled and filled in. */
export function buyLinks(p: Product): BuyLink[] {
  const links: BuyLink[] = [];
  for (const [key, href] of Object.entries(p.retailerLinks ?? {})) {
    const r = AFFILIATES.retailers[key];
    if (r?.enabled && href) links.push({ label: `See it at ${r.name}`, href, affiliate: true });
  }
  if (AFFILIATES.amazon.enabled && AFFILIATES.amazon.tag && p.amazonAsin) {
    links.push({
      label: AFFILIATES.amazon.label,
      href: `${AFFILIATES.amazon.store}/dp/${p.amazonAsin}?tag=${encodeURIComponent(AFFILIATES.amazon.tag)}`,
      affiliate: true,
    });
  }
  if (links.length) links[0].primary = true;
  if (p.officialUrl) links.push({ label: 'Visit the official site', href: p.officialUrl, affiliate: false, primary: links.length === 0 });
  return links;
}

export const hasAffiliateLinks = (p: Product) => buyLinks(p).some((l) => l.affiliate);
