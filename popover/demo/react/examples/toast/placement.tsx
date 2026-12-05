import { useState } from "react";

import { useToaster } from "../../../../skills/popover-api/ToasterContextProvider.tsx"; // the provider wraps the whole page: demo/react/main.tsx
import { positions } from "../../../../skills/popover-api/toast.js";
import type { Position } from "../../../../skills/popover-api/toast.js";

export default function Placement() {
  const { show } = useToaster();
  const [position, setPosition] = useState<Position>("top-right");
  const [timeout, setTimeout] = useState(5000);

  return (
    <>
      <div className="gcp-css toa-controls">
        {positions.map((p) => (
          <div className="radio-wrapper" key={p}>
            <input
              type="radio"
              name="toa-pos"
              id={`toa-pos-${p}`}
              value={p}
              checked={p === position}
              onChange={() => setPosition(p)}
            />
            <label htmlFor={`toa-pos-${p}`}>{p}</label>
          </div>
        ))}
        <div className="input-wrapper">
          <input
            type="number"
            id="toa-timeout"
            value={timeout}
            step={1000}
            min={0}
            placeholder=" "
            onChange={(e) => setTimeout(Number(e.target.value))}
          />
          <label htmlFor="toa-timeout">timeout (ms, 0: never)</label>
        </div>
      </div>
      {/* per toast: position and timeout win over the props of the provider */}
      <button
        onClick={() =>
          show({
            message: `${position}, ${timeout ? `${timeout} ms` : "until dismissed"}`,
            position,
            timeout,
          })
        }
      >
        show()
      </button>
    </>
  );
}
