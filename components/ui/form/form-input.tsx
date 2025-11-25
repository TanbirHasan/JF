import React from "react";
import { useFormContext } from "react-hook-form";
import { EyeIcon, EyeOffIcon } from "lucide-react";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./index";
import { Input } from "../input";
import { Button } from "../button";

type InputProps = {
  name: string;
  label?: string | undefined;
  isPassword?: boolean;
  startElement?: React.ReactNode;
  endElement?: React.ReactNode;
} & React.InputHTMLAttributes<HTMLInputElement>;

const FormInput = ({
  name,
  defaultValue,
  label,
  type = "text",
  startElement,
  endElement,
  labelColor = "text-black",
  ...rest
}: InputProps & { labelColor?: string }) => {
  const { control } = useFormContext();
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <FormField
      defaultValue={defaultValue || ""}
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && (
            <FormLabel className={`capitalize ${labelColor}`}>
              {label}
            </FormLabel>
          )}

          <FormControl>
            <div className="relative">
              {startElement && (
                <div className="absolute left-2 translate-y-1 top-2 h-full ">
                  {startElement}
                </div>
              )}
              <Input
                type={
                  type === "password"
                    ? showPassword
                      ? "text"
                      : "password"
                    : type
                }
                {...field}
                {...rest}
              />

              {type === "password" && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? (
                    <EyeOffIcon
                      className="h-5 w-5 text-gray-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <EyeIcon
                      className="h-5 w-5 text-gray-400"
                      aria-hidden="true"
                    />
                  )}
                  <span className="sr-only">
                    {showPassword ? "Hide password" : "Show password"}
                  </span>
                </Button>
              )}

              {endElement && (
                <div className="absolute right-2 top-2 h-full ">
                  {endElement}
                </div>
              )}
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormInput;
