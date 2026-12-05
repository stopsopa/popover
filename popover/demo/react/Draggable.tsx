import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

import { dragBox } from "../bindDrag.ts";

/**
 * Only for the demo pages: a position: absolute box which can be dragged (drag.ts)
 * by the element with data-drag-handle inside of it. Its position is kept in the url under the name.
 */
type Props = {
  /** unique on the page, the same as data-drag="name" in the native JS flavour */
  name: string;
  style?: CSSProperties;
  children: ReactNode;
};

export default function Draggable({ name, style, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => dragBox(ref.current!), []);

  return (
    <div ref={ref} className="dragbox" data-drag={name} style={style}>
      {children}
    </div>
  );
}
