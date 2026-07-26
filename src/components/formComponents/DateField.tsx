import { Calendar } from "lucide-react";
import { CalendarComponent } from "../ui/calendar";

type DateValue = {
  day: string;
  month: string;
  year: string;
};

type Props = {
  id: string;
  label: string;
  value: DateValue;

  onChange: (field: keyof DateValue, value: string) => void;

  calendarOpen: boolean;
  calendarSelected?: Date;

  onToggleCalendar: () => void;
  onCalendarChange: (date: Date | undefined) => void;
};

export default function DateField({
  id,
  label,
  value,
  onChange,
  calendarOpen,
  calendarSelected,
  onToggleCalendar,
  onCalendarChange,
}: Props): React.JSX.Element {
  const handleChange =
    (field: keyof DateValue) => (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(field, e.target.value.replace(/\D/g, ""));
    };

  const handleCalendarSelect = (date: Date | undefined) => {
    onCalendarChange(date);

    if (!date) return;

    onChange("day", String(date.getDate()).padStart(2, "0"));
    onChange("month", String(date.getMonth() + 1).padStart(2, "0"));
    onChange("year", String(date.getFullYear()));
  };

  return (
    <div className="relative flex flex-col gap-4">
      <div>
        <label htmlFor={id} className="mb-2 block text-sm font-medium text-primary-700 dark:text-primary-300">
          {label}
        </label>
        
        <div className="flex items-center gap-1.5 sm:gap-2">
          <input
            id={id}
            value={value.day}
            onChange={handleChange("day")}
            type="text"
            inputMode="numeric"
            maxLength={2}
            placeholder="DD"
            className="w-14 text-center inputClass"
          />

          <input
            value={value.month}
            onChange={handleChange("month")}
            type="text"
            inputMode="numeric"
            maxLength={2}
            placeholder="MM"
            className="w-14 text-center inputClass"
          />

          <input
            value={value.year}
            onChange={handleChange("year")}
            type="text"
            inputMode="numeric"
            maxLength={4}
            placeholder="AAAA"
            className="w-full min-w-0 text-center inputClass"
          />

          <button
            type="button"
            onClick={onToggleCalendar}
            className="inputClass flex shrink-0 size-10 items-center justify-center p-0"
          >
            <Calendar
              size={18}
              className="text-primary-700 dark:text-primary-300"
            />
          </button>
        </div>
      </div>

      {calendarOpen && (
        <div className="absolute top-full right-0 z-50 mt-2 min-w-70">
          <CalendarComponent
            mode="single"
            selected={calendarSelected}
            onSelect={handleCalendarSelect}
            className="w-full rounded-xl bg-primary-200/95 dark:bg-primary-800/95 shadow-xl border border-primary-300 dark:border-primary-700 backdrop-blur-sm"
          />
        </div>
      )}
    </div>
  );
}
