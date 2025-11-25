import { useFormContext } from "react-hook-form";
import { CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/helper";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from ".";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import { Button } from "../button";
import { Calendar } from "../calender";


type DatePickerProps = {
  label: string;
  name: string;
  defaultFormat?: string;
  placeholder?: string;
};

const DatePicker = ({
  label,
  name,
  defaultFormat = "YYYY-MM-DD",
  placeholder = "Pick a date",
}: DatePickerProps) => {
  const { control } = useFormContext();
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex flex-col ">
          <FormLabel className="text-sm md:text-base">{label}</FormLabel>
          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full pl-3 text-left font-normal h-12",
                    !field.value && "text-muted-foreground"
                  )}
                >
                  {field.value ? (
                    formatDate(field.value as string, defaultFormat)
                  ) : (
                    <span>{placeholder}</span>
                  )}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={field.value}
                onSelect={field.onChange}
                disabled={(date) =>
                  date > new Date() || date < new Date("1900-01-01")
                }
                captionLayout="dropdown"
              />
            </PopoverContent>
          </Popover>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default DatePicker;
