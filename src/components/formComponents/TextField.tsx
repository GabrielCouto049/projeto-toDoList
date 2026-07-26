type TextFieldProps = {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
};

export default function TextField({
  id,
  label,
  value,
  placeholder,
  onChange,
}: TextFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-primary-700 dark:text-primary-300"
      >
        {label}
      </label>

      <input
        id={id}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full inputClass
        "
      />
    </div>
  );
}