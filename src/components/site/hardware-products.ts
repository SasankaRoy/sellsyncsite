/**
 * The single source for hardware product details. The homepage "Hardware kit" cards,
 * the product cards (Products and Hardware pages) and each /product/<name> page all read
 * from here, so names, screen sizes and specs always match.
 *
 * - title:      full product name (product cards and detail page)
 * - shortTitle: shorter name for the homepage kit cards
 * - summary:    one or two sentences for cards
 * - description: the longer intro on the product page
 * - images:     product page gallery; cardImages / kitImage override the picture on cards
 */
export interface HardwareProduct {
  id: number
  title: string
  shortTitle: string
  summary: string
  description: string
  images: string[]
  cardImages?: string[]
  kitImage: string
  keyFeatures: string[]
  inTheBox: string[]
  specs: Record<string, string>
  price: string
}

export const POS_SCREEN_SIZE = "15.6-inch"

export const HARDWARE_PRODUCTS: HardwareProduct[] = [
  {
    id: 1,
    title: "SellSync Dual-Screen POS Terminal",
    shortTitle: "SellSync Dual-Screen POS Terminal",
    summary: `${POS_SCREEN_SIZE} touchscreen for your staff, with a customer-facing display on the back for a fast, clear checkout.`,
    description: `A dual-screen POS terminal with a ${POS_SCREEN_SIZE} Full HD touchscreen for your staff and a customer-facing display on the back, so customers can follow every item and total at checkout.`,
    images: [
      "/hardware/sellsync-pos-terminal-dashboard-front.webp",
      "/hardware/sellsync-pos-terminal-dashboard-left.webp",
      "/hardware/sellsync-pos-terminal-dashboard.webp",
      "/hardware/sellsync-pos-terminal-dashboard-right.webp",
      "/hardware/sellsync-pos-terminal-dashboard-dual-front.webp",
    ],
    cardImages: ["/hardware/sellsync-pos-terminal-dashboard.webp", "/hardware/sellsync-pos-terminal-dashboard-right.webp"],
    kitImage: "/hardware/sellsync-pos-terminal-dashboard.webp",
    keyFeatures: [
      `${POS_SCREEN_SIZE} Full HD (1920 × 1080) touchscreen`,
      "Customer-facing display on the back",
      "10-point multi-touch",
      "Anti-glare, edge-to-edge glass",
      "VESA mount compatible",
      "Spill-resistant housing",
    ],
    inTheBox: ["SellSync Dual-Screen POS Terminal", "I/O connectivity hub", "Power adapter", "Cleaning cloth"],
    specs: {
      "Main display": `${POS_SCREEN_SIZE} touchscreen`,
      Resolution: "1920 × 1080 (Full HD)",
      Brightness: "400 nits",
      "Customer display": "Rear-facing, built in",
      Interface: "USB-C / HDMI",
    },
    price: "Contact for Quote",
  },
  {
    id: 3,
    title: "Epson OmniLink TM-m50II POS Thermal Receipt Printer",
    shortTitle: "Epson OmniLink TM-m50II Receipt Printer",
    summary: "Fast thermal receipt printer with print speeds up to 500 mm/sec and built-in USB, Ethernet and serial interfaces.",
    description: "Compact, fast Epson thermal receipt printer with print speeds up to 500 mm/sec and built-in USB, Ethernet and serial interfaces.",
    images: ["/hardware/thermal-receipt-printer.jpg", "/product5.webp"],
    cardImages: ["/hardware/thermal-receipt-printer-cutout.webp"],
    kitImage: "/hardware/thermal-receipt-printer.jpg",
    keyFeatures: [
      "Print speed up to 500 mm/sec",
      "Built-in USB, Ethernet and serial interfaces",
      "Optional Wi-Fi interface",
      "80 mm or 58 mm receipt paper",
      "Drivers for Windows (Epson APD), Mac and Linux (CUPS)",
      "Compatible with SellSync POS",
    ],
    inTheBox: ["Epson TM-m50II printer", "Power supply", "Starter paper roll", "Quick setup guide"],
    specs: {
      "Print speed": "Up to 500 mm/sec",
      "Paper width": "80 mm or 58 mm",
      Interfaces: "USB, Ethernet, serial (Wi-Fi optional)",
      Drivers: "Epson APD (Windows), Mac, CUPS (Linux)",
      "Epson model": "C31CK52002",
    },
    price: "Contact for Quote",
  },
  {
    id: 4,
    title: "Zebra DS8178 2D Cordless Barcode Scanner",
    shortTitle: "Zebra DS8178 Cordless Barcode Scanner",
    summary:
      "Cordless 2D scanner with charging cradle. Reads UPC/EAN and QR codes, plus the barcode on US driver's licenses to help staff check ID.",
    description:
      "Cordless 2D imager that reads 1D and 2D barcodes, including UPC/EAN, QR codes and the PDF417 barcode on US driver's licenses. ID scanning helps staff check age; it does not replace your store's ID-checking policy or legal requirements.",
    images: ["/hardware/wireless-barcode-scanner.webp", "/barcode.webp"],
    cardImages: ["/hardware/wireless-barcode-scanner-cutout.webp"],
    kitImage: "/hardware/wireless-barcode-scanner.webp",
    keyFeatures: [
      "Reads 1D and 2D barcodes: UPC/EAN, Code 128, QR, PDF417, Data Matrix",
      "Bluetooth, up to 330 ft (100 m) from the cradle",
      "Standard or presentation charging cradle",
      "Reads US driver's license barcodes to help staff check age",
      "Compatible with SellSync POS",
    ],
    inTheBox: ["Zebra DS8178 scanner", "Charging cradle", "USB cable", "Quick reference guide"],
    specs: {
      Connectivity: "Bluetooth, Class 1 (up to 100 m / 330 ft)",
      Cradles: "Standard (DS8178-SC) or presentation (DS8178-PC)",
      "ID reading": "Driver's license parsing on DL models",
    },
    price: "Contact for Quote",
  },
  {
    id: 5,
    title: "Volcora Black POS Cash Register Drawer",
    shortTitle: "Volcora POS Cash Drawer",
    summary:
      "Black cash drawer with 5 bill and 6 coin compartments, removable coin tray, media slot and key lock. Opens automatically from the printer (RJ11/RJ12, 12–24V).",
    description:
      "Black POS cash register drawer with 5 bill and 6 coin compartments, a removable coin tray, media slot and key lock. Opens automatically from the receipt printer.",
    images: ["/hardware/cash-drawer.webp", "/product3.webp"],
    kitImage: "/hardware/cash-drawer.webp",
    keyFeatures: [
      "5 bill / 6 coin compartments",
      "Removable coin tray",
      "Media slot for checks and slips",
      "Key lock",
      "RJ11/RJ12 printer-driven, 12–24V",
      "Stainless steel bill clips",
    ],
    inTheBox: ["Cash drawer unit", "Removable coin tray", "One RJ-12 cable", "6 keys", "Quick setup guide"],
    specs: {
      Compartments: "5 bill / 6 coin",
      Connection: "RJ11/RJ12, printer-driven",
      Voltage: "12–24V",
      Lock: "Key lock",
      Color: "Black",
    },
    price: "Contact for Quote",
  },
  {
    id: 9,
    title: "Epson WorkForce ES-580W Wireless Color Duplex Desktop Document Scanner",
    shortTitle: "Epson WorkForce ES-580W Document Scanner",
    summary:
      "Duplex desktop scanner with a 100-sheet feeder. SellSync AI Invoice Scanning reads each vendor invoice for you to review and approve.",
    description:
      "Desktop document scanner for vendor invoices. Scan an invoice and SellSync AI Invoice Scanning reads the items and costs, then waits for you to review and approve them before your stock is updated.",
    images: ["/hardware/document-invoice-scanner.webp"],
    cardImages: ["/hardware/document-invoice-scanner-cutout.webp"],
    kitImage: "/hardware/document-invoice-scanner.webp",
    keyFeatures: [
      "100-sheet automatic document feeder",
      "Duplex scanning up to 35 ppm / 70 ipm",
      "4.3-inch touchscreen",
      "Wi-Fi and USB 3.0 connectivity",
      "Works with SellSync AI Invoice Scanning: you review and approve every invoice",
    ],
    inTheBox: ["Epson ES-580W scanner", "Power adapter", "USB cable", "Quick setup guide"],
    specs: {
      Feeder: "100-sheet automatic document feeder",
      Speed: "Up to 35 ppm / 70 ipm (letter, 300 dpi)",
      "Optical resolution": "600 dpi",
      Connectivity: "Wi-Fi (802.11a/b/g/n/ac), SuperSpeed USB 3.0",
      Display: "4.3-inch touchscreen",
      "Epson model": "B11B258201",
    },
    price: "Contact for Quote",
  },
  {
    id: 8,
    title: "Zebra ZD411 Barcode Printer",
    shortTitle: "Zebra ZD411 Barcode Printer",
    summary: "Compact 2-inch desktop printer for barcode, price and shelf labels, in direct thermal or thermal transfer models.",
    description:
      "Compact 2-inch desktop printer for barcode, price and shelf labels. Available in direct thermal or thermal transfer models.",
    images: ["/hardware/zebra-zd411-label-printer.webp"],
    kitImage: "/hardware/zebra-zd411-label-printer.webp",
    keyFeatures: [
      "2-inch desktop barcode label printer",
      "Direct thermal or thermal transfer models",
      "Print width up to 2.2 in (56 mm) at 203 dpi",
      "Up to 6 in (152 mm) per second at 203 dpi",
      "203 or 300 dpi resolution",
      "USB and USB Host standard; Ethernet, Wi-Fi and Bluetooth optional",
    ],
    inTheBox: ["Zebra ZD411 printer", "Power supply", "USB cable", "Quick start guide"],
    specs: {
      "Print method": "Direct thermal or thermal transfer (by model)",
      "Max print width": "2.2 in / 56 mm (203 dpi); 2.13 in / 54 mm (300 dpi)",
      "Max print speed": "6 in / 152 mm per sec (203 dpi); 4 in / 102 mm per sec (300 dpi)",
      Resolution: "203 or 300 dpi",
      Connections: "USB, USB Host; optional Ethernet, serial, Wi-Fi and Bluetooth",
      "Printer languages": "ZPL and EPL",
    },
    price: "Contact for Quote",
  },
  // Hidden until approved (see hardware-approval.ts).
  {
    id: 7,
    title: "SellSync TC78 Mobile Computer",
    shortTitle: "SellSync TC78 Mobile Computer",
    summary: "Rugged handheld mobile computer with 2D scanning for inventory counts and on-the-go operations.",
    description:
      "Rugged handheld for frontline retail teams who need reliable scanning and communication on the shop floor and in the stockroom.",
    images: ["/hardware/sellsync-tc78-mobile-computer-front.webp", "/hardware/sellsync-tc78-mobile-computer-angle.webp"],
    kitImage: "/hardware/sellsync-tc78-mobile-computer-front.webp",
    keyFeatures: ["Rugged Android platform", "SE4770 2D scan engine", "Wi-Fi 6E and 5G", "IP65/IP68 sealing", "Hot-swappable battery"],
    inTheBox: ["TC78 terminal", "Battery", "Hand strap", "Regulatory guide"],
    specs: { Display: "6-inch Full HD", Durability: "10 ft (3 m) drop to concrete" },
    price: "Contact for Quote",
  },
]

export const getHardwareProduct = (id: number) => HARDWARE_PRODUCTS.find((p) => p.id === id)
