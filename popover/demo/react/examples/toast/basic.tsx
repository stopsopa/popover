import { useToaster } from "../../../../skills/popover-api/ToasterContextProvider.tsx"; // the provider wraps the whole page: demo/react/main.tsx
import type { Intent } from "../../../../skills/popover-api/ToasterContextProvider.tsx";

const intents: Intent[] = ["none", "primary", "success", "warning", "danger"];

export default function Basic() {
  const { show } = useToaster();

  return (
    <>
      {intents.map((intent) => (
        <button
          key={intent}
          onClick={() => show({ message: `Intent: ${intent}`, intent })}
        >
          {intent}
        </button>
      ))}
      <button
        onClick={() =>
          show({
            message:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut eu arcu tempus, aliquam neque vitae, tempus lacus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.",
            intent: "primary",
          })
        }
      >
        a long message
      </button>
    </>
  );
}
