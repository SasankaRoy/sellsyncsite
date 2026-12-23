/**
 * Hardware hidden from the site until the owner approves it.
 *
 * The approved line-up is the SellSync Dual-Screen POS Terminal plus five accessories: the Epson TM-m50II
 * receipt printer, Zebra DS8178 scanner, Volcora cash drawer, Zebra ZD411 barcode printer and Epson ES-580W
 * document scanner. Anything else (e.g. the TC78 mobile computer, payment terminals, fingerprint readers)
 * stays hidden until there is owner approval, a confirmed compatible configuration and real stock and support.
 * To show an approved product again, remove its id from this list.
 */
export const PENDING_APPROVAL_PRODUCT_IDS: number[] = [
  7, // Zebra TC78 mobile computer
]

export const isPendingApproval = (id: number | undefined) => id !== undefined && PENDING_APPROVAL_PRODUCT_IDS.includes(id)
