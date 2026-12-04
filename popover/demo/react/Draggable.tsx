import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

import { dragBox } from "../bindDrag.ts";

/**
 * Only for the demo pages: a position: absolute box which can be dragged (drag.js)
 * by the element with data-drag-handle inside of it.
 */
export default function Draggable({ style, children }: { style?: CSSProperties; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => dragBox(ref.current!), []);

  return (
    <div ref={ref} className="dragbox" style={style}>
      {children}
    </div>
  );
}
