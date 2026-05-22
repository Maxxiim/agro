const PAGE_BG_GRADIENT =
  "linear-gradient(180deg, rgba(248, 250, 252, 0.82) 0%, rgba(248, 250, 252, 0.9) 40%, rgba(248, 250, 252, 0.95) 100%)";

export function pageBackgroundImage(imageUrl: string): string {
  return `${PAGE_BG_GRADIENT}, url(${imageUrl})`;
}
