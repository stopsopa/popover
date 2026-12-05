import { useEffect, useRef } from "react";

// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";
// TypeScript: copy popover-react.d.ts from the skill too, it adds interestfor and popoverTarget (any element) to the types of React
// interestfor polyfill (https://github.com/mfreed7/interestfor), once per application (main.tsx).
// Always import it: where interestfor is native (Chrome / Edge 142+) it does nothing.
// npm install interestfor@latest  (the same command updates it to the newest version)
import "interestfor";

type InterestEvent = Event & { source: Element };

export default function Example() {
  const popover = useRef<HTMLDivElement>(null);

  // fired on the target, e.source: the element which got the interest. React has no props for them yet
  useEffect(() => {
    const element = popover.current!;
    const interest = (e: Event) =>
      console.log("interest", (e as InterestEvent).source);
    const loseinterest = (e: Event) =>
      console.log("loseinterest", (e as InterestEvent).source);
    element.addEventListener("interest", interest);
    element.addEventListener("loseinterest", loseinterest);
    return () => {
      element.removeEventListener("interest", interest);
      element.removeEventListener("loseinterest", loseinterest);
    };
  }, []);

  return (
    <>
      <button interestfor="my-popover">first</button>
      <button interestfor="my-popover">second</button>

      <div ref={popover} id="my-popover" popover="hint" data-popover>
        the target
      </div>
    </>
  );
}
