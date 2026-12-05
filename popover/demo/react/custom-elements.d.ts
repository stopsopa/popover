/* eslint-disable @typescript-eslint/no-unused-vars -- module augmentation: the names have to match the ones of React */
import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  // attributes which React passes to the DOM, but its types don't know (yet)
  interface HTMLAttributes<T> {
    /** interest invokers: https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using_interest_invokers */
    interestfor?: string;
    /** natively only on <button> / <input>. With skills/popover-api/popover.ts on any element */
    popoverTarget?: string;
    popoverTargetAction?: "hide" | "show" | "toggle";
  }

  namespace JSX {
    interface IntrinsicElements {
      // web component loaded in the html of each page
      "ace-editor": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        readonly?: string;
        value?: string;
      };
    }
  }
}
