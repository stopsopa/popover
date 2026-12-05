// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";

export default function Example() {
  return (
    <>
      <style>{`
        #my-field {
          anchor-name: --my-field;
        }
        /* overrides the implicit anchor (the button) */
        #my-popover {
          position-anchor: --my-field;
        }
      `}</style>

      <input id="my-field" />
      <button popoverTarget="my-popover">Toggle</button>

      <div id="my-popover" popover="auto" data-popover className="bottom-left">
        anchored to the input
      </div>
    </>
  );
}
