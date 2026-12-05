import "../../../../skills/popover-api/popover.css";

export default function Named() {
  return (
    <>
      <style>{`
        #anc-field {
          anchor-name: --anc-field;
        }
        #anc-named {
          position-anchor: --anc-field;
        }
      `}</style>

      <input id="anc-field" placeholder="the popover sticks to me" />
      <button popoverTarget="anc-named">Toggle (I am not the anchor)</button>

      <div id="anc-named" popover="auto" data-popover className="bottom-left">
        anchored to the input, by name
      </div>
    </>
  );
}
