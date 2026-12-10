import "./animations.css";

import drag from "../drag.ts";

import { has, load, slug } from "./registry.ts";
import type { Mounted } from "./stage.ts";

/**
 * The preview of the animations (./README.md), built with the popover skill:
 *
 *   icon(name)        html of the button for a cell: <button data-anim="slug">. "" when the component has
 *                     no animation (no ./<slug>/ directory)
 *   preview(options)  creates the one popover shared by all the icons, returns render()
 *
 * - A press on an icon toggles the popover: opens it with the animation of that icon, a press on another icon
 *   switches the animation, a press on the icon which is playing (or on the x of the popover) closes it.
 * - Arrow up / down (while the preview is open or an icon has the focus): the previous / next row, its
 *   animation shows at once.
 * - The range in the popover: speed of the animations, 1 = normal.
 * - Dragged by its header (the grip + the title) anywhere on the screen: from then on it is placed by its top
 *   left corner, so when it grows (its bottom right corner resizes it) it grows to the right and down.
 *   It starts like that too, at options.home. The "dock" button of the header glues it to the right edge of
 *   the window.
 *
 * popover="manual": it stays open until it is closed on purpose (no light dismiss), so the playing svg can
 * be inspected in the dev tools. One popover = only one animation visible at a time.
 * The popover is not placed next to its invoker (no data-popover): it is placed by left / top, or (docked)
 * glued to the right edge of the window, see .anim-preview in ./animations.css.
 *
 * The state (which animation, the speed, the position) is not kept here: get() reads it, set() writes it (the guide keeps
 * it in the url), render() - to be called after every change of it - makes the page match.
 */
const ID = "anim-preview";

export type PreviewState = {
  /** slug of the animation which is playing, "" = the preview is closed */
  anim: string;
  /** 1 = normal */
  speed: number;
  /** left, top of the top left corner, null = docked to the right edge of the window */
  pos: readonly number[] | null;
};

export type PreviewOptions = {
  get(): PreviewState;
  set(update: Partial<PreviewState>): void;
  speed: { min: number; max: number; step: number };
  /** the pos it starts at: in a window too small for it, it is moved so all of it is visible */
  home: readonly number[];
};

/** rows of one page up / page down */
const PAGE = 5;

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/** the td which gets the icon needs class="has-anim" (position: relative) */
export function icon(name: string) {
  const id = slug(name);
  if (!has(id)) return "";
  return `<button type="button" class="anim-icon" data-anim="${id}" data-anim-name="${escape(name)}" aria-pressed="false" aria-controls="${ID}" title="show the animation (then: arrow up / down, page up / down, home / end)" aria-label="animation: ${escape(name)}"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M8 6.4v7.2l5.8-3.6z" fill="currentColor" /></svg></button>`;
}

export function preview({ get, set, speed, home }: PreviewOptions) {
  const popover = document.createElement("div");
  popover.id = ID;
  popover.className = "anim-preview";
  popover.setAttribute("popover", "manual");
  popover.innerHTML = `
    <header>
      <div class="anim-handle" data-drag-handle title="drag to move">
        <svg viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2h2v2H2zM6 2h2v2H6zM2 7h2v2H2zM6 7h2v2H6zM2 12h2v2H2zM6 12h2v2H6z" fill="currentColor" /></svg>
        <h3></h3>
      </div>
      <button type="button" class="anim-dock" title="glue to the right edge of the window" aria-label="dock to the right edge">dock</button>
      <button type="button" class="anim-close" popovertarget="${ID}" popovertargetaction="hide" aria-label="close">×</button>
    </header>
    <div class="anim-stage"></div>
    <p></p>
    <label class="anim-speed">
      <span>speed</span>
      <input type="range" min="${speed.min}" max="${speed.max}" step="${speed.step}" list="${ID}-speeds" />
      <output></output>
    </label>
    <datalist id="${ID}-speeds"><option value="1"></option></datalist>
    <small>arrow up / down: previous / next component, page up / down: ${PAGE} rows, home / end: first / last</small>`;
  document.body.append(popover);

  const title = popover.querySelector("h3")!;
  const stage = popover.querySelector<HTMLElement>(".anim-stage")!;
  const caption = popover.querySelector("p")!;
  const range = popover.querySelector<HTMLInputElement>("input[type=range]")!;
  const output = popover.querySelector("output")!;
  const handle = popover.querySelector<HTMLElement>(".anim-handle")!;
  const dock = popover.querySelector<HTMLElement>(".anim-dock")!;

  /** top left corner -> the popover. Kept on the screen: a link can come from a larger window */
  function place(pos: PreviewState["pos"]) {
    popover.classList.toggle("anim-moved", !!pos);
    if (!pos) {
      popover.style.left = popover.style.top = "";
      return;
    }
    const keep = 48; // at least that much of it stays reachable
    let x = Math.min(Math.max(pos[0], keep - popover.offsetWidth), innerWidth - keep);
    let y = Math.min(Math.max(pos[1], 0), innerHeight - keep);
    // not dragged yet: nobody chose this place, so all of it has to be visible (a phone)
    if (pos[0] === home[0] && pos[1] === home[1]) {
      x = Math.max(0, Math.min(x, innerWidth - popover.offsetWidth));
      y = Math.max(0, Math.min(y, innerHeight - popover.offsetHeight));
    }
    popover.style.left = `${x}px`;
    popover.style.top = `${y}px`;
  }

  const icons = () => [
    ...document.querySelectorAll<HTMLElement>("button[data-anim]"),
  ];

  let mounted: Mounted | undefined;
  /** what is (or is being) shown: also guards against a slower import finishing after a newer one */
  let current = "";

  function unmount() {
    mounted?.unmount();
    mounted = undefined;
    current = "";
  }

  async function show(id: string) {
    unmount();
    current = id;
    const source = icons().find((button) => button.dataset.anim === id);
    title.textContent = source?.dataset.animName || id;
    caption.textContent = "";
    // gsap is loaded with the first animation, not with the page
    const [animation, { mount }] = await Promise.all([
      load(id),
      import("./stage.ts"),
    ]);
    if (current !== id) return;
    caption.textContent = animation.caption;
    mounted = mount(stage, animation, get().speed);
  }

  /** makes the page match the state */
  function render() {
    const state = get();
    const anim = has(state.anim) ? state.anim : "";

    if (anim !== current) {
      if (anim) show(anim);
      else unmount();
    }
    if (anim) popover.showPopover();
    else popover.hidePopover();

    // the icon (and the row) of the animation which is playing
    for (const button of icons()) {
      const active = button.dataset.anim === anim;
      button.setAttribute("aria-pressed", String(active));
      button.closest("tr")?.classList.toggle("anim-active", active);
    }

    place(state.pos);

    range.value = String(state.speed);
    output.textContent = `${state.speed.toFixed(1)}x`;
    mounted?.tl.timeScale(state.speed);
  }

  // a press on an icon: toggle. Delegated: one listener for all the icons
  document.addEventListener("click", (event) => {
    const source = (event.target as Element).closest<HTMLElement>(
      "button[data-anim]",
    );
    if (!source) return;
    const id = source.dataset.anim!;
    set({ anim: id === get().anim ? "" : id });
  });

  // arrow up / down: the previous / next row, page up / down: a few rows, home / end: the first / last.
  // No wrapping: on the first and on the last row it stays there
  const moves: Record<string, (index: number, last: number) => number> = {
    ArrowDown: (index) => index + 1,
    ArrowUp: (index) => index - 1,
    PageDown: (index) => index + PAGE,
    PageUp: (index) => index - PAGE,
    Home: () => 0,
    End: (_, last) => last,
  };
  document.addEventListener("keydown", (event) => {
    const move = moves[event.key];
    if (!move) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }
    const target = event.target as HTMLElement;
    // arrows have their own job there (the range of the speed too)
    if (target.closest("input, textarea, select, [contenteditable], ace-editor")) {
      return;
    }
    // only the icons which are visible (their tab is open)
    const list = icons().filter((button) => button.offsetParent);
    if (!list.length) return;
    const focused = target.closest<HTMLElement>("button[data-anim]");
    const from = get().anim || focused?.dataset.anim;
    if (!from) return;
    event.preventDefault();
    const index = list.findIndex((button) => button.dataset.anim === from);
    const last = list.length - 1;
    // the one which plays is in another tab (index -1): any key starts from the first row here
    const to = index < 0 ? 0 : Math.min(Math.max(move(index, last), 0), last);
    if (to === index) return;
    const next = list[to];
    set({ anim: next.dataset.anim! });
    next.focus({ preventScroll: true });
    next.closest("tr")?.scrollIntoView({ block: "nearest" });
  });

  // dragged by its header: follows the pointer, the url gets the position once, when it is dropped
  drag(
    handle,
    (x, y, type) => {
      if (type === "end") set({ pos: [x, y] });
      else place([x, y]);
    },
    () => {
      const { left, top } = popover.getBoundingClientRect();
      return { x: Math.round(left), y: Math.round(top) };
    },
  );

  dock.addEventListener("click", () => set({ pos: null }));

  range.addEventListener("input", () => {
    set({ speed: Number(range.value) });
  });

  // closed by its x (popovertargetaction="hide") or by anything else: the state follows
  popover.addEventListener("toggle", (event) => {
    if ((event as ToggleEvent).newState === "closed" && get().anim) {
      set({ anim: "" });
    }
  });

  return render;
}
