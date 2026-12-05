// nothing to import: CSS only

function Row({ n }: { n: number }) {
  return (
    <p className="row">
      <span>anchor {n}</span> <em>label {n}</em>
    </p>
  );
}

export default function Example() {
  return (
    <>
      <style>{`
        /* every row: the same anchor name, visible only inside of its row */
        .row {
          anchor-scope: --row;
        }
        .row > span {
          anchor-name: --row;
        }
        .row > em {
          position: absolute;
          position-anchor: --row;
          left: calc(anchor(right) + 8px);
          top: anchor(top);
        }
      `}</style>

      <Row n={1} />
      <Row n={2} />
    </>
  );
}
