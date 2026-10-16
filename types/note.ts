import type { ArticleBase } from "./article";

export interface Note extends ArticleBase {
  /** Short label used in the editorial list. */
  topic: string;
}
