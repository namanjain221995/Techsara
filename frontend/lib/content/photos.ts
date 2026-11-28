import type { StaticImageData } from "next/image";
import colleaguesStanding from "@/assets/photos/colleagues-standing.jpg";
import colleaguesTalking from "@/assets/photos/colleagues-talking.jpg";
import conversationByWindow from "@/assets/photos/conversation-by-window.jpg";
import smilingAtTable from "@/assets/photos/smiling-at-table.jpg";
import teamMeeting from "@/assets/photos/team-meeting.jpg";
import workingAtLaptop from "@/assets/photos/working-at-laptop.jpg";

/**
 * Photographs used on the site.
 *
 * These are licensed stock photographs, not pictures of Techsara staff, clients or
 * offices, so nothing on the page says or implies that they are: no captions naming
 * people or places, and alt text that describes what is in the picture and nothing more.
 * Each is recorded in docs/external-media-sources.md with its source, creator and licence.
 * The licence does not require a credit on the page, and the site owner asked for none.
 *
 * When the company has its own photography of real people and places, replace the file
 * and update the entry here; no page needs to change.
 */

export type SitePhoto = {
  src: StaticImageData;
  alt: string;
  /** Where the subject sits, for cropping to a different shape. */
  position?: string;
};

export const PHOTOS = {
  conversation: {
    src: conversationByWindow,
    alt: "Two people in conversation across a small table beside a window.",
  },
  team: {
    src: teamMeeting,
    alt: "Five people sitting along a table, talking.",
    position: "62% 50%",
  },
  laptop: {
    src: workingAtLaptop,
    alt: "A person working at a laptop.",
    position: "50% 35%",
  },
  colleagues: {
    src: colleaguesTalking,
    alt: "Two people talking at a small table in an office.",
    position: "35% 45%",
  },
  standing: {
    src: colleaguesStanding,
    alt: "Three colleagues standing and talking.",
    position: "62% 40%",
  },
  smiling: {
    src: smilingAtTable,
    alt: "A person smiling, seated at a table.",
    position: "50% 62%",
  },
} satisfies Record<string, SitePhoto>;
