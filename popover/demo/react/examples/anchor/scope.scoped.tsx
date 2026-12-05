export default function ScopeScoped() {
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
        /* the name is visible only inside of its row */
        .anc-row {
          anchor-scope: --anc-row;
        }
      `}</style>

      {[1, 2, 3].map((n) => (
        <p className="anc-row" key={n}>
          <span>⚓ anchor {n}</span> <em>positioned {n}</em>
        </p>
      ))}
    </>
  );
}
