import { useFormContext } from "react-hook-form";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from ".";
import { DateTimeInput } from "../date-time-input";

type DatePickerProps = {
  label: string;
  name: string;
  dateLabel?: string;
  timeLabel?: string;
  defaultFormat?: string;
  placeholder?: string;
  defaultTime?: string; 
};

const FormDateTimePicker = ({
  label,
  name,
  defaultFormat = "YYYY-MM-DD",
  placeholder = "Pick a date",
  defaultTime = "14:10:00",
  dateLabel,
  timeLabel,
}: DatePickerProps) => {
  const { control } = useFormContext();
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && <FormLabel>{label}</FormLabel>}
          <FormControl>
            <DateTimeInput
              value={field.value}
              onChange={field.onChange}
              datePlaceholder={placeholder}
              defaultTime={defaultTime}
              defaultFormat={defaultFormat}
              dateLabel={dateLabel}
              timeLabel={timeLabel}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormDateTimePicker;
