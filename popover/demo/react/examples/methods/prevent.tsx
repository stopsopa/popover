import { useState } from "react";

import "../../../../skills/popover-api/popover.css";

export default function Prevent() {
  const [agree, setAgree] = useState(false);

  return (
    <>
      <label>
        <input
          type="checkbox"
          id="met-agree"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
        />{" "}
        I agree
      </label>
      <button popoverTarget="met-prev">Toggle the popover</button>

      <div
        id="met-prev"
        popover="auto"
        data-popover
        className="right"
        onBeforeToggle={(e) => {
          if (e.newState === "open" && !agree) {
            e.preventDefault();
          }
        }}
      >
        Thank you for agreeing
      </div>
    </>
  );
}
