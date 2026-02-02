import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '../utils/test-utils';
import Login from '../../pages/Login';
import { authService } from '../../services';

vi.mock('../../services');

describe('Login Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render login form', () => {
    render(<Login />);

    expect(screen.getByLabelText(/usuario|username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/contraseña|password/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /ingresar|sign in/i }),
    ).toBeInTheDocument();
  });

  it('should handle successful login', async () => {
    const user = userEvent.setup();
    vi.spyOn(authService, 'login').mockResolvedValue({
      success: true,
      token: 'mock-token',
    });

    // Mock window.alert
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});

    render(<Login />);

    const usernameInput = screen.getByLabelText(/usuario|username/i);
    const passwordInput = screen.getByLabelText(/contraseña|password/i);
    const submitButton = screen.getByRole('button', { name: /ingresar|sign in/i });

    await user.type(usernameInput, 'testuser');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    await waitFor(() => {
      expect(authService.login).toHaveBeenCalledWith({
        username: 'testuser',
        password: 'password123',
      });
    });

    expect(alertSpy).toHaveBeenCalled();
    alertSpy.mockRestore();
  });

  it('should display error message on login failure', async () => {
    const user = userEvent.setup();
    vi.spyOn(authService, 'login').mockResolvedValue({
      success: false,
      message: 'Invalid credentials',
    });

    render(<Login />);

    const usernameInput = screen.getByRole('textbox', { name: /usuario|username/i });
    const passwordInput = document.querySelector('#password') as HTMLInputElement;
    const submitButton = screen.getByRole('button', { name: /ingresar|sign in/i });

    await user.type(usernameInput, 'testuser');
    await user.type(passwordInput, 'wrongpassword');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();
    });
  });

  it('should toggle password visibility', async () => {
    const user = userEvent.setup();
    render(<Login />);

    const passwordInput = document.querySelector('#password') as HTMLInputElement;
    const toggleButton = screen.getAllByRole('button').find((button) =>
      button.getAttribute('aria-label')?.match(/mostrar|show/i),
    );

    expect(toggleButton).toBeDefined();

    // Initially password should be hidden
    expect(passwordInput.type).toBe('password');

    // Click to show password
    await user.click(toggleButton!);
    expect(passwordInput.type).toBe('text');

    // Click to hide password again
    await user.click(toggleButton!);
    expect(passwordInput.type).toBe('password');
  });

  it('should show loading state during login', async () => {
    const user = userEvent.setup();
    vi.spyOn(authService, 'login').mockImplementation(
      () =>
        new Promise((resolve) =>
          setTimeout(
            () => resolve({ success: true, token: 'token' }),
            100,
          ),
        ),
    );

    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});

    render(<Login />);

    const usernameInput = screen.getByRole('textbox', { name: /usuario|username/i });
    const passwordInput = document.querySelector('#password') as HTMLInputElement;
    const submitButton = screen.getByRole('button', { name: /ingresar|sign in/i });

    await user.type(usernameInput, 'testuser');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    // Check loading state
    expect(
      screen.getByRole('button', { name: /cargando|loading/i }),
    ).toBeDisabled();

    await waitFor(() => {
      expect(
        screen.queryByRole('button', { name: /cargando|loading/i }),
      ).not.toBeInTheDocument();
    });

    alertSpy.mockRestore();
  });

  it('should require username and password', async () => {
    const user = userEvent.setup();
    render(<Login />);

    const submitButton = screen.getByRole('button', { name: /ingresar|sign in/i });

    // Try to submit without filling form
    await user.click(submitButton);

    // Form validation should prevent submission
    expect(authService.login).not.toHaveBeenCalled();
  });
});
