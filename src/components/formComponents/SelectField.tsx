import type { Category } from "../../types/taskTypes";

type Props = {
  id: string,
  label: string;
  value: Category;
  options: readonly Category[];
  onChange: (value: Category) => void;
};

export default function SelectField({ id, label, value, options, onChange }: Props) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-primary-700 dark:text-primary-300">
        {label}
      </label>

      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as Category)}
        className="
          w-full rounded-xl border
          border-primary-200 dark:border-primary-700
          bg-white dark:bg-primary-900
          px-4 py-3
          text-primary-900 dark:text-primary-100
          outline-none transition
          focus:border-primary-500
          focus:ring-2 focus:ring-primary-500/20
        "
      >
        {options.map((option) => (
          <option
            key={option}
            className="bg-white text-primary-900 dark:bg-primary-900 dark:text-primary-100"
          >
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}