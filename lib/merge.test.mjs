import assert from "node:assert/strict";
import { test } from "node:test";
import { mergeCopy, mergeSite, splitName } from "./merge.ts";

const defaults = { hero: { eyebrow: "Default eyebrow", intro: "" }, about: { paragraphs: ["a", "b"] } };

test("mergeCopy uses API text, falls back for missing, blank and wrong-typed values", () => {
  const merged = mergeCopy(defaults, {
    hero: { eyebrow: "From API", intro: "   " },
    about: { paragraphs: "not a list" },
  });
  assert.equal(merged.hero.eyebrow, "From API");
  assert.equal(merged.hero.intro, "");
  assert.deepEqual(merged.about.paragraphs, ["a", "b"]);
});

test("mergeCopy accepts a paragraph list and ignores a non-object payload", () => {
  assert.deepEqual(mergeCopy(defaults, { about: { paragraphs: ["x", "y"] } }).about.paragraphs, ["x", "y"]);
  assert.deepEqual(mergeCopy(defaults, null), defaults);
  assert.deepEqual(mergeCopy(defaults, []), defaults);
});

const fallback = {
  site: {
    name: "Fallback Name",
    shortName: "FN.",
    title: "t",
    description: "d",
    url: "https://fallback.example",
    email: "fallback@example.com",
    location: "L",
    cvPath: "/cv/fallback.pdf",
    portrait: { src: "/images/portrait.png", alt: "p" },
    homeImages: [
      { src: "/images/portrait2.jpg", alt: "p2" },
      { src: "/images/portrait.png", alt: "p" },
      { src: "/images/portrait3.jpg", alt: "p3" },
    ],
    aboutImage: { src: "/images/portrait.png", alt: "p" },
    socials: [{ label: "GitHub", url: null }],
  },
  navLinks: [{ label: "Home", href: "/" }],
  marqueeItems: ["A"],
  collabAreas: ["B"],
  education: "EDU",
  timeline: [],
  skillGroups: [],
  services: [],
  creativeItems: [],
  travelFilters: ["All Stories"],
  travelPhotos: [],
  copy: defaults,
};

test("mergeSite returns the fallback for a non-object payload", () => {
  assert.equal(mergeSite(fallback, undefined), fallback);
  assert.equal(mergeSite(fallback, "oops"), fallback);
});

test("mergeSite prefers API scalars and lists, keeps the fallback for blanks", () => {
  const merged = mergeSite(fallback, {
    site: {
      name: "API Name",
      shortName: "",
      cvPath: null,
      portrait: { src: null, alt: "Portrait", label: "Upload an image in the admin" },
      homeImages: [
        { src: "http://api.test/storage/media/p2.webp", alt: "Portrait 2" },
        { src: null, alt: "Portrait", label: "Upload an image in the admin" },
      ],
      socials: [{ label: "GitHub", url: "https://github.com/x" }],
    },
    navLinks: [],
    marqueeItems: ["X", "Y"],
    education: "API EDU",
    copy: { hero: { eyebrow: "From API" } },
  });

  assert.equal(merged.site.name, "API Name");
  assert.equal(merged.site.shortName, "FN.");
  assert.equal(merged.site.cvPath, "/cv/fallback.pdf");
  assert.equal(merged.site.portrait.src, "/images/portrait.png");
  assert.equal(merged.site.homeImages[0].src, "http://api.test/storage/media/p2.webp");
  assert.equal(merged.site.homeImages[1].src, "/images/portrait.png");
  assert.equal(merged.site.homeImages[2].src, "/images/portrait3.jpg");
  assert.equal(merged.site.aboutImage.src, "/images/portrait.png");
  assert.deepEqual(merged.site.socials, [{ label: "GitHub", url: "https://github.com/x" }]);
  assert.deepEqual(merged.navLinks, []);
  assert.deepEqual(merged.marqueeItems, ["X", "Y"]);
  assert.deepEqual(merged.collabAreas, ["B"]);
  assert.equal(merged.education, "API EDU");
  assert.equal(merged.copy.hero.eyebrow, "From API");
  assert.deepEqual(merged.copy.about.paragraphs, ["a", "b"]);
});

test("splitName splits the first word from the rest", () => {
  assert.deepEqual(splitName("Sarthak Neupane"), ["Sarthak", "Neupane"]);
  assert.deepEqual(splitName("  Madonna "), ["Madonna", ""]);
  assert.deepEqual(splitName("Mary Jane Watson"), ["Mary", "Jane Watson"]);
});
