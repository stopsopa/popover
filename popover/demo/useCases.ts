/**
 * Texts of the guide page (../guide.html, rendered by ./guide.ts), three tabs:
 *
 *   glossary   names of the native features (HTML, CSS, DOM) and of this project, links to MDN, caniuse, demos
 *   patterns   names people use for UI components (tooltip, toast, dropdown ...) and what builds them here
 *   useCases   imagined situations and their solution, every configuration links to its demo
 *
 * KEEP IT UP TO DATE: a new demo, example or way of using it = a new / changed entry here.
 *
 * Links to the demos: to("slug/name", "text") - the tab of that example, to("slug", "text") - the page,
 * to("slug/name", "text", true) - the tab with "Use it in your project" open. They open the native JS flavour
 * (every demo page links to its React twin). A link to a demo or example which does not exist is shown in red.
 */
export const to = (target: string, text: string, use = false) =>
  `<a data-to="${target}"${use ? " data-use" : ""}>${text}</a>`;

const mdn = "https://developer.mozilla.org/en-US/docs/Web";

export type Term = {
  term: string;
  /** "HTML attribute", "CSS property" ... */
  kind: string;
  /** html */
  text: string;
  /** page on MDN: path after /en-US/docs/Web, or a full url */
  mdn?: string;
  /** repository of a library which is not a web standard */
  source?: string;
  /** caniuse id: https://caniuse.com/<id> */
  caniuse?: string;
  /** demos presenting it: "slug" or "slug/name" */
  demos?: string[];
};

export type Group = { title: string; terms: Term[] };

/** native features, in groups. caniuse mdn-* ids: tables generated from @mdn/browser-compat-data (the key) */
export const glossary: Group[] = [
  {
    title: "Popover API (HTML)",
    terms: [
      {
        term: "Popover API",
        kind: "web platform feature",
        text: "Show / hide an element on top of everything, declaratively or from JavaScript. Light dismiss, focus and the top layer handled by the browser.",
        mdn: "/API/Popover_API",
        caniuse: "mdn-html_global_attributes_popover",
        demos: ["declarative"],
      },
      {
        term: 'popover / popover="auto"',
        kind: "HTML global attribute",
        text: "Makes the element a popover, hidden until shown. auto: light dismiss, opening one closes the other auto popovers (except its ancestors).",
        mdn: "/HTML/Reference/Global_attributes/popover",
        caniuse: "mdn-html_global_attributes_popover",
        demos: ["declarative/toggle", "declarative/auto"],
      },
      {
        term: 'popover="manual"',
        kind: "HTML attribute value",
        text: "No light dismiss, no Esc, does not close others: open until a button or code closes it.",
        mdn: "/HTML/Reference/Global_attributes/popover",
        caniuse: "mdn-html_global_attributes_popover",
        demos: ["declarative/manual", "declarative/open-only"],
      },
      {
        term: 'popover="hint"',
        kind: "HTML attribute value",
        text: "For tooltips: light dismiss like auto, but it does not close auto popovers (only other hints).",
        mdn: "/HTML/Reference/Global_attributes/popover",
        caniuse: "mdn-html_global_attributes_popover_hint",
        demos: ["tooltips/hint"],
      },
      {
        term: "popovertarget",
        kind: "HTML attribute of <button>, <input>",
        text: "Id of the popover the button controls. Makes the button the implicit anchor of the popover.",
        mdn: "/HTML/Reference/Elements/button#popovertarget",
        caniuse: "mdn-html_elements_button_popovertarget",
        demos: ["declarative/toggle"],
      },
      {
        term: "popovertargetaction",
        kind: "HTML attribute of <button>, <input>",
        text: "toggle (default), show or hide.",
        mdn: "/HTML/Reference/Elements/button#popovertargetaction",
        caniuse: "mdn-html_elements_button_popovertargetaction",
        demos: ["declarative/actions", "declarative/close-button"],
      },
      {
        term: "light dismiss",
        kind: "behaviour",
        text: "An auto / hint popover closes on a click outside of it and on Esc.",
        mdn: "/API/Popover_API/Using#auto_state_and_light_dismiss",
        demos: ["declarative/toggle"],
      },
      {
        term: "top layer",
        kind: "concept",
        text: "Layer above the whole page where open popovers and modal dialogs are rendered: no z-index, no clipping by overflow of the parents.",
        mdn: "https://developer.mozilla.org/en-US/docs/Glossary/Top_layer",
        demos: ["declarative"],
      },
      {
        term: "nested popovers",
        kind: "behaviour",
        text: "An auto popover inside of another one (in the DOM) or opened by a button inside of it is its child: opening it keeps the parent open, closing the parent closes it.",
        mdn: "/API/Popover_API/Using#nested_popovers",
        demos: ["menu/nested"],
      },
    ],
  },
  {
    title: "Interest invokers (show on hover / focus)",
    terms: [
      {
        term: "interestfor",
        kind: "HTML attribute of <button>, <a>, <area>",
        text: "Shows the target popover on hover, keyboard focus or long press, hides it when the interest is lost. Chrome / Edge 142+, polyfill elsewhere.",
        mdn: "/API/Popover_API/Using_interest_invokers",
        caniuse: "mdn-html_elements_button_interestfor",
        demos: ["hover/interestfor", "anchors/link"],
      },
      {
        term: "interestfor polyfill",
        kind: "script (github.com/mfreed7/interestfor)",
        text: `For the browsers without interestfor. Load it always, where it is native it does nothing. Newest version, no build step: <script type="module" src="https://cdn.jsdelivr.net/npm/interestfor/src/interestfor.min.js"> (no version in the url). With a bundler: npm install interestfor@latest + import "interestfor".`,
        source: "https://github.com/mfreed7/interestfor",
        demos: ["hover/interestfor"],
      },
      {
        term: "interest-delay, interest-delay-start, interest-delay-end",
        kind: "CSS properties",
        text: "How long the hover / focus has to last before the popover shows, and before it hides. The polyfill reads the custom properties --interest-delay-start / -end: set both.",
        mdn: "/CSS/Reference/Properties/interest-delay",
        caniuse: "mdn-css_properties_interest-delay-start",
        demos: ["hover/delays"],
      },
      {
        term: ":interest-source / :interest-target",
        kind: "CSS pseudo-classes",
        text: "The element which has the interest / the popover it is shown for.",
        mdn: "/CSS/Reference/Selectors/:interest-source",
        caniuse: "mdn-css_selectors_interest-source",
        demos: ["tooltips/toolbar"],
      },
      {
        term: "interest / loseinterest",
        kind: "DOM events (InterestEvent)",
        text: "Fired on the target. event.source: the element which got / lost the interest.",
        mdn: "/API/HTMLElement/interest_event",
        caniuse: "mdn-api_htmlelement_interest_event",
        demos: ["methods/interest"],
      },
    ],
  },
  {
    title: "Popover API (JavaScript)",
    terms: [
      {
        term: "showPopover(), hidePopover(), togglePopover()",
        kind: "DOM methods of HTMLElement",
        text: "Open / close from code: a shortcut, a timer, the end of a request.",
        mdn: "/API/HTMLElement/showPopover",
        caniuse: "mdn-api_htmlelement_showpopover",
        demos: ["methods/methods"],
      },
      {
        term: "showPopover({ source })",
        kind: "option of the methods",
        text: "The element the popover belongs to: its implicit anchor, as if it was the button with popovertarget.",
        mdn: "/API/HTMLElement/showPopover#source",
        caniuse: "mdn-api_htmlelement_showpopover_options_source_parameter",
        demos: ["methods/source"],
      },
      {
        term: "beforetoggle",
        kind: "DOM event (ToggleEvent)",
        text: "Before the popover opens / closes. oldState, newState. preventDefault() cancels opening.",
        mdn: "/API/HTMLElement/beforetoggle_event",
        caniuse: "mdn-api_htmlelement_beforetoggle_event",
        demos: ["methods/events", "methods/prevent", "methods/lazy"],
      },
      {
        term: "toggle",
        kind: "DOM event (ToggleEvent)",
        text: "After the popover opened / closed, whatever did it.",
        mdn: "/API/HTMLElement/toggle_event",
        caniuse: "mdn-api_htmlelement_toggle_event",
        demos: ["methods/events"],
      },
      {
        term: "element.popover",
        kind: "DOM property",
        text: 'Reflects the attribute: "auto", "manual", "hint" or null.',
        mdn: "/API/HTMLElement/popover",
        caniuse: "mdn-api_htmlelement_popover",
      },
    ],
  },
  {
    title: "Styling (CSS)",
    terms: [
      {
        term: "::backdrop",
        kind: "CSS pseudo-element",
        text: "A box covering the whole window right under an open popover or modal dialog.",
        mdn: "/CSS/Reference/Selectors/::backdrop",
        caniuse: "mdn-css_selectors_backdrop",
        demos: ["styling/backdrop"],
      },
      {
        term: ":popover-open",
        kind: "CSS pseudo-class",
        text: "Matches a popover while it is shown.",
        mdn: "/CSS/Reference/Selectors/:popover-open",
        caniuse: "mdn-css_selectors_popover-open",
        demos: ["styling/popover-open"],
      },
      {
        term: ":has()",
        kind: "CSS pseudo-class",
        text: "The open state seen from outside: button:has(+ :popover-open).",
        mdn: "/CSS/Reference/Selectors/:has",
        caniuse: "css-has",
        demos: ["styling/popover-open", "menu/menu"],
      },
      {
        term: "@starting-style",
        kind: "CSS at-rule",
        text: "Where the entry transition starts from, for an element which was display: none.",
        mdn: "/CSS/Reference/At-rules/@starting-style",
        caniuse: "mdn-css_at-rules_starting-style",
        demos: ["styling/animation", "toast"],
      },
      {
        term: "transition-behavior: allow-discrete",
        kind: "CSS property",
        text: "Lets display and overlay take part in a transition: the popover stays rendered until the exit ends.",
        mdn: "/CSS/Reference/Properties/transition-behavior",
        caniuse: "mdn-css_properties_transition-behavior",
        demos: ["styling/animation"],
      },
      {
        term: "overlay",
        kind: "CSS property",
        text: "Whether the element is in the top layer. Only to be transitioned, together with display.",
        mdn: "/CSS/Reference/Properties/overlay",
        caniuse: "mdn-css_properties_overlay",
        demos: ["styling/animation"],
      },
    ],
  },
  {
    title: "CSS anchor positioning",
    terms: [
      {
        term: "CSS anchor positioning",
        kind: "CSS module",
        text: "Place an element relative to another one, without JavaScript.",
        mdn: "/CSS/CSS_anchor_positioning",
        caniuse: "css-anchor-positioning",
        demos: ["anchor"],
      },
      {
        term: "implicit anchor",
        kind: "concept",
        text: "The element which opened a popover (button with popovertarget, interestfor, showPopover({ source })) is its anchor, no names needed. popover.css is built on it.",
        mdn: "/CSS/CSS_anchor_positioning/Using#implicit_anchor_association",
        demos: ["anchor/implicit"],
      },
      {
        term: "anchor-name",
        kind: "CSS property",
        text: "Gives an element a name (--something) to be an anchor.",
        mdn: "/CSS/Reference/Properties/anchor-name",
        caniuse: "mdn-css_properties_anchor-name",
        demos: ["anchor/css-only", "anchor/named"],
      },
      {
        term: "position-anchor",
        kind: "CSS property",
        text: "Which anchor a positioned element is placed against: a name, or auto (the implicit anchor).",
        mdn: "/CSS/Reference/Properties/position-anchor",
        caniuse: "mdn-css_properties_position-anchor",
        demos: ["anchor/named", "anchor/implicit"],
      },
      {
        term: "anchor()",
        kind: "CSS function",
        text: "A position of an edge of the anchor, for top / left / right / bottom: top: anchor(bottom).",
        mdn: "/CSS/Reference/Values/anchor",
        caniuse: "css-anchor-positioning",
        demos: ["anchor/implicit"],
      },
      {
        term: "anchor-size()",
        kind: "CSS function",
        text: "A size of the anchor, e.g. a dropdown as wide as its input: min-width: anchor-size(width).",
        mdn: "/CSS/Reference/Values/anchor-size",
        caniuse: "mdn-css_types_anchor-size",
      },
      {
        term: "position-area",
        kind: "CSS property",
        text: "A shorter alternative to anchor(): one of the 9 cells of a grid around the anchor (top center, bottom span-right ...).",
        mdn: "/CSS/Reference/Properties/position-area",
        caniuse: "mdn-css_properties_position-area",
      },
      {
        term: "position-try-fallbacks",
        kind: "CSS property",
        text: "Where to go when the element does not fit: flip-block, flip-inline, a position-area or an @position-try rule.",
        mdn: "/CSS/Reference/Properties/position-try-fallbacks",
        caniuse: "mdn-css_properties_position-try-fallbacks",
        demos: ["positions/playground", "anchor/implicit"],
      },
      {
        term: "@position-try",
        kind: "CSS at-rule",
        text: "A named set of position properties to be used as a fallback.",
        mdn: "/CSS/Reference/At-rules/@position-try",
        caniuse: "mdn-css_at-rules_position-try",
      },
      {
        term: "position-try-order",
        kind: "CSS property",
        text: "Which fallback to prefer: the one with the most space (most-height, most-width ...).",
        mdn: "/CSS/Reference/Properties/position-try-order",
        caniuse: "mdn-css_properties_position-try-order",
      },
      {
        term: "position-visibility",
        kind: "CSS property",
        text: "Hide the positioned element when its anchor is scrolled out of view, or when it overflows.",
        mdn: "/CSS/Reference/Properties/position-visibility",
        caniuse: "mdn-css_properties_position-visibility",
      },
      {
        term: "anchor-scope",
        kind: "CSS property",
        text: "Limits an anchor name to a subtree: repeated components can use the same name.",
        mdn: "/CSS/Reference/Properties/anchor-scope",
        caniuse: "mdn-css_properties_anchor-scope",
        demos: ["anchor/scope"],
      },
    ],
  },
  {
    title: "Related, not a popover",
    terms: [
      {
        term: "<dialog> + showModal()",
        kind: "HTML element, DOM method",
        text: "A real modal: the rest of the page is inert (no clicks, no focus). A popover never is. The <popover-modal> of this project blocks the pointer and Tab with its backdrop, but not assistive technology.",
        mdn: "/HTML/Reference/Elements/dialog",
        caniuse: "dialog",
        demos: ["styling/backdrop", "modal/basic"],
      },
      {
        term: "commandfor / command",
        kind: "HTML attributes of <button>",
        text: "Invoker commands: the generalisation of popovertarget, also for dialogs (show-modal, close) and custom commands.",
        mdn: "/HTML/Reference/Elements/button#commandfor",
        caniuse: "mdn-html_elements_button_commandfor",
      },
      {
        term: "<details> / <summary>",
        kind: "HTML elements",
        text: "Disclosure: shows content in place (pushes the page down), not on top of it.",
        mdn: "/HTML/Reference/Elements/details",
        caniuse: "details",
      },
      {
        term: "inert",
        kind: "HTML global attribute",
        text: "Makes a part of the page unreachable (no clicks, no focus), what showModal() does to the rest of the page.",
        mdn: "/HTML/Reference/Global_attributes/inert",
        caniuse: "mdn-html_global_attributes_inert",
      },
    ],
  },
  {
    title: "This project (the popover skill)",
    terms: [
      {
        term: "popover.css, data-popover",
        kind: "stylesheet, HTML attribute",
        text: "data-popover on a [popover] switches on the positioning by popover.css, next to its anchor, with flipping.",
        demos: ["positions/minimal"],
      },
      {
        term: "position classes (top, right-top, cover-left ...)",
        kind: "CSS classes",
        text: "25 places around / over the anchor. Without a class: top.",
        demos: ["positions/playground"],
      },
      {
        term: "--popover-offset",
        kind: "CSS custom property",
        text: "Distance from the anchor, default 10px.",
        demos: ["positions/offset"],
      },
      {
        term: "gcp-tooltip",
        kind: "CSS class (gcp-css.css)",
        text: "The look of a tooltip on any box: dark gray background, small white text. Only the look, popover.css places it.",
        source: "https://github.com/stopsopa/gcp-css",
        demos: ["tooltips/gcp-tooltip"],
      },
      {
        term: "popover.js",
        kind: "ES module",
        text: "Loaded once, nothing to call: popovertarget on any element (span, td, li), via showPopover({ source }).",
        demos: ["anchors/span-click"],
      },
      {
        term: "data-popover-hover",
        kind: "HTML attribute (popover.js)",
        text: 'Hover mode for popovertarget, on any element: mouse hover and keyboard focus (tabindex="0" on elements not focusable by themselves). Delays: data-popover-hover="show:hide" in ms.',
        demos: [
          "hover/data-popover-hover",
          "anchors/span-hover",
          "tooltips/gcp-tooltip",
          "hover/delays",
        ],
      },
      {
        term: "show(), dismiss(), <popover-toaster>, ToasterContextProvider",
        kind: "ES module toast.js + toast.css, React provider",
        text: "Toasts in the style of the Google Cloud console, API of the Toaster of Blueprint: show(options) returns an instance with update() / dismiss(); keys, intents, actions, six positions; defaults per toast, per toaster (attributes / provider props) and global.",
        demos: ["toast", "toast/toaster"],
      },
      {
        term: "popover-react.d.ts",
        kind: "TypeScript declarations",
        text: "Types of interestfor and popoverTarget (any element) for React.",
        demos: ["hover/interestfor"],
      },
    ],
  },
];

for (const group of glossary) {
  for (const term of group.terms) {
    if (term.mdn) {
      term.mdn = term.mdn.startsWith("https://")
        ? term.mdn
        : `${mdn}${term.mdn}`;
    }
  }
}

export type Pattern = {
  /** the most used name */
  name: string;
  /** other names people use for the same thing */
  aka: string[];
  /** html: what it is */
  text: string;
  /** html: what builds it here, with links */
  how: string;
  /**
   * its own small skills: skills/vanilla/popover-vanilla-<skill>/ and skills/react/popover-react-<skill>/
   * (split from the big one, PLAN.md section 9). None: no such skill
   */
  skill?: string;
  /**
   * instead of `skill`: one skill (plain HTML / JS) which lives in another repository.
   * name: of the skill, url: its directory on GitHub (with the SKILL.md)
   */
  external?: { name: string; url: string };
};

/** canonical names of UI components and where the pieces of these demos fit */
export const patterns: Pattern[] = [
  {
    name: "Tooltip",
    skill: "tooltip",
    aka: ["hint", "infotip", "title tip", "hover text"],
    text: "Short text label of a control, shown on hover and keyboard focus, never interactive content.",
    how: `${to("hover/interestfor", "interestfor")} + ${to("tooltips/hint", 'popover="hint"')} + ${to("positions/minimal", "popover.css")}. One tooltip for many buttons: ${to("tooltips/toolbar", "shared tooltips")}. Dark look, and a tooltip on a button, a link and a span reachable with Tab: ${to("tooltips/gcp-tooltip", "gcp-tooltip")}.`,
  },
  {
    name: "Toggletip",
    skill: "toggletip",
    aka: ["info button", "help bubble", "click tooltip", '"?" icon'],
    text: "A tooltip opened by a press of a small button, typically help text next to a form field.",
    how: `${to("tooltips/click", "popovertarget on the ? button")}, light dismiss closes it.`,
  },
  {
    name: "Popover",
    skill: "popover",
    aka: ["popup", "flyout", "callout", "popup panel", "bubble"],
    text: "Non-modal floating panel next to the element which opened it, may contain anything.",
    how: `${to("declarative/positioned", "popover + popovertarget + popover.css")}, a ${to("declarative/close-button", "close button")} inside.`,
  },
  {
    name: "Hover card",
    skill: "hover-card",
    aka: [
      "preview card",
      "link preview",
      "peek",
      "profile card",
      "rich tooltip",
    ],
    text: "A larger preview shown on hover of a link or name, the user can move into it.",
    how: `${to("anchors/link", "interestfor on <a>")} (the click still navigates), ${to("hover/side-by-side", "content to interact with")}, ${to("hover/delays", "delays")}.`,
  },
  {
    name: "Dropdown menu",
    skill: "dropdown-menu",
    aka: [
      "menu button",
      "action menu",
      "kebab menu (⋮)",
      "overflow menu (⋯)",
      "more actions",
      "split button menu",
    ],
    text: "A button opening a list of actions or links under it.",
    how: `${to("declarative/positioned", "popover + popovertarget")} with class bottom-left; ${to("menu/nested", "a click on a link closes it")}.`,
  },
  {
    name: "Nested menu",
    skill: "nested-menu",
    aka: [
      "cascading menu",
      "submenu",
      "flyout menu",
      "multi-level menu",
      "menubar menu",
      "navigation bar dropdown",
      "mega menu",
    ],
    text: "Menu items opening further menus on the side.",
    how: `${to("menu/nested", "auto popovers nested in the DOM")}, opened on press and hover; ${to("menu/menu", "any depth with popover.js")}; ${to("menu/menubar", "opening to the right or to the left, arrows on that side")}.`,
  },
  {
    name: "Hamburger menu",
    skill: "hamburger-menu",
    aka: [
      "burger menu",
      "navigation menu",
      "mobile nav",
      "off-canvas menu (when it slides in)",
    ],
    text: "A ☰ button opening the navigation of the site.",
    how: `${to("menu/menu", "burger menu")}: the ☰ turns into × with ${to("styling/popover-open", ":has(+ :popover-open)")}.`,
  },
  {
    name: "Context menu",
    skill: "context-menu",
    aka: ["right-click menu", "popup menu"],
    text: "A menu of actions for the element under the mouse.",
    how: `${to("methods/source", "showPopover({ source })")} from a contextmenu handler, a ${to("menu/nested", "menu")} inside.`,
  },
  {
    name: "Toast",
    skill: "toast",
    aka: ["snackbar", "notification", "flash message", "growl", "notice"],
    text: "A short message about the result of an action, in a corner, closes by itself.",
    how: `${to("toast/basic", "show({ message, intent })")}, ${to("toast/content", "your own buttons and actions")}, ${to("toast/instance", "update() and dismiss()")} for long tasks, ${to("toast/placement", "position and timeout")}, ${to("toast/toaster", "defaults of a toaster / provider")}, ${to("toast/theme", "themes and colors")}.`,
  },
  {
    name: "Modal dialog",
    skill: "modal-dialog",
    aka: ["modal", "lightbox", "overlay dialog", "confirm dialog"],
    text: "A window over the page which blocks it until answered or closed.",
    how: `${to("modal/basic", "&lt;popover-modal&gt; / &lt;Modal&gt;")}: ${to("modal/backdrop", "blocking backdrop, click outside")}, ${to("modal/width", "width")}, ${to("modal/scroll", "scrolling content")}, ${to("modal/animation", "animations")}, ${to("modal/buttons", "any buttons, left or right")}, ${to("modal/header", "header")}, ${to("modal/events", "methods and events")}, ${to("modal/styling", "look")}, ${to("modal/stack", "modal over a modal")}. A plain popover only looks like one: ${to("styling/backdrop", "::backdrop")} dims the page, but it stays usable.`,
  },
  {
    name: "Non-modal dialog",
    skill: "non-modal-dialog",
    aka: [
      "panel",
      "inspector",
      "floating window",
      "side sheet",
      "drawer (non-modal)",
    ],
    text: "Stays open while the user works with the rest of the page.",
    how: `${to("declarative/manual", 'popover="manual"')}, closed ${to("declarative/open-only", "only from inside")}. With a header, footer and scrolling content: ${to("modal/backdrop", '&lt;popover-modal backdrop="false"&gt;')}.`,
  },
  {
    name: "Popconfirm",
    skill: "popconfirm",
    aka: ["inline confirmation", "are you sure? popover", "confirm popover"],
    text: "A small question next to a destructive button: yes / no.",
    how: `${to("declarative/close-button", "popover with buttons inside")}, positioned with ${to("positions/minimal", "popover.css")}.`,
  },
  {
    name: "Combobox list",
    skill: "combobox-list",
    aka: [
      "autocomplete",
      "typeahead",
      "suggestions",
      "custom select",
      "listbox",
    ],
    text: "A list of options under a text field, filtered while typing.",
    how: `${to("anchor/named", "anchored to the input by name")}, ${to("methods/methods", "showPopover()")} on input, ${to("methods/lazy", "loaded when it opens")}.`,
  },
  {
    name: "Picker",
    skill: "picker",
    aka: ["date picker", "color picker", "emoji picker", "popover picker"],
    text: "A widget opened next to a field to choose a value.",
    how: `${to("anchor/named", "named anchor to the field")}, ${to("declarative/positioned", "popovertarget")} on its button.`,
  },
  {
    name: "Coach mark",
    skill: "coach-mark",
    aka: [
      "onboarding tour",
      "product tour",
      "spotlight",
      "teaching bubble",
      "feature callout",
    ],
    text: "A bubble pointing at a part of the UI to explain it, step by step.",
    how: `${to("methods/source", "showPopover({ source })")} of a ${to("declarative/manual", 'popover="manual"')}, ${to("styling/backdrop", "::backdrop")} to focus the attention.`,
  },
  {
    name: "Floating toolbar",
    skill: "floating-toolbar",
    aka: [
      "formatting toolbar",
      "selection toolbar",
      "inline toolbar",
      "bubble menu",
    ],
    text: "A row of buttons, each with its tooltip.",
    how: `${to("tooltips/toolbar", "toolbar with shared tooltips")}; the toolbar itself next to an element: ${to("methods/source", "{ source }")}.`,
  },
  {
    name: "Badge / anchored label",
    skill: "badge-anchored-label",
    aka: ["annotation", "marker", "callout label", "pin"],
    text: "A label attached to an element, which moves with it.",
    how: `${to("anchor/css-only", "anchor positioning without a popover")}; in repeated rows: ${to("anchor/scope", "anchor-scope")}.`,
  },
  {
    name: "Link popup",
    external: {
      name: "link-popup",
      url: "https://github.com/stopsopa/link-popup/tree/main/skills/link-popup",
    },
    aka: ["url popup", "link actions", "copy link bubble", "copy / open link"],
    text: "A small &quot;Copy | Open link&quot; bubble above a url when it is pressed, also a url which is only text: in a paragraph, &lt;pre&gt;, a code editor.",
    how: `Its own web component, &lt;link-popup&gt;, in <a href="https://github.com/stopsopa/link-popup" target="_blank">its own repository</a> (<a href="https://stopsopa.github.io/link-popup/" target="_blank">demo</a>): a ${to("declarative/manual", 'popover="manual"')} opened with ${to("methods/methods", "showPopover()")}, placed in JS at the pressed url.`,
  },
];

export type UseCase = {
  title: string;
  /** html: the imagined situation */
  situation: string;
  /** html: the solution, links to the demos */
  solution: string;
};

export const useCases: UseCase[] = [
  {
    title: "Icon buttons of a toolbar need labels",
    situation:
      "A text editor has B / I / U buttons with icons only. Users need to know what each does, also with the keyboard.",
    solution: `Put ${to("hover/interestfor", "interestfor", true)} on every button and make the tooltips ${to("tooltips/hint", 'popover="hint"')} so they don't close open menus. Buttons with the same action share one tooltip: ${to("tooltips/toolbar", "toolbar example", true)}. Place them with ${to("positions/minimal", "popover.css")} (class bottom).`,
  },
  {
    title: "Tooltips should look like tooltips: dark box, white text",
    situation:
      "A popover is a plain white box with a border by default. Tooltips of the whole application should have one look without writing CSS for each.",
    solution: `Class gcp-tooltip of gcp-css.css on the tooltip, next to the position class: ${to("tooltips/gcp-tooltip", 'class="bottom gcp-tooltip"', true)}. It is only the look, so it works with every way of showing a tooltip: ${to("tooltips/toolbar", "hover")}, ${to("tooltips/click", "press")}, ${to("tooltips/hint", 'popover="hint"')}.`,
  },
  {
    title: "Help next to a form field",
    situation:
      "A password field needs its rules on demand, also on touch screens where hover does not exist.",
    solution: `A "?" button with ${to("tooltips/click", "popovertarget", true)}: press to open, click outside or Esc to close. Class right puts it next to the button.`,
  },
  {
    title: "Tooltip on something which is not a button",
    situation:
      "An abbreviation in text, a table cell or an icon in a &lt;span&gt; should show an explanation on hover, and for keyboard users on focus.",
    solution: `Native attributes don't work on a span. Load ${to("anchors/span-hover", "popover.js", true)} and write popovertarget + data-popover-hover, plus tabindex="0" so Tab reaches it and the tooltip shows on focus: ${to("tooltips/gcp-tooltip", "button, link and span in one row", true)}. For a press instead: ${to("anchors/span-click", "span / td in press mode", true)}. Comparison of both ways: ${to("hover", "Show on hover")}.`,
  },
  {
    title: "Preview of a link",
    situation:
      "Links to user profiles or articles should show a small card on hover, but still navigate on click.",
    solution: `${to("anchors/link", "interestfor on the <a>", true)} with a popover="hint". Add ${to("hover/delays", "interest-delay")} so a passing mouse does not open it.`,
  },
  {
    title: '"More actions" button',
    situation:
      "A row of a table has a ⋯ button with Edit / Duplicate / Delete.",
    solution: `${to("declarative/positioned", "popover + popovertarget + popover.css", true)} with class bottom-left. Close it when a link inside is clicked: see the script in ${to("menu/nested", "nested popovers", true)}. One menu for all rows: open it with ${to("methods/source", "showPopover({ source })", true)} from the pressed button.`,
  },
  {
    title: "Main menu bar of a site",
    situation:
      "A horizontal navigation above the hero section: Products, Solutions, Docs open dropdowns, their rows open further levels on the side.",
    solution: `${to("menu/menubar", "menu bar", true)}: each top item is a button with popovertarget + interestfor (press, hover, focus) followed by its dropdown (class bottom-left); rows of the dropdown are &lt;li popovertarget data-popover-hover&gt; with the next level inside (right-top or left-top, any depth). The last item opens to the left: bottom-right + left-top.`,
  },
  {
    title: "Site navigation with submenus",
    situation: "A ☰ menu on mobile, with sections that open further levels.",
    solution: `${to("menu/menu", "burger menu, any depth", true)}: every level is an auto popover inside of its row, rows are &lt;li popovertarget&gt; (popover.js). Two levels with only buttons, no library: ${to("menu/nested", "nested popovers", true)}.`,
  },
  {
    title: "Feedback after saving",
    situation:
      '"Saved", "Upload failed" in a corner of the screen, gone after a few seconds, above dialogs and menus.',
    solution: `${to("toast/basic", "show({ message, intent })", true)}; in React ${to("toast/basic", "ToasterContextProvider once in main.tsx and useToaster()", true)}. With an Undo button: ${to("toast/content", "action", true)}. A message which waits for the end of a task: ${to("toast/instance", "timeout: 0, update() and dismiss()", true)}. Corner and duration of one toast: ${to("toast/placement", "position, timeout", true)}; for the whole app: ${to("toast/toaster", "props of the provider / attributes of <popover-toaster>", true)}. Light by default; dark, auto, tinted, accent, brand or your own colors: ${to("toast/theme", "theme, colors", true)}.`,
  },
  {
    title: "A notification the user can act on",
    situation:
      '"Your session expires in 5 minutes" with Extend / Sign out buttons, or "Deleted" with Undo.',
    solution: `Put your own markup with buttons into the toast: ${to("toast/content", "message as a DOM node or a React node", true)}, or use ${to("toast/content", "action", true)} for text buttons. Keep it until answered with timeout: 0 and change it in place with ${to("toast/instance", "update()", true)}.`,
  },
  {
    title: "Confirm before deleting",
    situation:
      '"Delete the file?" with Cancel / Delete in the middle of the screen, the page behind blocked until answered.',
    solution: `${to("modal/basic", "&lt;popover-modal&gt; opened by a popovertarget button; in React &lt;Modal open onClose&gt;", true)}. Buttons of your own in the footer, on the side you want: ${to("modal/buttons", "footer, buttons", true)}. A click outside should cancel: ${to("modal/backdrop", "light-dismiss", true)}. Asked from inside of another modal: ${to("modal/stack", "modal over a modal", true)}.`,
  },
  {
    title: "A form in a modal which must not lose data",
    situation:
      "An edit form in a modal: Esc or × with unsaved changes should ask first, Save should close it.",
    solution: `${to("modal/events", "the close event: reason + preventDefault(); in React onClose(reason)", true)}. Long forms scroll inside, header and buttons stay visible: ${to("modal/scroll", "scrolling content", true)}. Wider or narrower: ${to("modal/width", "width", true)}.`,
  },
  {
    title: "Modals in the look of the application",
    situation:
      "Every modal should have the colors, corners and animation of the design system, and the css of the page should not break it.",
    solution: `${to("modal/styling", "--modal-* custom properties and ::part()", true)}: the structure is in a shadow DOM, nothing leaks in or out. Entry and exit: ${to("modal/animation", "animation", true)}. Title with an icon, no ×: ${to("modal/header", "header", true)}.`,
  },
  {
    title: "A panel which stays open",
    situation:
      "Filters or a chat window: open while the user works with the page, closed only by its own button.",
    solution: `${to("declarative/manual", 'popover="manual"', true)}: no light dismiss, no Esc, others can be open too. Only the inner button closes it: ${to("declarative/open-only", 'popovertargetaction="show"', true)}. A ready window with a title, × and scrolling content over a usable page: ${to("modal/backdrop", '&lt;popover-modal backdrop="false"&gt;', true)}.`,
  },
  {
    title: "Only one popover open at a time",
    situation:
      "Several info buttons on a page, opening one should close the previous one.",
    solution: `That is the default: ${to("declarative/auto", 'popover (= "auto")', true)}. Tooltips which should not close them: ${to("tooltips/hint", 'popover="hint"', true)}.`,
  },
  {
    title: "Focus the attention on one popover",
    situation: "A first-run hint (coach mark) should dim the rest of the page.",
    solution: `${to("styling/backdrop", "::backdrop", true)} dims the page. It is not modal: for a modal see ${to("modal/basic", "&lt;popover-modal&gt;")}. Point it at any element with ${to("methods/source", "showPopover({ source })", true)}.`,
  },
  {
    title: "Animated open and close",
    situation:
      "The popover should fade / scale in and out instead of appearing at once.",
    solution: `${to("styling/animation", "@starting-style + transition of display and overlay with allow-discrete", true)}. Layout only while open: ${to("styling/popover-open", ":popover-open", true)}.`,
  },
  {
    title: "Open from code",
    situation:
      "A keyboard shortcut, the end of a request or a timer should open the popover.",
    solution: `${to("methods/methods", "showPopover(), hidePopover(), togglePopover()", true)}. To have it positioned by popover.css pass the anchor: ${to("methods/source", "{ source }", true)}.`,
  },
  {
    title: "Content loaded when it opens",
    situation:
      "Details of an item are fetched only when the user asks for them.",
    solution: `Fill the popover in ${to("methods/lazy", "beforetoggle", true)}: it runs before the popover is rendered.`,
  },
  {
    title: "Don't open until a condition is met",
    situation:
      'The "Continue" popover may open only when the terms are accepted.',
    solution: `${to("methods/prevent", "event.preventDefault() in beforetoggle", true)}: only opening can be cancelled.`,
  },
  {
    title: "Keep a button in sync with its popover",
    situation:
      'The label should say "Close" while open, whatever closed it (Esc, click outside).',
    solution: `${to("methods/events", "toggle event", true)} with newState. Style only: ${to("styling/popover-open", "button:has(+ :popover-open)", true)}.`,
  },
  {
    title: "Suggestions under a text field",
    situation:
      "An autocomplete list should stick to the input, but it is opened by typing, not by a button.",
    solution: `Anchor it to the input by name: ${to("anchor/named", "anchor-name + position-anchor", true)}, keep the class of popover.css. Open with ${to("methods/methods", "showPopover()", true)}, load the items in ${to("methods/lazy", "beforetoggle", true)}.`,
  },
  {
    title: "Labels attached to elements, no popover",
    situation:
      "A badge which follows an element (e.g. while dragging), or one label per row of a list.",
    solution: `${to("anchor/css-only", "anchor positioning alone", true)}; in repeated rows give every row its own scope: ${to("anchor/scope", "anchor-scope", true)}.`,
  },
  {
    title: "Popover near the edge of the window",
    situation:
      "The preferred side has no room on small screens or for anchors near the edge.",
    solution: `popover.css flips it automatically (position-try-fallbacks): try it in ${to("positions/playground", "the grid")} by dragging the boxes to the edges. Distance from the anchor: ${to("positions/offset", "--popover-offset", true)}.`,
  },
  {
    title: "Hover with no accidental openings",
    situation:
      "Moving the mouse across a toolbar should not flash every tooltip, and moving into the popover should not close it.",
    solution: `${to("hover/delays", "delays", true)} (interest-delay-start / -end, or data-popover-hover="show:hide"). Moving into the popover keeps it open in both: ${to("hover/side-by-side", "side by side", true)}. After the first tooltip the neighbours open at once: ${to("tooltips/toolbar", "toolbar", true)}.`,
  },
  {
    title: "React project",
    situation: "The same in a React + TypeScript application.",
    solution: `Every example has its React flavour (the link "the same in React" on the demo page). Import popover.css / popover.js once in main.tsx and copy popover-react.d.ts for the types of interestfor: ${to("hover/interestfor", "example", true)}.`,
  },
];
