import React from "react";
import { useFormContext } from "react-hook-form";

type SelectProps = {
  name: string;
  label?: string;
  placeholder?: string;
  defaultValue?: string;
  triggerClassName?: string;
  labelClassName?: string;
  options: {
    value: string | number;
    title: string;
  }[];
} & React.SelectHTMLAttributes<HTMLSelectElement>;

import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from ".";

const FormSelect = ({
  name,
  defaultValue,
  label,
  placeholder,
  options,
  triggerClassName,
  labelClassName,
  ...rest
}: SelectProps) => {
  const { control } = useFormContext();

  return (
    <FormField
      defaultValue={defaultValue || ""}
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="w-full">
          {label && (
            <FormLabel
              className={cn(
                "text-xs md:text-sm uppercase text-neutral-700 font-normal mb-2",
                labelClassName
              )}
            >
              {label}
            </FormLabel>
          )}
          <FormControl {...rest}>
            <Select
              onValueChange={field.onChange}
              value={field.value}
              defaultValue={field.value}
            >
              <SelectTrigger
                className={cn(
                  "bg-neutral-foreground rounded-[5px] border border-neutral-200 px-3 py-2 focus:ring-2 focus:ring-neutral-300 shadow-none",
                  triggerClassName
                )}
              >
                <SelectValue
                  placeholder={placeholder}
                  className="truncate w-full max-w-full"
                />
              </SelectTrigger>

              <SelectContent className="bg-card mt-1 border border-neutral-200 rounded-md">
                {options?.map(({ value, title }) => (
                  <SelectItem
                    value={value.toString() || "_empty_"}
                    key={value || "_empty_"}
                    className="hover:bg-neutral-200 px-3 py-2 rounded-md relative pr-8"
                  >
                    <span className="truncate block w-full">{title}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormSelect;
