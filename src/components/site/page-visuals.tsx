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
        src="/sellsync3pr.png"
        alt=""
        className="absolute left-1/2 top-[2%] w-[58%] -translate-x-1/2 drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
      />
      <img
        src="/product5.png"
        alt=""
        className="absolute bottom-[4%] left-[0%] w-[34%] drop-shadow-[0_20px_28px_rgba(0,0,0,0.5)]"
      />
      <img
        src="/barcode.png"
        alt=""
        className="absolute bottom-[2%] left-[24%] w-[30%] drop-shadow-[0_20px_28px_rgba(0,0,0,0.5)]"
      />
      <img
        src="/product3.png"
        alt=""
        className="absolute bottom-[2%] right-[0%] w-[40%] drop-shadow-[0_20px_28px_rgba(0,0,0,0.5)]"
      />
    </div>
  )
}
