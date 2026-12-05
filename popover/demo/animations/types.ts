import type { gsap } from "gsap";

/** size of the stage of every animation: <svg viewBox="0 0 320 220"> */
export const WIDTH = 320;
export const HEIGHT = 220;

export type PlayContext = {
  /** the mounted <svg> */
  svg: SVGSVGElement;
  /**
   * The timeline of the animation: repeats forever, killed when the preview closes.
   * Add every tween to it (tl.to(...), tl.fromTo(...)), do not start tweens of your own.
   */
  tl: gsap.core.Timeline;
  gsap: typeof gsap;
  /** one element inside of the svg, throws when there is none (a typo in a selector is seen at once) */
  $: <T extends SVGElement = SVGGraphicsElement>(selector: string) => T;
  /** all elements inside of the svg */
  $$: <T extends SVGElement = SVGGraphicsElement>(selector: string) => T[];
};

/**
 * One animation = one directory: ./<slug>/index.ts with `export default { ... } satisfies Animation`.
 * See ./README.md.
 */
export type Animation = {
  /** one sentence under the animation: the aspect of the feature it shows */
  caption: string;
  /** inner markup of the <svg> (no <svg> tag): the scene in its INITIAL state */
  svg: string;
  /** builds the timeline */
  play(context: PlayContext): void;
};
