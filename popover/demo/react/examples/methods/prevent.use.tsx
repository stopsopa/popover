import { useState } from "react";

// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";

export default function Example() {
  const [agree, setAgree] = useState(false);

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
        />{" "}
        I agree
      </label>
      <button popoverTarget="my-popover">Toggle the popover</button>

      {/* only opening can be cancelled */}
      <div
        id="my-popover"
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
