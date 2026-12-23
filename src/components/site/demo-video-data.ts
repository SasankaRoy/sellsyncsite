/**
 * The SellSync product tour. Used by the homepage "Watch 2-Min Demo" button,
 * the Demo page and the Video Tutorials page, so it only needs changing here.
 *
 * captions: path to a WebVTT file, e.g. "/videos/sellsync-tour.en.vtt"
 * (put it in public/videos). Leave undefined until a real transcript exists.
 */
export const DEMO_VIDEO: {
  title: string
  src: string
  poster: string
  duration: string
  captions?: string
} = {
  title: "SellSync Product Tour",
  src: "https://res.cloudinary.com/dexygurrn/video/upload/v1796913579/site-videos/sellsync-dashboard.mp4",
  poster: "/dashboard/sellsync-admin-sales-dashboard.webp",
  duration: "2:35",
  captions: undefined,
}
