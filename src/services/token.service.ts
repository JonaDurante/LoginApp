import { jwtDecode } from "jwt-decode";
import type { DecodedToken } from "../types/auth.types";

export class TokenService {
  private readonly TOKEN_KEY = "authToken";

  saveToken(token: string): void {
    try {
      localStorage.setItem(this.TOKEN_KEY, token);
    } catch (error) {
      console.error("Failed to save token:", error);
      throw new Error("Could not save authentication token");
    }
  }

  getToken(): string | null {
    try {
      return localStorage.getItem(this.TOKEN_KEY);
    } catch (error) {
      console.error("Failed to retrieve token:", error);
      return null;
    }
  }

  removeToken(): void {
    try {
      localStorage.removeItem(this.TOKEN_KEY);
    } catch (error) {
      console.error("Failed to remove token:", error);
    }
  }

  decodeToken(token?: string): DecodedToken | null {
    try {
      const tokenToDecoded = token || this.getToken();

      if (!tokenToDecoded) {
        return null;
      }

      return jwtDecode<DecodedToken>(tokenToDecoded);
    } catch (error) {
      console.error("Failed to decode token:", error);
      return null;
    }
  }

  isTokenExpired(token?: string): boolean {
    const decoded = this.decodeToken(token);

    if (!decoded || !decoded.exp) {
      return true;
    }

    const currentTime = Date.now() / 1000;
    return decoded.exp < currentTime;
  }

  isAuthenticated(): boolean {
    const token = this.getToken();

    if (!token) {
      return false;
    }

    return !this.isTokenExpired(token);
  }

  getTokenPayload(): DecodedToken | null {
    return this.decodeToken();
  }
}

export const tokenService = new TokenService();
