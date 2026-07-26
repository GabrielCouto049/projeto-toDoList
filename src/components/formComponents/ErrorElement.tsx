import type { FieldError } from "../../types/errorTypes";

interface ErrorElementProps {
  messages: FieldError[];
}

export default function ErrorElement({
  messages,
}: ErrorElementProps): React.JSX.Element {
  return (
    <div className="mt-1 text-sm text-red-500">
      {messages.map((item) => (
        <p key={item.type}>{item.message || "Something went wrong"}</p>
      ))}
    </div>
  );
}