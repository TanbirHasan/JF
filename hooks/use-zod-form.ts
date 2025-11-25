"use client";

import { useCallback } from "react";
import { ZodSchema } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useForm,
  type FieldValues,
  type UseFormProps,
  type UseFormReturn,
  type DefaultValues,
} from "react-hook-form";

import { capitalize } from "@/lib/error";

export type ErrorFields = {
  [key: string]: string[];
};

export type SetErrorKey = `root.${string}`;

export type ApiErrorType<Tdata = ErrorFields> = {
  status?: number;
  errorObject: Tdata;
  message: string;
  name: string;
};

type ZodHooksProps<T extends FieldValues> = {
  zodSchema: ZodSchema<T>;
  defaultValues?: DefaultValues<T>;
} & Omit<UseFormProps<T>, "resolver" | "defaultValues">;

type UseZodHooksReturns<Tdata extends FieldValues> = {
  setApiError: (props: ApiErrorType) => void;
  isValid: boolean;
} & UseFormReturn<Tdata>;

const useZodForm = <Tdata extends FieldValues>({
  mode = "all",
  zodSchema,
  defaultValues,
  ...hookProps
}: ZodHooksProps<Tdata>): UseZodHooksReturns<Tdata> => {
  const form = useForm<Tdata>({
    mode,
    resolver: zodResolver(zodSchema),
    defaultValues: (defaultValues ??
      ({} as DefaultValues<Tdata>)) as DefaultValues<Tdata>,
    ...hookProps,
  });

  const setApiError = useCallback(
    (apiError: ApiErrorType) => {
      if (apiError == null) {
        form.clearErrors("root");
      } else {
        Object.entries(apiError.errorObject || apiError).forEach(
          ([key, err]) => {
            form.setError(key as SetErrorKey, {
              type: "apiError",
              message: capitalize(err.toString()),
            });
          }
        );

        form.setError("root", {
          type: "apiError",
          message: apiError.message,
        });
      }
    },
    [form]
  );

  return {
    setApiError,
    ...form,
    isValid: form.formState.isValid,
  };
};

export default useZodForm;
