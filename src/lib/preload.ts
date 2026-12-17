import { BACKDROP_IMAGE, BAKES, GALLERY, MENU_PHOTOS } from "@/lib/data";

/**
 * Load order while the intro plays: the backdrop photo first, then everything the first screens use,
 * then the full-size gallery and menu photos in the background. Image objects are kept so they are
 * not collected before they finish.
 */
const keep: HTMLImageElement[] = [];
const load = (src: string) =>
  new Promise<void>((done) => {
    const img = new Image();
    keep.push(img);
    img.decoding = "async";
    img.src = src;
    const t = setTimeout(done, 15000);
    const fin = () => { clearTimeout(t); done(); };
    if (img.decode) img.decode().then(fin, fin); else { img.onload = fin; img.onerror = fin; }
  });

const first = [
  "assets/images/cakes/3d.webp", "assets/images/cakes/customized.webp",
  ...BAKES.map((b) => b.img),
  "assets/images/cakefairycake.webp", "assets/images/vintageheartcake.webp",
  "assets/images/logo/logo.webp", "assets/images/zela-badge.webp",
  ...GALLERY.map((g) => g.sm),
];
const later = [...GALLERY.map((g) => g.full), ...MENU_PHOTOS];

/** The backdrop, requested the moment this module loads. */
export const bgReady: Promise<void> = load(BACKDROP_IMAGE);
/** The backdrop, then the first-screen images. */
export const firstReady: Promise<void> = bgReady.then(() => Promise.all(first.map(load))).then(() => undefined);
/** Everything else, fetched after the first set. */
export const laterReady: Promise<void> = firstReady.then(() => Promise.all(later.map(load))).then(() => undefined);
