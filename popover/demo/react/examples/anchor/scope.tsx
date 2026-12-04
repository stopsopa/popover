export default function Scope() {
  return (
    <>
      <style>{`
        .anc-row > span {
          anchor-name: --anc-row;
        }
        .anc-row > em {
          position: absolute;
          position-anchor: --anc-row;
          left: calc(anchor(right) + 8px);
          top: anchor(top);
          background: orange;
          padding: 0 6px;
        }
        /* the checkbox switches the scoping on */
        #anc-rows:has(#anc-scope:checked) .anc-row {
          anchor-scope: --anc-row;
        }
      `}</style>

      <div id="anc-rows">
        <label>
          <input type="checkbox" id="anc-scope" /> anchor-scope: --anc-row
        </label>
        {[1, 2, 3].map((n) => (
          <p className="anc-row" key={n}>
            <span>⚓ anchor {n}</span> <em>positioned {n}</em>
          </p>
        ))}
      </div>
    </>
  );
}
