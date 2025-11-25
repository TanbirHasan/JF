import React from "react";
import { useFormContext } from "react-hook-form";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from ".";
import { Textarea } from "../text-area";

type TextareaProps = {
  name: string;
  label?: string;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const FormTextarea = ({
  name,
  label,
  defaultValue,
  ...rest
}: TextareaProps) => {
  const { control } = useFormContext();

  return (
    <FormField
      control={control}
      defaultValue={defaultValue}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-sm md:text-base ">{label}</FormLabel>
          <FormControl className="mt-1">
            <Textarea {...field} {...rest} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormTextarea;
