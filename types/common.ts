export interface ImageRef {
  /** Path under /public, e.g. "/images/travel/langtang-cover.jpg" */
  src: string;
  alt: string;
  /** Shown on the placeholder when the file does not exist yet. */
  label?: string;
}
