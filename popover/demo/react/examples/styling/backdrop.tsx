export default function Backdrop() {
  return (
    <>
      <style>{`
        #sty-backdrop::backdrop {
          background: rgb(0 0 0 / 0.4);
          backdrop-filter: blur(3px);
        }
      `}</style>

      <button popoverTarget="sty-backdrop">Toggle the popover</button>

      <div id="sty-backdrop" popover="auto">
        The page behind is dimmed and blurred
      </div>
    </>
  );
}
