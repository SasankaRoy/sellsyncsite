/**
 * Real SellSync hardware photos (transparent PNGs from /public) arranged
 * on a soft lit stage, used as the hero visual on Products and Hardware.
 */
export function HardwareStage() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[4/3] w-full max-w-[640px] lg:mr-0">
      {/* Stage glow + floor */}
      <div className="absolute inset-x-[6%] bottom-[8%] top-[18%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(21,159,210,0.35),transparent)]" />
      <div className="absolute inset-x-[4%] bottom-[6%] h-[18%] rounded-[50%] bg-white/10 blur-md" />

      <img
        src="/hardware/sellsync-pos-terminal-dashboard.webp"
        alt=""
        className="absolute left-1/2 top-[2%] w-[58%] -translate-x-1/2 drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
      />
      <img
        src="/hardware/thermal-receipt-printer-cutout.webp"
        alt=""
        className="absolute bottom-[-1%] left-[-15%] w-[53%] drop-shadow-[0_20px_28px_rgba(0,0,0,0.5)]"
      />
      <img
        src="/hardware/wireless-barcode-scanner-cutout.webp"
        alt=""
        className="absolute bottom-[0%] left-[15%] w-[44%] drop-shadow-[0_20px_28px_rgba(0,0,0,0.5)]"
      />
      <img
        src="/product3.webp"
        alt=""
        className="absolute bottom-[2%] right-[0%] w-[40%] drop-shadow-[0_20px_28px_rgba(0,0,0,0.5)]"
      />
    </div>
  )
}
