import type { Knob } from "./knobs.ts";
/**
 * Registry of the demos: the order, titles and texts. One source for the homepage and for both
 * flavours of every demo (native JS: demo/vanilla/page.ts, React: demo/react/Page.tsx).
 *
 * The code of an example lives in two files with the same name. In the native JS flavour examples
 * without an inline <script> are "live": editing the code updates the example (demo/vanilla/page.ts).
 *
 *   demo/vanilla/examples/<slug>/<name>.htm     plain html, injected to the page and shown as it is
 *   demo/react/examples/<slug>/<name>.tsx       React component, rendered and shown as it is
 */
export type Example = {
  name: string;
  title: string;
  /** html */
  text: string;
  /** false: the example shows its code on its own (default true: the file is shown next to it) */
  code?: boolean;
  /** min height of the live area in px, for examples with draggable (position: absolute) elements */
  height?: number;
  /**
   * a gcp-css checkbox above the example switching to a variant of its code: <name>.<variant.name>.htm / .tsx
   * (checked, kept in the url: ?s2=1). The editor and the example always show the code of the chosen variant
   */
  variant?: { name: string; label: string };
  /** radios above the example which change values in its code (see knobs.ts) */
  knobs?: Knob[];
  /**
   * the knobs are buttons in the place of the example, and the file is nothing but the final snippet: a press
   * writes the value into the code and runs exactly that code (native JS), nothing runs when the page loads.
   * React: the component is not shown, the press clicks its button (several buttons, one for each value of
   * the knob of its "knob-if" blocks: the one of the chosen value)
   */
  press?: boolean;
  /** native features this example presents, keys of `features` below: links to caniuse and MDN compat tables */
  compat?: Feature[];
};

export type Demo = {
  slug: string;
  title: string;
  /** one line for the homepage */
  summary: string;
  /** html */
  intro: string;
  examples: Example[];
};

export const github = "https://github.com/stopsopa/popover";

/** link to a file / directory of this project on GitHub */
export const sourceUrl = (path: string) =>
  `${github}/tree/main/popover/${path}`;

const mdn = "https://developer.mozilla.org/en-US/docs/Web";

/**
 * Native features presented by the demos: where to check which browsers support them.
 *   caniuse  https://caniuse.com/<id>   (mdn-* ids are tables generated from MDN browser-compat-data)
 *   mdn      page of the feature, its "Browser compatibility" section
 * The ids and pages were checked against @mdn/browser-compat-data (key in the comment).
 */
const compatTable = (page: string) => `${mdn}/${page}#browser_compatibility`;

export const features = {
  // html.global_attributes.popover
  popover: {
    label: "popover attribute",
    caniuse: "mdn-html_global_attributes_popover",
    mdn: compatTable("HTML/Reference/Global_attributes/popover"),
  },
  // html.global_attributes.popover.hint
  hint: {
    label: 'popover="hint"',
    caniuse: "mdn-html_global_attributes_popover_hint",
    mdn: compatTable("HTML/Reference/Global_attributes/popover"),
  },
  // html.elements.button.popovertargetaction
  popovertargetaction: {
    label: "popovertargetaction",
    caniuse: "mdn-html_elements_button_popovertargetaction",
    mdn: compatTable("HTML/Reference/Elements/button"),
  },
  // html.elements.button.interestfor
  interestforButton: {
    label: "interestfor on <button>",
    caniuse: "mdn-html_elements_button_interestfor",
    mdn: compatTable("HTML/Reference/Elements/button"),
  },
  // html.elements.a.interestfor
  interestforA: {
    label: "interestfor on <a>",
    caniuse: "mdn-html_elements_a_interestfor",
    mdn: compatTable("HTML/Reference/Elements/a"),
  },
  // css.properties.interest-delay-start
  interestDelay: {
    label: "interest-delay-start / -end",
    caniuse: "mdn-css_properties_interest-delay-start",
    mdn: compatTable("CSS/Reference/Properties/interest-delay-start"),
  },
  // css.selectors.interest-source
  interestSource: {
    label: ":interest-source",
    caniuse: "mdn-css_selectors_interest-source",
    mdn: compatTable("CSS/Reference/Selectors/:interest-source"),
  },
  // api.HTMLElement.interest_event
  interestEvent: {
    label: "interest / loseinterest events",
    caniuse: "mdn-api_htmlelement_interest_event",
    mdn: compatTable("API/HTMLElement/interest_event"),
  },
  // css.types.anchor (caniuse: its own table for the whole feature)
  anchor: {
    label: "CSS anchor positioning, anchor()",
    caniuse: "css-anchor-positioning",
    mdn: compatTable("CSS/Reference/Values/anchor"),
  },
  // css.properties.anchor-name
  anchorName: {
    label: "anchor-name",
    caniuse: "mdn-css_properties_anchor-name",
    mdn: compatTable("CSS/Reference/Properties/anchor-name"),
  },
  // css.properties.position-anchor
  positionAnchor: {
    label: "position-anchor",
    caniuse: "mdn-css_properties_position-anchor",
    mdn: compatTable("CSS/Reference/Properties/position-anchor"),
  },
  // css.properties.anchor-scope
  anchorScope: {
    label: "anchor-scope",
    caniuse: "mdn-css_properties_anchor-scope",
    mdn: compatTable("CSS/Reference/Properties/anchor-scope"),
  },
  // css.properties.position-try-fallbacks
  positionTry: {
    label: "position-try-fallbacks (flipping)",
    caniuse: "mdn-css_properties_position-try-fallbacks",
    mdn: compatTable("CSS/Reference/Properties/position-try-fallbacks"),
  },
  // css.selectors.has
  has: {
    label: ":has()",
    caniuse: "css-has",
    mdn: compatTable("CSS/Reference/Selectors/:has"),
  },
  // css.selectors.backdrop
  backdrop: {
    label: "::backdrop",
    caniuse: "mdn-css_selectors_backdrop",
    mdn: compatTable("CSS/Reference/Selectors/::backdrop"),
  },
  // css.selectors.popover-open
  popoverOpen: {
    label: ":popover-open",
    caniuse: "mdn-css_selectors_popover-open",
    mdn: compatTable("CSS/Reference/Selectors/:popover-open"),
  },
  // css.at-rules.starting-style
  startingStyle: {
    label: "@starting-style",
    caniuse: "mdn-css_at-rules_starting-style",
    mdn: compatTable("CSS/Reference/At-rules/@starting-style"),
  },
  // css.properties.transition-behavior
  allowDiscrete: {
    label: "transition-behavior: allow-discrete",
    caniuse: "mdn-css_properties_transition-behavior",
    mdn: compatTable("CSS/Reference/Properties/transition-behavior"),
  },
  // css.properties.overlay
  overlay: {
    label: "overlay",
    caniuse: "mdn-css_properties_overlay",
    mdn: compatTable("CSS/Reference/Properties/overlay"),
  },
  // api.HTMLElement.showPopover
  methods: {
    label: "showPopover() / hidePopover() / togglePopover()",
    caniuse: "mdn-api_htmlelement_showpopover",
    mdn: compatTable("API/HTMLElement/showPopover"),
  },
  // api.HTMLElement.showPopover.options_source_parameter
  source: {
    label: "showPopover({ source })",
    caniuse: "mdn-api_htmlelement_showpopover_options_source_parameter",
    mdn: compatTable("API/HTMLElement/showPopover"),
  },
  // api.HTMLElement.beforetoggle_event
  beforetoggle: {
    label: "beforetoggle event",
    caniuse: "mdn-api_htmlelement_beforetoggle_event",
    mdn: compatTable("API/HTMLElement/beforetoggle_event"),
  },
  // api.HTMLElement.toggle_event
  toggle: {
    label: "toggle event",
    caniuse: "mdn-api_htmlelement_toggle_event",
    mdn: compatTable("API/HTMLElement/toggle_event"),
  },
};

export type Feature = keyof typeof features;

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/**
 * Html shown above an example, the same in both flavours: the explanation, and the browser support of
 * the native features it presents (<alert-box> web component, loaded in the html of every page).
 */
export function explanation(example: Example): string {
  const compat = (example.compat || [])
    .map((key) => {
      const { label, caniuse, mdn } = features[key];
      return `<li>${escape(label)}: <a href="https://caniuse.com/${caniuse}" target="_blank">caniuse</a>,
        <a href="${mdn}" target="_blank">MDN</a></li>`;
    })
    .join("");
  return `<alert-box type="note">${example.text}</alert-box>${
    compat
      ? `<alert-box type="tip" alert="Browser support"><ul>${compat}</ul></alert-box>`
      : ""
  }`;
}

export const demos: Demo[] = [
  {
    slug: "positions",
    title: "Positions: popover.css",
    summary:
      "The grid of 25 classes which place a popover around its anchor, with automatic flipping.",
    intro: `
<p>
  <code>popover.css</code> is the product of this whole study. Add the attribute <code>data-popover</code> to an
  element with <code>[popover]</code> and one class from the grid below, and the popover is placed next to the
  element which opened it. Without <code>data-popover</code> no rule of popover.css applies: the attribute is the
  switch between "positioned by popover.css" and "plain native popover".
</p>
<p>
  When there is no room on the chosen side the popover flips to the opposite one
  (<code>position-try: flip-block, flip-inline</code>).
</p>`,
    examples: [
      {
        name: "playground",
        title: "The grid",
        compat: ["anchor", "positionTry"],
        code: false,
        height: 600, // room under the snippet for the draggable boxes and their popovers
        text: `
<p>
  Choose a class, then <strong>drag the boxes</strong> (a handle on each side, one can be covered by the popover) towards the edges of the window: the popover follows its
  anchor and flips when it would not fit. The left box works in press mode (a <code>&lt;button&gt;</code>, only
  "Close" closes it), the right one in hover mode (a <code>&lt;span&gt;</code>, handled by popover.js).
  Classes with the grey background (<code>cover-*</code> and <code>center</code>) put the popover over the anchor.
  The texts in both popovers are editable: type (also <kbd>Enter</kbd>) to see how a popover of another size is
  placed. Everything you set here is kept in the url.
</p>`,
      },
      {
        name: "minimal",
        title: "All you need",
        compat: ["popover", "anchor"],
        text: `
<p>
  One stylesheet, <code>data-popover</code> and a class. Without a class the popover goes to <code>top</code>.
  Everything else here is the native Popover API: no JavaScript.
</p>`,
      },
      {
        name: "offset",
        title: "Distance from the anchor",
        text: `
<p>
  The gap is the custom property <code>--popover-offset</code> (default <code>10px</code>). Set it on one popover,
  on a group, or on <code>:root</code> for the whole page.
</p>`,
      },
    ],
  },
  {
    slug: "declarative",
    title: "Show and hide without JavaScript",
    summary:
      "popover, popovertarget, popovertargetaction, auto vs manual, a close button inside.",
    intro: `
<p>
  The base of everything: two attributes. <code>popover</code> on the element which is hidden until asked for, and
  <code>popovertarget="id"</code> on a <code>&lt;button&gt;</code> which controls it. The browser does the rest:
  the popover is rendered in the top layer (above everything, no z-index), <kbd>Esc</kbd> and a click outside
  close it ("light dismiss"), focus is handled.
  <a href="${mdn}/API/Popover_API" target="_blank">MDN: Popover API</a>
</p>`,
    examples: [
      {
        name: "toggle",
        title: "The simplest popover",
        compat: ["popover"],
        text: `
<p>
  Press the button again, click outside or press <kbd>Esc</kbd> to close. Clicking <em>inside</em> does not close
  it, so the user can work with its content. With no CSS the browser puts it in the middle of the window.
</p>`,
      },
      {
        name: "actions",
        title: "Show only, hide only",
        compat: ["popovertargetaction"],
        text: `
<p>
  <code>popovertargetaction</code> is <code>toggle</code> by default. <code>show</code> and <code>hide</code> do
  only one thing. Any number of buttons can point to the same popover.
</p>`,
      },
      {
        name: "close-button",
        title: "A button inside closes it",
        text: `
<p>
  The "hide" button can be anywhere, also inside the popover it closes. Both buttons point to the same id, the
  inner one only has <code>popovertargetaction="hide"</code>.
</p>`,
      },
      {
        name: "auto",
        title: 'popover (= popover="auto"): one at a time',
        text: `
<p>
  <code>popover</code> without a value means <code>popover="auto"</code>: light dismiss, and opening one closes
  the others. Show #1, then #2.
</p>`,
      },
      {
        name: "positioned",
        title: "One step further: next to its button",
        compat: ["anchor"],
        text: `
<p>
  The same as "A button inside closes it" plus popover.css: <code>data-popover</code> and a class. Still no
  JavaScript. The rest of the demos use it wherever the place of the popover matters.
</p>`,
      },
      {
        name: "manual",
        title: 'popover="manual": you are in control',
        text: `
<p>
  No light dismiss, no <kbd>Esc</kbd>, and it does not close other popovers: both can be open at once. Only a
  button (the toggle or "Close") or JavaScript closes it.
</p>`,
      },
      {
        name: "open-only",
        title: "Opens with the button, closes only from inside",
        compat: ["popovertargetaction"],
        text: `
<p>
  <code>popover="manual"</code> plus <code>popovertargetaction="show"</code> on the outer button: pressing it
  again does nothing, the only way out is the button in the popover.
</p>`,
      },
    ],
  },
  {
    slug: "hover",
    title: "Show on hover",
    summary:
      "interestfor (native) next to data-popover-hover (popover.js): what is the difference.",
    intro: `
<p>Two ways to open a popover when the mouse is over an element:</p>
<table class="compare">
  <thead>
    <tr><th></th><th><code>interestfor="id"</code></th><th><code>popovertarget="id" data-popover-hover</code></th></tr>
  </thead>
  <tbody>
    <tr><td>what it is</td><td>native attribute (<a href="${mdn}/API/Popover_API/Using_interest_invokers" target="_blank">interest invokers</a>)</td><td>convention of <a href="${github}/blob/main/popover/skills/popover/popover.ts" target="_blank">popover.js</a></td></tr>
    <tr><td>JavaScript</td><td>none in Chrome / Edge 142+. Elsewhere the <a href="https://github.com/mfreed7/interestfor" target="_blank">polyfill</a>: load it always, where the feature is native it does nothing. Every example below loads it, see "Use it in your project" for how to get the newest version</td><td>one <code>&lt;script&gt;</code>, works in every browser with the Popover API</td></tr>
    <tr><td>on which elements</td><td><code>&lt;button&gt;</code>, <code>&lt;a href&gt;</code>, <code>&lt;area&gt;</code></td><td>any element</td></tr>
    <tr><td>triggered by</td><td>mouse hover, keyboard focus, long press on touch screens</td><td>mouse hover, keyboard focus (add <code>tabindex="0"</code> when the element is not focusable by itself)</td></tr>
    <tr><td>delays</td><td>CSS: <code>interest-delay-start</code>, <code>interest-delay-end</code> (the polyfill: <code>--interest-delay-start</code>, <code>--interest-delay-end</code>)</td><td>the attribute: <code>data-popover-hover="show:hide"</code> in ms (default <code>300:500</code>)</td></tr>
    <tr><td>click on the element</td><td>free for something else (the link navigates, the button does its job)</td><td>a <code>&lt;button&gt;</code> also toggles the popover natively, unless <code>popovertargetaction="show"</code></td></tr>
    <tr><td>extras</td><td>events <code>interest</code> / <code>loseinterest</code>, <code>:interest-source</code>, <code>:interest-target</code></td><td>none</td></tr>
  </tbody>
</table>
<p>
  In both the popover stays open while the mouse is over the popover itself, so its content can be used.
  Rule of thumb: <code>interestfor</code> for buttons and links, <code>data-popover-hover</code> when the anchor
  is something else, or when hover has to work everywhere without a polyfill.
</p>`,
    examples: [
      {
        name: "interestfor",
        title: "interestfor: native",
        compat: ["interestforButton"],
        text: `<p>No <code>popovertarget</code> at all. Hover the button or reach it with <kbd>Tab</kbd>.</p>`,
      },
      {
        name: "data-popover-hover",
        title: "data-popover-hover: popover.js",
        compat: ["source"],
        text: `
<p>
  <code>popovertarget</code> says which popover, <code>data-popover-hover</code> says "on hover". The script is
  loaded once per page and binds itself: nothing to call.
</p>`,
      },
      {
        name: "side-by-side",
        title: "Next to each other, with content to interact with",
        compat: ["interestforButton"],
        text: `
<p>
  Move the mouse from the button into the popover: it stays. The "Close" button is the same declarative one in
  both. Try also the keyboard: both open on focus.
</p>`,
      },
      {
        name: "delays",
        title: "Delays",
        compat: ["interestDelay"],
        text: `<p>One second to show, two to hide: in CSS for <code>interestfor</code> (the property, and the custom property of the same name for the polyfill), in the attribute for popover.js.</p>`,
      },
    ],
  },
  {
    slug: "tooltips",
    title: "Tooltips",
    summary:
      'Two draggable toolbars sharing three tooltips, tooltip on press, popover="hint", and the dark gcp-tooltip look on a button, a link and a span.',
    intro: `
<p>
  A tooltip is a small popover placed by popover.css. It can open on hover (<code>interestfor</code>) or on
  press (<code>popovertarget</code>). With a button or a link as the anchor nothing but HTML and CSS is needed;
  the last tab adds a <code>&lt;span&gt;</code>.
</p>
<p>
  The dark look of the tooltips is one class, <code>gcp-tooltip</code> of
  <a href="https://github.com/stopsopa/gcp-css" target="_blank">gcp-css.css</a>: any box with it has a dark gray
  background and small white text. It is only the look, popover.css still decides where the tooltip appears.
</p>`,
    examples: [
      {
        name: "toolbar",
        title: "Hover mode: many buttons, shared tooltips",
        compat: ["interestforButton", "interestSource", "has"],
        height: 150,
        text: `
<p>
  Two toolbars, six buttons, only three popovers: every tooltip serves two buttons and is placed next to the one
  which is hovered. Drag the toolbars by <code>||||</code> to the edges of the window. After the first tooltip
  shows up the neighbours open without delay (rule <code>:has(&gt; :interest-source)</code> at the end of
  popover.css). <code>data-drag</code> belongs to this page only (drag.ts), not to the solution.
</p>`,
      },
      {
        name: "click",
        title: "Press mode",
        compat: ["popover"],
        text: `
<p>
  The same tooltip opened by a press: <code>popovertarget</code> in place of <code>interestfor</code>. Closed by
  another press, a click outside or <kbd>Esc</kbd>.
</p>`,
      },
      {
        name: "hint",
        title: 'popover="hint": a tooltip which does not close other popovers',
        compat: ["hint"],
        text: `
<p>
  A tooltip with <code>popover</code> (auto) closes every other auto popover when it shows up.
  <code>popover="hint"</code> is made for tooltips: it leaves auto popovers alone (only another hint closes it).
  Press button 1, then hover 2a and 2b.
</p>`,
      },
      {
        name: "gcp-tooltip",
        title:
          "gcp-tooltip: on a button, a link and a span, with the keyboard too",
        compat: ["interestforButton", "interestforA", "hint", "source"],
        height: 90,
        text: `
<p>
  Three elements in a row, each with a tooltip in the <code>gcp-tooltip</code> look. Hover them, or walk through
  them with <kbd>Tab</kbd>: the tooltip shows on keyboard focus as well, <kbd>Esc</kbd> closes it.
</p>
<ul>
  <li>
    <code>&lt;button&gt;</code>, <code>&lt;a href&gt;</code>: <code>interestfor="id"</code>, native, no JavaScript
    (the polyfill is for browsers which do not have it yet).
  </li>
  <li>
    <code>&lt;span&gt;</code> and any other element: <code>interestfor</code> is ignored there, so
    <code>popovertarget="id" data-popover-hover</code> of popover.js (loaded once, nothing to call) and
    <code>tabindex="0"</code> to make it reachable with <kbd>Tab</kbd>.
  </li>
  <li>
    The tooltip is the same for all three:
    <code>popover="hint" data-popover class="bottom gcp-tooltip"</code>.
  </li>
</ul>`,
      },
    ],
  },
  {
    slug: "anchors",
    title: "Anchors which are not buttons",
    summary:
      "<a>, <span>, <td>: where the native attributes stop and what popover.js adds.",
    intro: `
<p>
  This is where declarative HTML ends natively: <code>popovertarget</code> works only on
  <code>&lt;button&gt;</code> and <code>&lt;input&gt;</code>, <code>interestfor</code> only on buttons and links.
  On a <code>&lt;span&gt;</code> both are ignored.
</p>
<p>
  <a href="${github}/blob/main/popover/skills/popover/popover.ts" target="_blank">popover.js</a> removes that limit and keeps the markup declarative: load it once and
  <code>popovertarget</code> works on any element (click), with <code>data-popover-hover</code> also on hover.
  The popover is anchored to the element, so the classes of popover.css work as with a button. What the script
  does inside is two lines shown in <a href="./methods.html">Methods and events</a>.
</p>`,
    examples: [
      {
        name: "link",
        title: "<a>: interestfor works natively",
        compat: ["interestforA"],
        height: 180,
        text: `
<p>
  A link can not have <code>popovertarget</code>, but it can have <code>interestfor</code>: a preview on hover
  with no JavaScript, and the click still follows the link. Drag the box by a grip on its side to the edges of the window: the popover follows its anchor and flips.
</p>`,
      },
      {
        name: "span-click",
        title: "<span> and <td>: press mode with popover.js",
        compat: ["source"],
        height: 230,
        text: `
<p>
  The same attributes as on a button. <code>tabindex="0"</code> makes the element reachable with the keyboard,
  then <kbd>Enter</kbd> and <kbd>Space</kbd> work too. Light dismiss and <kbd>Esc</kbd> are still native.
  Drag the box by a grip on its side to the edges of the window: the popover follows its anchor and flips.
</p>`,
      },
      {
        name: "span-hover",
        title: "<span>: hover mode with popover.js",
        compat: ["source"],
        height: 160,
        text: `<p>Add <code>data-popover-hover</code>. A click toggles it as well, the button inside closes it. Drag the box by a grip on its side to the edges of the window: the popover follows its anchor and flips.</p>`,
      },
    ],
  },
  {
    slug: "styling",
    title: "::backdrop and :popover-open",
    summary:
      "Dim the page behind, style only the open state, animate entry and exit.",
    intro: `
<p>
  Two CSS hooks come with the Popover API:
  <a href="${mdn}/CSS/::backdrop" target="_blank">::backdrop</a>, a box covering the whole window
  right under the popover, and
  <a href="${mdn}/CSS/:popover-open" target="_blank">:popover-open</a>, which matches a popover only
  while it is shown.
</p>`,
    examples: [
      {
        name: "backdrop",
        title: "::backdrop",
        compat: ["backdrop"],
        text: `
<p>
  The page behind looks blocked but it is not: a popover is never modal, the first click outside closes it and
  the page can be scrolled. For a real modal use <code>&lt;dialog&gt;</code> and <code>showModal()</code>.
</p>`,
      },
      {
        name: "popover-open",
        title: ":popover-open",
        compat: ["popoverOpen", "has"],
        text: `
<p>
  Most useful for <code>display</code>: <code>[popover] { display: flex }</code> would override the browser's
  <code>display: none</code> and the popover would be visible always. Limit it to <code>:popover-open</code>.
  Together with <code>:has()</code> the state can also be seen from outside: here the button is highlighted while
  its popover is open.
</p>`,
      },
      {
        name: "animation",
        title: "Animated entry and exit",
        compat: ["startingStyle", "allowDiscrete", "overlay"],
        text: `
<p>
  A popover jumps between <code>display: none</code> and the top layer, which normally can not be animated. Three
  pieces make it work: <code>@starting-style</code> (where the entry starts from), and
  <code>display</code> and <code>overlay</code> in the transition with <code>allow-discrete</code> (keep it
  rendered, in the top layer, until the exit ends).
</p>`,
      },
    ],
  },
  {
    slug: "anchor",
    title: "CSS anchor positioning and anchor-scope",
    summary:
      "What popover.css is made of: anchor(), the implicit anchor, named anchors, anchor-scope.",
    intro: `
<p>
  The Popover API (show / hide, top layer) and
  <a href="${mdn}/CSS/CSS_anchor_positioning" target="_blank">CSS anchor positioning</a> (place one element
  relative to another) are separate features. Each works alone, and they meet in one place: a popover opened by
  a button gets that button as its <strong>implicit anchor</strong>, no names needed. popover.css is built on
  exactly that.
</p>`,
    examples: [
      {
        name: "css-only",
        title: "Anchor positioning without any popover",
        compat: ["anchorName", "anchor"],
        height: 110,
        text: `
<p>
  Two unrelated elements tied with a name: <code>anchor-name</code> on one, <code>position-anchor</code> on the
  other, which has to be <code>position: absolute</code> or <code>fixed</code>. Drag the anchor.
</p>`,
      },
      {
        name: "implicit",
        title: "Popover + implicit anchor",
        compat: ["positionAnchor", "positionTry"],
        text: `
<p>
  No names: <code>anchor()</code> refers to the button which opened the popover. The default
  <code>inset: 0; margin: auto</code> of <code>[popover]</code> (which centers it) has to be removed first.
  This is what popover.css does behind <code>class="bottom-left"</code>.
  <code>position-anchor: auto</code> is needed since Chrome 151, see the comment in popover.css.
</p>`,
      },
      {
        name: "named",
        title: "Popover anchored to another element than its button",
        compat: ["anchorName", "positionAnchor"],
        text: `
<p>
  A named anchor overrides the implicit one. popover.css still does the positioning, you only choose what it is
  relative to.
</p>`,
      },
      {
        name: "scope",
        title: "anchor-scope",
        compat: ["anchorScope"],
        variant: {
          name: "scoped",
          label: ".anc-row { anchor-scope: --anc-row }",
        },
        text: `
<p>
  A repeated component uses the same anchor name in every copy. Names are global, so every positioned element
  finds the <em>last</em> anchor with that name: all three labels pile up in the last row. Tick the checkbox:
  the code gets <code>anchor-scope</code> on the row, which makes the name visible only inside of that row.
</p>`,
      },
    ],
  },
  {
    slug: "methods",
    title: "Methods and events",
    summary:
      "showPopover(), hidePopover(), togglePopover(), beforetoggle, toggle, interest: when attributes are not enough.",
    intro: `
<p>The attributes cover "a button was pressed". JavaScript is needed in three situations:</p>
<table class="compare">
  <thead><tr><th>you need</th><th>reach for</th></tr></thead>
  <tbody>
    <tr><td>to open or close from something which is not a press of a button: a keyboard shortcut, a timer, the end of a request, an element which is not a button</td><td><code>showPopover()</code>, <code>hidePopover()</code>, <code>togglePopover()</code></td></tr>
    <tr><td>to know that the state changed: update another element, load the content, remember it</td><td>event <code>toggle</code> (after), <code>beforetoggle</code> (before)</td></tr>
    <tr><td>to refuse opening</td><td><code>event.preventDefault()</code> in <code>beforetoggle</code></td></tr>
  </tbody>
</table>
<p>
  They are the same switch the attributes use, so both can be mixed freely: a popover opened by
  <code>showPopover()</code> is closed by a declarative "Close" button, light dismiss and <kbd>Esc</kbd>.
</p>`,
    examples: [
      {
        name: "methods",
        title: "The three methods",
        compat: ["methods"],
        text: `
<p>
  The same as <code>popovertargetaction="show | hide | toggle"</code>, called from code. And one thing no
  attribute can do: <kbd>Alt</kbd> + <kbd>P</kbd> toggles it.
</p>`,
      },
      {
        name: "source",
        title: "{ source }: anchor it to any element",
        compat: ["source"],
        text: `
<p>
  A popover opened from code has no implicit anchor, so popover.css has nothing to position it against.
  <code>source</code> gives it one: the same relation <code>&lt;button popovertarget&gt;</code> creates. These
  few lines are the core of popover.js. It is <code>popover="manual"</code> on purpose: with "auto" the press of
  a non-button is a click outside, the browser closes the popover and this handler opens it again. popover.js
  takes care of that.
</p>`,
      },
      {
        name: "events",
        title: "beforetoggle and toggle",
        compat: ["beforetoggle", "toggle"],
        text: `
<p>
  Both carry <code>oldState</code> and <code>newState</code> (<code>"open"</code> / <code>"closed"</code>) and
  fire no matter what changed the state: button, click outside, <kbd>Esc</kbd>, a method. Here
  <code>toggle</code> keeps the label of the button in sync.
</p>`,
      },
      {
        name: "prevent",
        title: "beforetoggle can refuse to open",
        compat: ["beforetoggle"],
        text: `<p>Only opening can be cancelled, closing can not.</p>`,
      },
      {
        name: "lazy",
        title: "Content loaded when it opens",
        compat: ["beforetoggle"],
        text: `<p><code>beforetoggle</code> is the place to prepare the content: it runs before the popover is rendered.</p>`,
      },
      {
        name: "interest",
        title: "interest and loseinterest",
        compat: ["interestEvent"],
        text: `
<p>
  Events of <code>interestfor</code>, fired on the <em>target</em> (the popover). <code>event.source</code> is the
  element which got the interest. Experimental: Chrome / Edge 142+.
</p>`,
      },
    ],
  },
  {
    slug: "toast",
    title: "Toast",
    summary:
      "Google Cloud console style toasts: a <popover-toaster> web component, show() / dismiss(), React provider.",
    intro: `
<p>
  A separate little project: <a href="${github}/blob/main/popover/skills/popover/toast.ts" target="_blank">toast.js</a>
  + <a href="${github}/blob/main/popover/skills/popover/toast.css" target="_blank">toast.css</a>, and for React
  <a href="${github}/blob/main/popover/skills/popover/ToasterContextProvider.tsx" target="_blank">ToasterContextProvider.tsx</a>.
  The API follows the Toaster of Blueprint: <code>show(options)</code> returns an instance with
  <code>update()</code> and <code>dismiss()</code>, plus <code>dismiss(key)</code>, <code>clear()</code>,
  <code>getToasts()</code>. The look is the snackbar of the Google Cloud console.
</p>
<p>
  The toasts live in a <code>&lt;popover-toaster&gt;</code> element with <code>popover="manual"</code>: the top
  layer puts them above everything (<code>&lt;dialog&gt;</code> and other popovers included) with no z-index, and
  "manual" means no light dismiss and no closing of other popovers. Entry and exit are CSS transitions
  (<code>@starting-style</code>).
</p>
<table class="compare">
  <thead><tr><th>setting (position, timeout, intent ...)</th><th>where</th></tr></thead>
  <tbody>
    <tr><td>1. one toast</td><td><code>show({ timeout: 0, position: "bottom" })</code></td></tr>
    <tr><td>2. one toaster</td><td><code>&lt;popover-toaster position timeout max-toasts&gt;</code>, its <code>.defaults</code>, or the props of <code>&lt;ToasterContextProvider&gt;</code></td></tr>
    <tr><td>3. every toaster of the page</td><td><code>import { defaults } from "toast.js"</code></td></tr>
    <tr><td>4. built in</td><td>top-right, 5000 ms, intent "none", close button, pause on hover</td></tr>
  </tbody>
</table>`,
    examples: [
      {
        name: "basic",
        title: "show({ message, intent })",
        compat: ["popover", "startingStyle"],
        knobs: [
          {
            name: "intent",
            values: ["none", "primary", "success", "warning", "danger"],
            omitDefault: true,
          },
        ],
        press: true,
        text: `<p>Intents: <code>none</code>, <code>primary</code>, <code>success</code>, <code>warning</code>, <code>danger</code>: the icon and its color. Press one: the code is all it takes to show that toast. The countdown waits while the mouse is over a toast.</p>`,
      },
      {
        name: "content",
        title: "Text, HTML, your own buttons, actions",
        knobs: [
          {
            name: "content",
            values: [
              "text",
              "HTML",
              "your own buttons",
              "action",
              "a long message",
            ],
          },
        ],
        press: true,
        text: `
<p>
  <code>message</code> as a string is text: safe for anything typed by the user. <code>html</code> is markup.
  <code>message</code> as a DOM node (native JS) or any React node (React, rendered with a portal) can hold your
  own buttons with their handlers. <code>action</code> adds text buttons on the right, in the Google Cloud style.
  Press one: the code is all it takes to show that toast.
</p>`,
      },
      {
        name: "instance",
        title: "instance.update(), dismiss(), keys, clear()",
        knobs: [
          {
            name: "code",
            values: [
              "update()",
              "dismiss()",
              "key",
              "3 toasts",
              "clear()",
              "getToasts()",
            ],
          },
        ],
        press: true,
        text: `
<p>
  <code>timeout: 0</code> keeps the toast until it is dismissed. <code>update()</code> changes it in place, as does
  <code>show()</code> with the <code>key</code> of a toast on the screen. <code>dismiss()</code> plays the exit
  animation and returns a promise. <code>clear()</code> dismisses all of them ("3 toasts" first),
  <code>getToasts()</code> returns those on the screen. Press one: the code is all it takes.
</p>`,
      },
      {
        name: "placement",
        title: "Placement and timing of one toast",
        knobs: [
          {
            name: "position",
            values: [
              "top-right",
              "top",
              "top-left",
              "bottom-left",
              "bottom",
              "bottom-right",
            ],
            omitDefault: true,
          },
          {
            name: "timeout",
            label: "timeout (ms)",
            values: [5000, 2000, 10000, 0],
            omitDefault: true,
          },
        ],
        text: `<p>Six positions, one stack each: toasts with different positions can be on the screen at once. Both options win over the defaults of the toaster. The radios write the values into the code. <code>timeout: 0</code>: until dismissed.</p>`,
      },
      {
        name: "theme",
        title: "Themes and colors",
        knobs: [
          {
            name: "theme",
            values: ["light", "dark", "auto", "tinted", "accent", "brand"],
            omitDefault: true,
          },
          {
            name: "intent",
            values: ["none", "primary", "success", "warning", "danger"],
            omitDefault: true,
          },
          {
            name: "colors",
            values: ["of the theme", "own colors"],
            omitDefault: true,
          },
        ],
        press: true,
        text: `
<p>
  Light by default. Presets: <code>dark</code>, <code>auto</code> (light or dark, as the system of the user),
  <code>tinted</code> (background in the color of the intent), <code>accent</code> (a stripe of that color),
  <code>brand</code> (filled blue). Your own: <code>.toast[data-theme="mine"] { --toast-background: ... }</code>.
  <code>colors</code> sets single colors over any theme ("own colors"). Both are settings like the others: per
  toast, per toaster / provider (this example: its own), or <code>defaults.theme</code> for all. Press one: the
  code is all it takes to show that toast.
</p>`,
      },
      {
        name: "toaster",
        title: "Defaults of a toaster, defaults of all",
        knobs: [
          {
            name: "code",
            values: ["defaults of a toaster", "defaults of all toasters"],
          },
        ],
        press: true,
        text: `
<p>
  Native JS: a <code>&lt;popover-toaster&gt;</code> element with attributes, and its methods. React: a
  <code>&lt;ToasterContextProvider&gt;</code> with props (providers can be nested, <code>useToaster()</code> gives
  the closest). This one: bottom-left, 8 seconds, at most 3 toasts (4 are shown, the oldest goes). The page has
  its own provider too, in <code>main.tsx</code>. Press one: the code is all it takes.
</p>`,
      },
    ],
  },
  {
    slug: "menu",
    title: "Menus",
    summary:
      "Nested popovers: a menu with submenus, raw and then polished (burger, any depth).",
    intro: `
<p>
  Everything from the previous pages together. The rule which makes menus possible: an auto popover placed
  <strong>inside</strong> another popover (in the DOM) is its child. Opening it does not close the parent, and
  closing the parent closes the whole branch.
</p>`,
    examples: [
      {
        name: "nested",
        title: "Nested popovers",
        compat: ["popover", "interestforButton"],
        text: `
<p>
  Only buttons, so no library script. The submenu opens on press (<code>popovertarget</code> with
  <code>popovertargetaction="show"</code>) and on hover or focus (<code>interestfor</code>) of the same button. The script has one job: a click on a link closes the
  whole menu, and hiding the parent is enough for that.
</p>`,
      },
      {
        name: "menu",
        title: "Burger menu, any depth",
        compat: ["popover", "has"],
        height: 300,
        text: `
<p>
  Rows which open a submenu are <code>&lt;li popovertarget&gt;</code>, handled by popover.js. Every level is
  <code>class="right-top"</code>, and near the right edge of the window a level flips to the left by itself. The
  burger turns into × with CSS only (<code>:has(+ :popover-open)</code>). The look is in
  <code>demo/menu.css</code>. Drag the burger by its grips to the right or bottom edge to see the levels flip.
</p>`,
      },
      {
        name: "menubar",
        title: "Menu bar: dropdowns down, submenus sideways",
        knobs: [{ name: "side", label: "submenus", values: ["right", "left"] }],
        compat: ["popover", "interestforButton", "has"],
        height: 340,
        text: `
<p>
  The main horizontal menu of a site, above its hero section, made of the tricks of the two previous tabs.
  <strong>Down</strong>: each top item is a <code>&lt;button popovertarget popovertargetaction="show" interestfor&gt;</code>
  followed by its dropdown (<code>class="bottom-left"</code>): it opens on press, hover and focus, and opening
  another one closes it (auto popovers which are not nested). <strong>Sideways</strong>: rows with
  <code>&lt;li popovertarget data-popover-hover&gt;</code> hold the next level inside of them
  (<code>class="right-top"</code>, any depth), opened on press or hover by popover.js. The last item opens to the left
  (<code>bottom-right</code> + <code>left-top</code>), and any level flips by itself when there is no room. The
  radios above switch the other submenus between <code>right-top</code> and <code>left-top</code>: the arrows of
  their rows follow (<code>:has(&gt; .left-top)</code> in menu.css).
</p>`,
      },
    ],
  },
  {
    slug: "modal",
    title: "Modal",
    summary:
      "A <popover-modal> web component and its React <Modal>: backdrop, Esc, scrolling content, width, animations, any buttons.",
    intro: `
<p>
  A separate little project, one file:
  <a href="${github}/blob/main/popover/skills/popover/modal.ts" target="_blank">modal.js</a>, the
  <code>&lt;popover-modal&gt;</code> web component, and for React
  <a href="${github}/blob/main/popover/skills/popover/PopoverModal.tsx" target="_blank">PopoverModal.tsx</a>, a
  thin wrapper which renders that element. Both have the same features under the same names: an attribute here is
  a prop there.
</p>
<p>
  The element is a <code>popover="manual"</code>: the top layer puts it above the page with no z-index, and
  "manual" means the browser never closes it by itself. A <code>popovertarget</code> button opens and closes it
  with no JavaScript. Its look lives in its shadow DOM: no stylesheet to load, the css of the page does not get in
  and the css of the modal does not get out.
</p>
<table class="compare">
  <thead><tr><th>attribute of &lt;popover-modal&gt;</th><th>prop of &lt;Modal&gt;</th><th>what</th></tr></thead>
  <tbody>
    <tr><td><code>open</code></td><td><code>open</code></td><td>shown or not</td></tr>
    <tr><td><code>header="text"</code>, <code>slot="header"</code></td><td><code>header</code></td><td>title: text or markup. None: no header bar</td></tr>
    <tr><td><code>slot="footer"</code></td><td><code>footer</code></td><td>any buttons, text. None: no footer bar</td></tr>
    <tr><td><code>width="500px"</code></td><td><code>width</code></td><td>any css length</td></tr>
    <tr><td><code>backdrop="false"</code></td><td><code>backdrop={false}</code></td><td>no dimmed and blurred layer: the page stays usable</td></tr>
    <tr><td><code>light-dismiss</code></td><td><code>lightDismiss</code></td><td>a click on the backdrop closes it (default: it does not)</td></tr>
    <tr><td><code>close-button="false"</code></td><td><code>closeButton={false}</code></td><td>no × in the header</td></tr>
    <tr><td><code>animation="scale"</code></td><td><code>animation</code></td><td>none (default), scale, fade, slide-up, slide-down</td></tr>
    <tr><td><code>buttons="right"</code></td><td><code>buttons</code></td><td>footer: right, left, center, between</td></tr>
    <tr><td>event <code>close</code></td><td><code>onClose(reason)</code></td><td>Esc, ×, backdrop asked to close it</td></tr>
    <tr><td>event <code>toggle</code></td><td><code>onToggle(open)</code></td><td>it opened / closed</td></tr>
  </tbody>
</table>`,
    examples: [
      {
        name: "basic",
        title: "Open, close, Esc",
        compat: ["popover"],
        text: `
<p>
  Native JS: no script of your own, the modal is a popover, so a <code>popovertarget</code> button opens it and a
  <code>popovertargetaction="hide"</code> button closes it. React: <code>open</code> + <code>onClose</code>.
  Esc and × close it, a click on the dimmed page does not. With the keyboard: focus moves into the modal, Tab
  stays in it, and focus returns to the button when it closes.
</p>`,
      },
      {
        name: "backdrop",
        title: "Backdrop: blocking or not, click to dismiss",
        knobs: [
          { name: "backdrop", values: [true, false], omitDefault: true },
          {
            name: "dismiss",
            label: "light-dismiss (a click on the backdrop closes)",
            values: [false, true],
            omitDefault: true,
          },
        ],
        text: `
<p>
  By default the backdrop dims and blurs the page and blocks it: nothing behind can be clicked, and a click on it
  does not close the modal. <code>light-dismiss</code> makes that click close it. <code>backdrop="false"</code>
  removes the layer: the page stays usable, try the same button again while the modal is open. The radios write
  the values into the code.
</p>`,
      },
      {
        name: "width",
        title: "Width: one attribute",
        knobs: [
          {
            name: "width",
            values: ["500px", "320px", "90%", "60rem"],
            omitDefault: true,
          },
        ],
        text: `
<p>
  Any css length, <code>500px</code> when not given. Percents are of the window. The modal is never wider than
  the window: a margin (<code>--modal-margin</code>, 24px) is kept on every side, see <code>60rem</code> in a
  narrow window.
</p>`,
      },
      {
        name: "scroll",
        title: "More content than the window: it scrolls",
        text: `
<p>
  The modal grows with its content until it reaches the height of the window (minus the margin). From there the
  content scrolls, the header and the footer stay in place. The page behind does not scroll with the wheel over
  the backdrop.
</p>`,
      },
      {
        name: "animation",
        title: "Animations",
        compat: ["startingStyle", "allowDiscrete", "overlay"],
        knobs: [
          {
            name: "animation",
            values: ["none", "scale", "fade", "slide-up", "slide-down"],
            omitDefault: true,
          },
        ],
        text: `
<p>
  None by default: the modal appears and disappears at once. The <code>animation</code> attribute turns on an
  entry and exit (the backdrop fades with it), the same technique as in
  <a href="./styling.html?t=3">Animated entry and exit</a>: <code>@starting-style</code> and a transition of
  <code>display</code> and <code>overlay</code>. Speed: <code>--modal-duration</code> (0.25s). Users who ask
  their system for reduced motion get the fade only.
</p>`,
      },
      {
        name: "buttons",
        title: "Any buttons, on the left or on the right",
        knobs: [
          {
            name: "buttons",
            values: ["right", "left", "center", "between"],
            omitDefault: true,
          },
        ],
        text: `
<p>
  The footer takes anything: your buttons with your classes and handlers, text, links. A button closes the modal
  only when you say so ("Back" does not). <code>buttons</code> says where they go; <code>between</code> pushes
  the first element to the left and the last to the right, so group the buttons in one element.
</p>`,
      },
      {
        name: "header",
        title: "Header: text, markup, long titles, no ×",
        knobs: [
          {
            name: "close",
            label: "close-button",
            values: [true, false],
            omitDefault: true,
          },
        ],
        text: `
<p>
  Text: the <code>header</code> attribute. Markup: an element with <code>slot="header"</code> (React: any node in
  the <code>header</code> prop). A long title wraps and the × keeps its place on the right.
  <code>close-button="false"</code> removes the ×: Esc and your buttons still close the modal. No header at all:
  no bar.
</p>`,
      },
      {
        name: "events",
        title: "From code: show(), close(), events",
        text: `
<p>
  Esc, × and the backdrop do not close the modal directly, they ask: a cancelable <code>close</code> event with
  <code>detail.reason</code> (React: <code>onClose(reason)</code>, the modal stays open until
  <code>open</code> is false). Refuse it while there are unsaved changes. <code>close()</code> does not ask.
  <code>toggle</code> (<code>onToggle</code>) fires after every change.
</p>`,
      },
      {
        name: "styling",
        title: "Look: custom properties and parts, nothing leaks",
        text: `
<p>
  The inside of the modal is a shadow DOM: the first rule below, which would paint every <code>div</code> and
  <code>button</code> red, reaches only what you put into the modal, never its own structure, and no rule of
  the modal reaches the page. The look is changed through the doors left open: <code>--modal-*</code> custom
  properties and <code>::part()</code>. Your content is styled by your css, as always.
</p>`,
      },
      {
        name: "stack",
        title: "Modal over a modal, popovers inside",
        compat: ["popover", "anchor"],
        text: `
<p>
  Each modal opened later is above the previous one (top layer, no z-index) and Esc closes only the last one.
  Popovers inside of a modal work as everywhere: the dropdown is positioned by popover.css and is not cut by the
  scrolling content, and Esc closes it before the modal.
</p>`,
      },
    ],
  },
];
