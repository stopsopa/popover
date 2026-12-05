import "../../../../skills/popover-api/popover.css";
import "interestfor"; // polyfill (npm install interestfor@latest), where interestfor is native it does nothing

export default function Interestfor() {
  return (
    <>
      <button interestfor="hov-native">hover or focus me</button>

      <div
        id="hov-native"
        popover="auto"
        data-popover
        contentEditable="plaintext-only"
        suppressContentEditableWarning
      >
        shown by interestfor
      </div>
    </>
  );
}
