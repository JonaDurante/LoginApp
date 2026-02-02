import { API_CONFIG } from "../config/api.config";
import type { ApiError } from "../types/auth.types";

export class HttpClient {
  private baseUrl: string;
  private timeout: number;

  constructor(
    baseUrl: string = API_CONFIG.BASE_URL,
    timeout: number = API_CONFIG.TIMEOUT,
  ) {
    this.baseUrl = baseUrl;
    this.timeout = timeout;
  }

  async get<T>(endpoint: string, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: "GET" });
  }

  async post<T>(
    endpoint: string,
    data?: unknown,
    options?: RequestInit,
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async put<T>(
    endpoint: string,
    data?: unknown,
    options?: RequestInit,
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: "DELETE" });
  }

  private async request<T>(
    endpoint: string,
    options?: RequestInit,
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          ...options?.headers,
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        await this.handleErrorResponse(response);
      }

      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof Error && error.name === "AbortError") {
        throw this.createError("Request timeout", 408);
      }

      if (error instanceof Error) {
        throw this.createError(error.message);
      }

      throw this.createError("Unknown error occurred");
    }
  }

  private async handleErrorResponse(response: Response): Promise<never> {
    let message = `HTTP ${response.status}: ${response.statusText}`;
    let details: unknown = undefined;

    try {
      const errorData = await response.json();
      message = errorData.message || message;
      details = errorData;
    } catch {
      // Ignore JSON parsing errors
    }

    throw this.createError(message, response.status, details);
  }

  private createError(
    message: string,
    statusCode?: number,
    details?: unknown,
  ): ApiError {
    return {
      message,
      statusCode,
      details,
    };
  }
}

export const httpClient = new HttpClient();
