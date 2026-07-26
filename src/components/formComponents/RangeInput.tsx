import type { Priority } from "../../types/taskTypes";

type Props = {
  id: string;
  label: string;
  value: Priority;
  onChange: (value: Priority) => void;
};

export default function RangeInput({ id, label, value, onChange }: Props) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-primary-700 dark:text-primary-300"
      >
        {label} ({value})
      </label>

      <input
        id={id}
        type="range"
        min={1}
        max={5}
        value={value}
        list="markers"
        className="
          w-full
          accent-accent-600
          cursor-pointer
        "
        onChange={(e) => onChange(Number(e.target.value) as Priority)}
      />

      <datalist id="markers">
        <option value="1" />
        <option value="2" />
        <option value="3" />
        <option value="4" />
        <option value="5" />
      </datalist>
    </div>
  );
}
