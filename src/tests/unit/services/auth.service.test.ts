import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AuthService } from '../../../services/auth.service';
import { httpClient } from '../../../services/http-client.service';
import { tokenService } from '../../../services/token.service';
import type { AuthResponse } from '../../../types/auth.types';

vi.mock('../../../services/http-client.service');
vi.mock('../../../services/token.service');

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    authService = new AuthService();
    vi.clearAllMocks();
  });

  describe('login', () => {
    it('should login successfully and save token', async () => {
      const mockResponse: AuthResponse = {
        success: true,
        token: 'mock-token-123',
        message: 'Login successful',
      };

      vi.spyOn(httpClient, 'post').mockResolvedValue(mockResponse);
      vi.spyOn(tokenService, 'saveToken').mockImplementation(() => {});

      const result = await authService.login({
        username: 'testuser',
        password: 'password123',
      });

      expect(result.success).toBe(true);
      expect(result.token).toBe('mock-token-123');
      expect(tokenService.saveToken).toHaveBeenCalledWith('mock-token-123');
    });

    it('should handle login failure', async () => {
      const mockResponse: AuthResponse = {
        success: false,
        message: 'Invalid credentials',
      };

      vi.spyOn(httpClient, 'post').mockResolvedValue(mockResponse);
      vi.spyOn(tokenService, 'saveToken').mockImplementation(() => {});

      const result = await authService.login({
        username: 'testuser',
        password: 'wrongpassword',
      });

      expect(result.success).toBe(false);
      expect(result.message).toBe('Invalid credentials');
      expect(tokenService.saveToken).not.toHaveBeenCalled();
    });

    it('should handle network errors', async () => {
      vi.spyOn(httpClient, 'post').mockRejectedValue(
        new Error('Network error'),
      );

      const result = await authService.login({
        username: 'testuser',
        password: 'password123',
      });

      expect(result.success).toBe(false);
      expect(result.message).toBe('Network error');
    });
  });

  describe('register', () => {
    it('should register successfully and save token', async () => {
      const mockResponse: AuthResponse = {
        success: true,
        token: 'mock-register-token',
        message: 'Registration successful',
      };

      vi.spyOn(httpClient, 'post').mockResolvedValue(mockResponse);
      vi.spyOn(tokenService, 'saveToken').mockImplementation(() => {});

      const result = await authService.register({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        birthDate: '1990-01-01',
      });

      expect(result.success).toBe(true);
      expect(result.token).toBe('mock-register-token');
      expect(tokenService.saveToken).toHaveBeenCalledWith(
        'mock-register-token',
      );
    });

    it('should fail if passwords do not match', async () => {
      const result = await authService.register({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'password123',
        confirmPassword: 'different123',
        birthDate: '1990-01-01',
      });

      expect(result.success).toBe(false);
      expect(result.message).toBe('Passwords do not match');
    });

    it('should handle registration errors', async () => {
      vi.spyOn(httpClient, 'post').mockRejectedValue(
        new Error('Email already exists'),
      );

      const result = await authService.register({
        firstName: 'John',
        lastName: 'Doe',
        email: 'existing@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        birthDate: '1990-01-01',
      });

      expect(result.success).toBe(false);
      expect(result.message).toBe('Email already exists');
    });
  });

  describe('logout', () => {
    it('should call tokenService.removeToken', () => {
      vi.spyOn(tokenService, 'removeToken').mockImplementation(() => {});

      authService.logout();

      expect(tokenService.removeToken).toHaveBeenCalled();
    });
  });

  describe('isAuthenticated', () => {
    it('should return true if authenticated', () => {
      vi.spyOn(tokenService, 'isAuthenticated').mockReturnValue(true);

      expect(authService.isAuthenticated()).toBe(true);
    });

    it('should return false if not authenticated', () => {
      vi.spyOn(tokenService, 'isAuthenticated').mockReturnValue(false);

      expect(authService.isAuthenticated()).toBe(false);
    });
  });

  describe('getCurrentUser', () => {
    it('should return decoded token payload', () => {
      const mockPayload = {
        sub: '123',
        username: 'testuser',
        email: 'test@example.com',
      };

      vi.spyOn(tokenService, 'getTokenPayload').mockReturnValue(mockPayload);

      const user = authService.getCurrentUser();

      expect(user).toEqual(mockPayload);
    });

    it('should return null if no token', () => {
      vi.spyOn(tokenService, 'getTokenPayload').mockReturnValue(null);

      const user = authService.getCurrentUser();

      expect(user).toBeNull();
    });
  });

  describe('getToken', () => {
    it('should return token from tokenService', () => {
      vi.spyOn(tokenService, 'getToken').mockReturnValue('mock-token');

      const token = authService.getToken();

      expect(token).toBe('mock-token');
    });
  });

  describe('verifyToken', () => {
    it('should return true for valid token', async () => {
      vi.spyOn(tokenService, 'getToken').mockReturnValue('valid-token');
      vi.spyOn(httpClient, 'post').mockResolvedValue({ valid: true });

      const isValid = await authService.verifyToken();

      expect(isValid).toBe(true);
    });

    it('should return false if no token', async () => {
      vi.spyOn(tokenService, 'getToken').mockReturnValue(null);

      const isValid = await authService.verifyToken();

      expect(isValid).toBe(false);
    });

    it('should return false on verification error', async () => {
      vi.spyOn(tokenService, 'getToken').mockReturnValue('token');
      vi.spyOn(httpClient, 'post').mockRejectedValue(new Error('Server error'));

      const isValid = await authService.verifyToken();

      expect(isValid).toBe(false);
    });
  });
});
