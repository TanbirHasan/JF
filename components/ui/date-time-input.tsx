"use client";
import * as React from "react";
import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatDate } from "@/lib/helper";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "./calender";

// Reusable DateTimePicker Component
interface DateTimePickerProps {
  value?: Date;
  onChange: (date: Date | undefined) => void;
  dateLabel?: string;
  timeLabel?: string;
  datePlaceholder?: string;
  defaultTime?: string;
  defaultFormat?: string;
}

export function DateTimeInput({
  value,
  onChange,
  dateLabel = "Date",
  timeLabel = "Time",
  datePlaceholder = "Select date",
  defaultTime = "14:10:00",
  defaultFormat = "YYYY-MM-DD",
}: DateTimePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [timeValue, setTimeValue] = React.useState(defaultTime);

  const handleDateSelect = (selectedDate: Date | undefined) => {
    if (selectedDate) {
      const [hours, minutes, seconds] = timeValue.split(":").map(Number);
      const newDate = new Date(selectedDate);
      newDate.setHours(hours, minutes, seconds || 0);
      onChange(newDate);
      setOpen(false);
    } else {
      onChange(undefined);
    }
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = e.target.value;
    setTimeValue(newTime);

    if (value) {
      const [hours, minutes, seconds] = newTime.split(":").map(Number);
      const newDate = new Date(value);
      newDate.setHours(hours, minutes, seconds || 0);
      onChange(newDate);
    }
  };

  React.useEffect(() => {
    if (value) {
      const hours = value.getHours().toString().padStart(2, "0");
      const minutes = value.getMinutes().toString().padStart(2, "0");
      const seconds = value.getSeconds().toString().padStart(2, "0");
      setTimeValue(`${hours}:${minutes}:${seconds}`);
    }
  }, [value]);

  return (
    <div className="flex gap-4">
      <div className="flex flex-col gap-3">
        <Label htmlFor="date-picker" className="px-1">
          {dateLabel}
        </Label>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              id="date-picker"
              className="w-32 h-11 justify-between font-normal"
            >
              {value
                ? formatDate(
                    value.toLocaleDateString() as string,
                    defaultFormat
                  )
                : datePlaceholder}
              <ChevronDown className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto overflow-hidden p-0" align="start">
            <Calendar
              mode="single"
              selected={value}
              captionLayout="dropdown"
              onSelect={handleDateSelect}
            />
          </PopoverContent>
        </Popover>
      </div>
      <div className="flex flex-col gap-3">
        <Label htmlFor="time-picker" className="px-1">
          {timeLabel}
        </Label>
        <Input
          type="time"
          id="time-picker"
          step="1"
          value={timeValue}
          onChange={handleTimeChange}
          className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
        />
      </div>
    </div>
  );
}
