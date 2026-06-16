export interface ApiSuccess<T> {
  status: number;
  message: string;
  data: { success: T };
}

export interface ApiError {
  status: number;
  message: string;
  data: { failure: { message: string } };
}
