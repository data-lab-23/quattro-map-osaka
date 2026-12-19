import { shops } from "@/data/shops";
export const getPublishedShops = () => shops.filter((shop) => shop.published)
  .sort((a, b) => Number(b.verificationStatus.startsWith("verified")) - Number(a.verificationStatus.startsWith("verified")));
export const getShopBySlug = (slug: string) => getPublishedShops().find((shop) => shop.slug === slug);
export const getShopsByWard = (wardSlug: string) => getPublishedShops().filter((shop) => shop.wardSlug === wardSlug);
