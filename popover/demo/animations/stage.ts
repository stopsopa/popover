import { gsap } from "gsap";

import { fadeMarks } from "./kit.ts";
import { HEIGHT, WIDTH, type Animation } from "./types.ts";

export type Mounted = {
  tl: gsap.core.Timeline;
  /** kills the timeline (and every stray tween) and removes the svg */
  unmount(): void;
};

/** renders the scene of an animation into the host and plays it in a loop */
export function mount(
  host: HTMLElement,
  animation: Animation,
  /** 1 = normal, 0.5 = half the speed, 2 = twice as fast. Later: mounted.tl.timeScale(speed) */
  speed = 1,
): Mounted {
  host.innerHTML = `<svg class="anim" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img">${animation.svg}</svg>`;
  const svg = host.firstElementChild as SVGSVGElement;
  svg.setAttribute("aria-label", animation.caption);

  let tl!: gsap.core.Timeline;

  // context: whatever play() creates is collected and reverted by unmount()
  const context = gsap.context(() => {
    tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 }).timeScale(speed);
    animation.play({
      svg,
      tl,
      gsap,
      $: <T extends SVGElement>(selector: string) => {
        const element = svg.querySelector<T>(selector);
        if (!element) throw new Error(`animation: no element "${selector}"`);
        return element;
      },
      $$: <T extends SVGElement>(selector: string) => [
        ...svg.querySelectorAll<T>(selector),
      ],
    });
    // the marks left by the presses (kit.ts click()) fade out
    fadeMarks(tl);
  }, svg);

  return {
    tl,
    unmount() {
      context.revert();
      host.innerHTML = "";
    },
  };
}
