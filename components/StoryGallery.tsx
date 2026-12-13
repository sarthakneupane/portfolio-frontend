import { cardImage } from "@/lib/gallery";
import type { ImageRef } from "@/types/common";
import { GalleryTrigger } from "./GalleryTrigger";
import { ImageSlot } from "./ImageSlot";
import { Reveal, ZoomFrame } from "./Motion";
import { Container } from "./ui";

interface Props {
  images: ImageRef[];
  heading: string;
  /** The story title, used in accessible names. */
  title: string;
}

export function StoryGallery({ images, heading, title }: Props) {
  const album = images.filter((image) => !!image.src);
  if (album.length === 0) return null;

  return (
    <section aria-labelledby="story-gallery-title" className="border-t border-border py-16 md:py-24">
      <Container>
        <Reveal className="mb-10">
          <h2 id="story-gallery-title" className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">
            {heading}
          </h2>
          <p className="label mt-3">{album.length} PHOTOS</p>
        </Reveal>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {album.map((image, i) => (
            <li key={`${image.src}-${i}`}>
              <GalleryTrigger images={album} startIndex={i} label={`Open photo ${i + 1} of ${album.length} from ${title}`}>
                <ZoomFrame cursor className="aspect-[4/3]">
                  <ImageSlot image={cardImage(image)} sizes="(min-width: 768px) 33vw, 50vw" />
                </ZoomFrame>
              </GalleryTrigger>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
