import toast from "../../../../skills/popover-api/toast.ts";
import "../../../../skills/popover-api/toast.css";

const types = ["info", "success", "warning", "error"] as const;

export default function Basic() {
  return (
    <>
      {types.map((type) => (
        <button key={type} data-toast={type} onClick={() => toast(`This is <b>${type}</b>`, { type })}>
          {type}
        </button>
      ))}
    </>
  );
}
