import dayJs from "dayjs";
import React from "react";

/**
 * Formats a date string or Date object into a specified date format.
 *
 * @param {string | Date} date - The date to be formatted. It can be either a valid date string or a Date object.
 * @param {string} [format='MMM DD, YYYY, hh:mm A'] - The format to use for formatting the date.
 * @returns {string} The formatted date string.
 * @see {@link https://day.js.org/docs/en/display/format Format Function Documentation}
 */
export const formatDate = (
  date: string | Date = new Date(),
  format: string = "MMM DD, YYYY, hh:mm A"
): string => dayJs(date).format(format);

export function checkRemainingDays(publishedAt?: string) {
  if (!publishedAt) return 0;

  const givenDate = new Date(publishedAt);
  const currentDate = new Date();

  if (givenDate < currentDate) {
    return 0;
  }

  const timeDifference = givenDate.getTime() - currentDate.getTime();
  return Math.ceil(timeDifference / (1000 * 60 * 60 * 24));
}

export const getLocalDay = (schedule: string) => {
  const date = new Date(schedule);
  return date.toLocaleString("bn-BD", { weekday: "long" });
};

export const getLocalDate = (schedule: string) => {
  const date = new Date(schedule);

  return date.toLocaleString("bn-BD", {
    month: "long",
    day: "numeric",
  });
};

export const getLocalHour = (schedule: string) => {
  const date = new Date(schedule);

  // Get all parts in Bangladesh timezone at once
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const parts = formatter.formatToParts(date);
  const hour = parseInt(
    parts.find((part) => part.type === "hour")?.value || "0"
  );
  const minute = parseInt(
    parts.find((part) => part.type === "minute")?.value || "0"
  );
  const dayPeriod = parts.find((part) => part.type === "dayPeriod")?.value;

  const bdTime = `${hour.toLocaleString("bn-BD")}:${minute
    .toLocaleString("bn-BD")
    .toString()
    .padStart(2, "০")}`;

  // Determine Bengali period
  let banglaPeriod = "";

  if (dayPeriod === "AM") {
    if (hour >= 5 && hour < 11) {
      banglaPeriod = "সকাল";
    } else {
      banglaPeriod = "রাত";
    }
  } else if (dayPeriod === "PM") {
    if (hour >= 12 && hour < 3) {
      banglaPeriod = "দুপুর";
    } else if (hour >= 3 && hour <= 6) {
      banglaPeriod = "বিকাল";
    } else {
      banglaPeriod = "রাত";
    }
  }

  return `${banglaPeriod} ${bdTime}`;
};

/**
 * Calculates the time difference in milliseconds between a target date and now.
 * @param targetISO - The ISO string of the target date.
 * @returns Time difference in milliseconds.
 */
export const getTimeDifference = (targetISO: string): number => {
  const targetTime = new Date(targetISO).getTime();
  const now = Date.now();
  return targetTime - now;
};

/**
 * Formats milliseconds to a HH:MM:SS string.
 * @param ms - Milliseconds to format.
 * @returns A formatted time string.
 */
export const formatTime = (ms: number): string => {
  const totalSeconds = Math.abs(Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
};

export function getRemainingTime(
  sentAt: string,
  expirationMinutes: number = 5
): number {
  const sentTime = new Date(sentAt).getTime();
  const expirationTime = sentTime + expirationMinutes * 60 * 1000;
  const now = Date.now();

  return Math.max(0, expirationTime - now);
}

export const isTimeFinished = (
  isoTime: string,
  minutes: number = 5
): boolean => {
  const inputTime = new Date(isoTime).getTime();
  const currentTime = Date.now();
  const minutesInMs = minutes * 60 * 1000;

  return currentTime - inputTime > minutesInMs;
};

/**
 * Converts a duration string from "D HH:MM:SS" format to "HH:MM:SS" format.
 *
 * @param {string} [durationStr] - The duration string to be converted. It may include days as "D HH:MM:SS" or just "HH:MM:SS".
 * @returns {string} The converted duration in "HH:MM:SS" format.
 *
 * @example
 * convertDurationToHours("1 11:00:00") // "35:00:00"
 * convertDurationToHours("2 01:30:15") // "49:30:15"
 * convertDurationToHours("10:45:00")   // "10:45:00"
 */
export const convertDurationToHours = (durationStr?: string) => {
  if (!durationStr) return { hours: 0, minutes: 0, seconds: 0 };

  const parts = durationStr.split(" ");

  let days = 0;
  let timePart = "";

  if (parts.length === 2) {
    days = parseInt(parts[0], 10);
    timePart = parts[1];
  } else {
    timePart = parts[0];
  }

  let [hours, minutes, seconds] = timePart.split(":").map(Number);

  hours += days * 24;

  // return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  return { hours: hours, minutes: minutes, seconds: seconds };
};

export const getYouTubeId = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

export const highlightMatch = (text: string, query: string) => {
  if (!query) return text;

  const regex = new RegExp(`(${query})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, index) =>
    regex.test(part)
      ? React.createElement(
          "span",
          {
            key: index,
            className: "bg-yellow-200 text-black font-medium",
          },
          part
        )
      : part
  );
};

export function isFutureDate(dateString: string) {
  return new Date(dateString) > new Date();
}

/**
 * Gets the time difference from a given date to now in a human-readable format.
 * @param dateString - The date string to compare with current date.
 * @returns A formatted string like "7 days", "1 week", "2 months", "1 year" ago or "in 5 days"
 *
 * @example
 * getTimeFromNow("2024-10-08") // "7 days ago"
 * getTimeFromNow("2024-10-22") // "in 7 days"
 * getTimeFromNow("2024-09-15") // "1 month ago"
 * getTimeFromNow("2023-10-15") // "1 year ago"
 */
export function getTimeFromNow(dateString: string): string {
  const targetDate = new Date(dateString);
  const now = new Date();
  const diffInMs = targetDate.getTime() - now.getTime();
  const absDiffInMs = Math.abs(diffInMs);
  const isPast = diffInMs < 0;

  // Calculate time units
  const seconds = Math.floor(absDiffInMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  let timeString = "";

  if (years > 0) {
    timeString = years === 1 ? "1 year" : `${years} years`;
  } else if (months > 0) {
    timeString = months === 1 ? "1 month" : `${months} months`;
  } else if (weeks > 0) {
    timeString = weeks === 1 ? "1 week" : `${weeks} weeks`;
  } else if (days > 0) {
    timeString = days === 1 ? "1 day" : `${days} days`;
  } else if (hours > 0) {
    timeString = hours === 1 ? "1 hour" : `${hours} hours`;
  } else if (minutes > 0) {
    timeString = minutes === 1 ? "1 minute" : `${minutes} minutes`;
  } else {
    timeString = "just now";
    return timeString;
  }

  return isPast ? `${timeString}` : `in ${timeString}`;
}
