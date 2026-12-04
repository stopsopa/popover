import "../../../../lib/popover.css";

export default function Interestfor() {
  return (
    <>
      <button interestfor="hov-native">hover or focus me</button>

      <div id="hov-native" popover="auto" data-popover>
        shown by interestfor
      </div>
    </>
  );
}
