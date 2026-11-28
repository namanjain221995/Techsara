import Image from "next/image";
import type { SitePhoto } from "@/lib/content/photos";
import styles from "./Photo.module.css";

type Props = {
  photo: SitePhoto;
  /** Width over height of the frame the picture is cropped to. */
  ratio?: "4 / 3" | "3 / 2" | "16 / 10" | "4 / 5";
  /** The `sizes` hint: how wide the picture is shown at each breakpoint. */
  sizes: string;
  /**
   * "scroll" (default): the picture is uncovered when it is scrolled to.
   * "load": for a picture at the top of a page, which settles into place on arrival and
   * is never hidden, so it can be the first thing painted.
   */
  entrance?: "scroll" | "load";
  className?: string;
};

/**
 * A framed photograph. Served through the image optimizer at the size the layout needs,
 * with a blurred preview while it loads and its dimensions reserved so nothing shifts.
 * Sources and credits are recorded in docs/external-media-sources.md, not on the page.
 */
export default function Photo({ photo, ratio = "3 / 2", sizes, entrance = "scroll", className }: Props) {
  const classes = [styles.photo, entrance === "scroll" ? "reveal" : "", className].filter(Boolean).join(" ");
  return (
    <figure
      className={classes}
      data-reveal={entrance === "scroll" ? "photo" : undefined}
      data-enter={entrance === "load" || undefined}
    >
      <div className={styles.frame} style={{ aspectRatio: ratio }}>
        {/* Width and height come from the imported file, so the browser knows the shape
            before the picture arrives; CSS then crops it to the frame. */}
        <Image
          src={photo.src}
          alt={photo.alt}
          sizes={sizes}
          // A picture at the top of a page is fetched with the page, not after it.
          priority={entrance === "load"}
          placeholder="blur"
          style={{ objectPosition: photo.position ?? "50% 50%" }}
        />
      </div>
    </figure>
  );
}
