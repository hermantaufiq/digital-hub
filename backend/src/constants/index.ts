export const API_VERSION = '/api/v1';

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const ERROR_MESSAGES = {
  INTERNAL_SERVER_ERROR: 'Terjadi kesalahan pada server. Silakan coba lagi.',
  NOT_FOUND: 'Data tidak ditemukan.',
  UNAUTHORIZED: 'Anda tidak memiliki akses. Silakan login terlebih dahulu.',
  FORBIDDEN: 'Anda tidak memiliki izin untuk melakukan tindakan ini.',
  VALIDATION_ERROR: 'Data yang dimasukkan tidak valid.',
  CONFLICT: 'Data sudah ada.',
} as const;
