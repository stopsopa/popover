import type { DetailedHTMLProps, HTMLAttributes } from "react";

// interestfor, popoverTarget on any element: skills/popover-api/popover-react.d.ts (delivered with the skill)

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      // web component loaded in the html of each page
      "ace-editor": DetailedHTMLProps<
        HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        readonly?: string;
        value?: string;
      };
    }
  }
}
