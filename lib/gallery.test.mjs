import assert from "node:assert/strict";
import { test } from "node:test";
import { albumOf, cardImage, thumbSrc, wrapIndex } from "./gallery.ts";

const img = (src, extra = {}) => ({ src, alt: "a", ...extra });

test("albumOf puts the cover first and drops images with no file", () => {
  const album = albumOf(img("/c.webp"), [img("/1.webp"), img(null), img("/2.webp")]);
  assert.deepEqual(album.map((i) => i.src), ["/c.webp", "/1.webp", "/2.webp"]);
  assert.deepEqual(albumOf(img(null), undefined), []);
  assert.deepEqual(albumOf(img("/c.webp"), null).map((i) => i.src), ["/c.webp"]);
});

test("cardImage prefers the medium size", () => {
  assert.equal(cardImage(img("/lg.webp", { medium: "/md.webp" })).src, "/md.webp");
  assert.equal(cardImage(img("/lg.webp")).src, "/lg.webp");
});

test("thumbSrc falls back from thumb to medium to src", () => {
  assert.equal(thumbSrc(img("/lg", { thumb: "/t", medium: "/m" })), "/t");
  assert.equal(thumbSrc(img("/lg", { medium: "/m" })), "/m");
  assert.equal(thumbSrc(img("/lg")), "/lg");
});

test("wrapIndex wraps both ways and survives empty lists", () => {
  assert.equal(wrapIndex(3, 3), 0);
  assert.equal(wrapIndex(-1, 3), 2);
  assert.equal(wrapIndex(1, 3), 1);
  assert.equal(wrapIndex(5, 0), 0);
});
