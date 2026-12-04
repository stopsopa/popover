import Draggable from "../../Draggable.tsx";

export default function CssOnly() {
  return (
    <>
      <style>{`
        #anc-ship {
          anchor-name: --anc-ship;
        }
        #anc-flag {
          position: absolute;
          position-anchor: --anc-ship;
          left: calc(anchor(right) + 8px);
          top: anchor(top);
          background: gold;
          padding: 2px 8px;
        }
      `}</style>

      <Draggable name="ship" style={{ left: 30, top: 40 }}>
        <span id="anc-ship" data-drag-handle>
          ⚓ drag me
        </span>
      </Draggable>

      <div id="anc-flag">no popover, only CSS</div>
    </>
  );
}
