/**
 * Readable URLs for hardware product pages: /product/<slug>.
 * Old numeric links (/product/1) redirect to these.
 */
export const PRODUCT_SLUGS: Record<number, string> = {
  1: "sellsync-dual-screen-pos-terminal",
  3: "epson-omnilink-tm-m50ii-receipt-printer",
  4: "zebra-ds8178-cordless-barcode-scanner",
  5: "volcora-pos-cash-drawer",
  7: "zebra-tc78-mobile-computer",
  8: "zebra-zd411-barcode-printer",
  9: "epson-workforce-es-580w-document-scanner",
}

export const productPath = (id: number) => `/product/${PRODUCT_SLUGS[id] ?? id}`

/** Product id for a /product/:slug URL, or undefined if the slug is unknown. */
export const productIdFromSlug = (slug: string | undefined): number | undefined => {
  const match = Object.entries(PRODUCT_SLUGS).find(([, s]) => s === slug)
  return match ? Number(match[0]) : undefined
}
