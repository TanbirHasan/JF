import { useFormContext } from "react-hook-form";

import { FormControl, FormField, FormItem, FormMessage } from ".";
import { Checkbox } from "../checkbox";

type CheckboxProps = {
  name: string;
  label?: string;
  isMultiselect?: boolean;
  items?: {
    id: string;
    title: string;
  }[];
};

const FormCheckbox = ({ name, label, isMultiselect, items }: CheckboxProps) => {
  const { control } = useFormContext();

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {isMultiselect ? (
            items &&
            items.map((item) => (
              <FormField
                key={item.id}
                control={control}
                name={name}
                render={({ field }) => (
                  <FormItem key={item.id} className="flex items-center gap-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <FormControl>
                        <Checkbox
                          id={`${name}-${item.id}`}
                          checked={field.value?.includes(item.id)}
                          onCheckedChange={(checked) => {
                            const updatedValue = field.value || [];
                            if (checked) {
                              field.onChange([...updatedValue, item.id]);
                            } else {
                              field.onChange(
                                updatedValue.filter(
                                  (value: string) => value !== item.id
                                )
                              );
                            }
                          }}
                        />
                      </FormControl>
                      <span className="text-sm font-normal">{item.title}</span>
                    </label>
                  </FormItem>
                )}
              />
            ))
          ) : (
            <div className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <div className="text-sm font-semibold">{label}</div>
              </div>
            </div>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormCheckbox;
