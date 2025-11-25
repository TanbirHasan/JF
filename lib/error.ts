export type ErrorFields = {
  [key: string]: string[];
};

export type TError = unknown[] | object | string;

export type ActionError<T = TError> = {
  error: T;
};

export const capitalize = (str: string) =>
  typeof str === "string" ? str.charAt(0).toUpperCase() + str.slice(1) : str;

export function formatError(error: unknown) {
  if (typeof error === "string") {
    return capitalize(error);
  }

  if (Array.isArray(error)) {
    return error
      .map((e) => (typeof e === "string" ? capitalize(e) : ""))
      .filter(Boolean)
      .join(". ");
  }

  if (typeof error === "object" && error !== null) {
    return Object.values(error)
      .flatMap((value) => {
        if (Array.isArray(value)) {
          return value
            .map((e) => (typeof e === "string" ? capitalize(e) : ""))
            .filter(Boolean)
            .join("; ");
        }
        return typeof value === "string" ? capitalize(value) : "";
      })
      .filter(Boolean)
      .join(". ");
  }
}

export const isError = <T = TError>(obj: unknown): obj is ActionError<T> =>
  typeof obj === "object" && obj !== null && "error" in obj;

export class ApiError<T = TError> extends Error {
  status?: number;
  original: T;

  constructor(error: T | ActionError<T>, status?: number) {
    const unwrapped = isError<T>(error) ? error.error : error;
    super(formatError(unwrapped));
    this.name = "ApiError";
    this.status = status;
    this.original = unwrapped;
  }
}
