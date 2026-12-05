import "../../../../skills/popover-api/popover.css";

export default function Link() {
  return (
    <>
      Read about the{" "}
      <a href="https://developer.mozilla.org/en-US/docs/Web/API/Popover_API" target="_blank" interestfor="anc-link">
        Popover API
      </a>{" "}
      on MDN.
      <div id="anc-link" popover="hint" data-popover className="bottom-left">
        <strong>developer.mozilla.org</strong>
        <br />
        Popover API: a standard way to show content on top of the page
      </div>
    </>
  );
}
