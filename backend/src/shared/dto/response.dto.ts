/**
 * Standard API response structure
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  meta?: PaginationMeta;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Helper to create a success response
 */
export const successResponse = <T>(
  message: string,
  data?: T,
  meta?: PaginationMeta,
): ApiResponse<T> => ({
  success: true,
  message,
  data,
  meta,
});

/**
 * Helper to create an error response
 */
export const errorResponse = (message: string): ApiResponse => ({
  success: false,
  message,
});
