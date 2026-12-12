export interface ImageRef {
  /** Path under /public ("/images/..."), an absolute http(s) URL from the API, or null when nothing is uploaded yet. */
  src: string | null;
  alt: string;
  /** Shown on the placeholder when the file does not exist yet. */
  label?: string;
}
