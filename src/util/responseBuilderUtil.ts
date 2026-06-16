import { ApiSuccess, ApiError } from "../types/response";

export const buildSuccessResponse = <T>(status: number, message: string, data: T): ApiSuccess<T> => {
  return {
    status,
    message,
    data: { success: data }
  };
};

export const buildErrorResponse = (status: number, message: string, errorMessage: string): ApiError => {
  return {
    status,
    message,
    data: { failure: { message: errorMessage } }
  };
};
