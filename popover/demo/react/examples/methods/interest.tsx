import { useEffect, useRef, useState } from "react";
import "interestfor"; // polyfill (npm install interestfor@latest), where interestfor is native it does nothing

import "../../../../skills/popover-api/popover.css";

// not in the types of TypeScript yet
type InterestEvent = Event & { source: Element };

export default function Interest() {
  const popover = useRef<HTMLDivElement>(null);
  const [log, setLog] = useState<string[]>([]);

  // React has no onInterest / onLoseInterest: plain listeners
  useEffect(() => {
    const element = popover.current!;

    function listener(e: Event) {
      const line = `${e.type.padEnd(12)}  source: ${(e as InterestEvent).source.textContent}`;
      setLog((log) => [line, ...log]);
    }

    element.addEventListener("interest", listener);
    element.addEventListener("loseinterest", listener);
    return () => {
      element.removeEventListener("interest", listener);
      element.removeEventListener("loseinterest", listener);
    };
  }, []);

  return (
    <>
      <button interestfor="met-int">first</button>
      <button interestfor="met-int">second</button>

      <div ref={popover} id="met-int" popover="hint" data-popover>
        the target
      </div>

      <pre className="log">{log.join("\n")}</pre>
    </>
  );
}
