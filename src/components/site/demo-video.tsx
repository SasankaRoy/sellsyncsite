import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { DEMO_VIDEO } from "@/components/site/demo-video-data"

export function DemoVideoPlayer({ autoPlay = false, className }: { autoPlay?: boolean; className?: string }) {
  return (
    <video
      className={cn("aspect-video w-full rounded-2xl bg-black", className)}
      src={DEMO_VIDEO.src}
      poster={DEMO_VIDEO.poster}
      controls
      autoPlay={autoPlay}
      playsInline
      preload="metadata"
      aria-label={`${DEMO_VIDEO.title} video, ${DEMO_VIDEO.duration}`}
    >
      {DEMO_VIDEO.captions && (
        <track kind="captions" src={DEMO_VIDEO.captions} srcLang="en" label="English" default />
      )}
      Your browser can't play this video. <a href={DEMO_VIDEO.src}>Download the SellSync tour</a>.
    </video>
  )
}

/** Opens the tour in a popup and starts playing it (the click counts as the user's go-ahead for sound). */
export function DemoVideoDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-1.5rem)] max-w-5xl gap-0 border-0 bg-brand-navy p-3 sm:p-4 [&>button]:right-2 [&>button]:top-2 [&>button]:z-10 [&>button]:rounded-full [&>button]:bg-white [&>button]:p-1.5 [&>button]:opacity-100">
        <DialogTitle className="px-1 pb-3 pr-10 text-base font-bold text-white sm:text-lg">
          {DEMO_VIDEO.title} <span className="font-normal text-white/70">({DEMO_VIDEO.duration})</span>
        </DialogTitle>
        <DialogDescription className="sr-only">
          A walk-through of the SellSync dashboard. Use the video controls to pause, change volume or go full screen.
        </DialogDescription>
        {open && <DemoVideoPlayer autoPlay className="rounded-xl" />}
      </DialogContent>
    </Dialog>
  )
}
