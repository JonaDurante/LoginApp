import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TokenService } from '../../../services/token.service';

describe('TokenService', () => {
  let tokenService: TokenService;
  const mockToken =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwidXNlcm5hbWUiOiJ0ZXN0dXNlciIsImV4cCI6OTk5OTk5OTk5OX0.signature';
  const expiredToken =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwidXNlcm5hbWUiOiJ0ZXN0dXNlciIsImV4cCI6MTUxNjIzOTAyMn0.signature';

  beforeEach(() => {
    tokenService = new TokenService();
    localStorage.clear();
  });

  describe('saveToken', () => {
    it('should save token to localStorage', () => {
      tokenService.saveToken(mockToken);
      expect(localStorage.getItem('authToken')).toBe(mockToken);
    });

    it('should throw error if localStorage fails', () => {
      const setItemSpy = vi
        .spyOn(Storage.prototype, 'setItem')
        .mockImplementation(() => {
          throw new Error('Storage error');
        });

      expect(() => tokenService.saveToken(mockToken)).toThrow(
        'Could not save authentication token',
      );
      setItemSpy.mockRestore();
    });
  });

  describe('getToken', () => {
    it('should retrieve token from localStorage', () => {
      localStorage.setItem('authToken', mockToken);
      expect(tokenService.getToken()).toBe(mockToken);
    });

    it('should return null if no token exists', () => {
      expect(tokenService.getToken()).toBeNull();
    });

    it('should return null if localStorage fails', () => {
      const getItemSpy = vi
        .spyOn(Storage.prototype, 'getItem')
        .mockImplementation(() => {
          throw new Error('Storage error');
        });

      expect(tokenService.getToken()).toBeNull();
      getItemSpy.mockRestore();
    });
  });

  describe('removeToken', () => {
    it('should remove token from localStorage', () => {
      localStorage.setItem('authToken', mockToken);
      tokenService.removeToken();
      expect(localStorage.getItem('authToken')).toBeNull();
    });

    it('should not throw error if token does not exist', () => {
      expect(() => tokenService.removeToken()).not.toThrow();
    });
  });

  describe('decodeToken', () => {
    it('should decode a valid token', () => {
      const decoded = tokenService.decodeToken(mockToken);
      expect(decoded).toBeDefined();
      expect(decoded?.username).toBe('testuser');
      expect(decoded?.sub).toBe('1234567890');
    });

    it('should return null for invalid token', () => {
      const decoded = tokenService.decodeToken('invalid.token.here');
      expect(decoded).toBeNull();
    });

    it('should decode token from localStorage if no argument provided', () => {
      localStorage.setItem('authToken', mockToken);
      const decoded = tokenService.decodeToken();
      expect(decoded).toBeDefined();
      expect(decoded?.username).toBe('testuser');
    });

    it('should return null if no token in localStorage and no argument', () => {
      const decoded = tokenService.decodeToken();
      expect(decoded).toBeNull();
    });
  });

  describe('isTokenExpired', () => {
    it('should return false for valid non-expired token', () => {
      expect(tokenService.isTokenExpired(mockToken)).toBe(false);
    });

    it('should return true for expired token', () => {
      expect(tokenService.isTokenExpired(expiredToken)).toBe(true);
    });

    it('should return true for invalid token', () => {
      expect(tokenService.isTokenExpired('invalid.token')).toBe(true);
    });

    it('should return true if token has no exp field', () => {
      const noExpToken =
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwidXNlcm5hbWUiOiJ0ZXN0In0.signature';
      expect(tokenService.isTokenExpired(noExpToken)).toBe(true);
    });
  });

  describe('isAuthenticated', () => {
    it('should return true if valid token exists', () => {
      localStorage.setItem('authToken', mockToken);
      expect(tokenService.isAuthenticated()).toBe(true);
    });

    it('should return false if no token exists', () => {
      expect(tokenService.isAuthenticated()).toBe(false);
    });

    it('should return false if token is expired', () => {
      localStorage.setItem('authToken', expiredToken);
      expect(tokenService.isAuthenticated()).toBe(false);
    });
  });

  describe('getTokenPayload', () => {
    it('should return decoded token payload', () => {
      localStorage.setItem('authToken', mockToken);
      const payload = tokenService.getTokenPayload();
      expect(payload).toBeDefined();
      expect(payload?.username).toBe('testuser');
    });

    it('should return null if no token', () => {
      const payload = tokenService.getTokenPayload();
      expect(payload).toBeNull();
    });
  });
});
