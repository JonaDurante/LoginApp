import { API_CONFIG } from "../config/api.config";
import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  DecodedToken,
} from "../types/auth.types";
import { httpClient } from "./http-client.service";
import { tokenService } from "./token.service";

export class AuthService {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await httpClient.post<AuthResponse>(
        API_CONFIG.ENDPOINTS.LOGIN,
        credentials,
      );

      if (response.success && response.token) {
        tokenService.saveToken(response.token);
      }

      return response;
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        message: error instanceof Error ? error.message : "Login failed",
      };
    }
  }

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    try {
      if (userData.password !== userData.confirmPassword) {
        return {
          success: false,
          message: "Passwords do not match",
        };
      }

      const response = await httpClient.post<AuthResponse>(
        API_CONFIG.ENDPOINTS.REGISTER,
        userData,
      );

      if (response.success && response.token) {
        tokenService.saveToken(response.token);
      }

      return response;
    } catch (error) {
      console.error("Registration error:", error);
      return {
        success: false,
        message: error instanceof Error ? error.message : "Registration failed",
      };
    }
  }

  logout(): void {
    tokenService.removeToken();
  }

  isAuthenticated(): boolean {
    return tokenService.isAuthenticated();
  }

  getCurrentUser(): DecodedToken | null {
    return tokenService.getTokenPayload();
  }

  getToken(): string | null {
    return tokenService.getToken();
  }

  async verifyToken(): Promise<boolean> {
    try {
      const token = tokenService.getToken();

      if (!token) {
        return false;
      }

      const response = await httpClient.post<{ valid: boolean }>(
        API_CONFIG.ENDPOINTS.VERIFY_TOKEN,
        { token },
      );

      return response.valid;
    } catch (error) {
      console.error("Token verification error:", error);
      return false;
    }
  }
}

export const authService = new AuthService();
