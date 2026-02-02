export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  birthDate: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  message?: string;
}

export interface DecodedToken {
  sub?: string;
  username?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  iat?: number;
  exp?: number;
  [key: string]: unknown;
}

export interface ApiError {
  message: string;
  statusCode?: number;
  details?: unknown;
}
