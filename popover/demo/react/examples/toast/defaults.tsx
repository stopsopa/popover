import { useState } from "react";

import toast from "../../../../skills/popover-api/toast.ts";
import "../../../../skills/popover-api/toast.css";

export default function Defaults() {
  const [timeout, setTimeout] = useState(toast.defaults.timeout);

  return (
    <>
      <label>
        toast.defaults.timeout{" "}
        <input
          type="number"
          id="toa-timeout"
          value={timeout}
          step="500"
          min="0"
          onChange={(e) => {
            toast.defaults.timeout = Number(e.target.value);
            setTimeout(toast.defaults.timeout);
          }}
        />
      </label>
      <button id="toa-default" onClick={() => toast(`closes after ${toast.defaults.timeout} ms`)}>
        toast()
      </button>
    </>
  );
}
