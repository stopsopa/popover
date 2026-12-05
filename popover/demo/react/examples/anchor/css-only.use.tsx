// nothing to import: CSS anchor positioning, no popover involved

export default function Example() {
  return (
    <>
      <style>{`
        #my-anchor {
          anchor-name: --my-anchor;
        }
        #my-label {
          position: absolute;
          position-anchor: --my-anchor;
          left: calc(anchor(right) + 8px);
          top: anchor(top);
        }
      `}</style>

      <span id="my-anchor">anchor</span>

      <div id="my-label">placed on the right of the anchor</div>
    </>
  );
}
