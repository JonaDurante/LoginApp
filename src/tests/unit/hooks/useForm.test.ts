import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useForm } from '../../../hooks/useForm';

describe('useForm', () => {
  it('should initialize with default values', () => {
    const initialValues = {
      username: '',
      password: '',
    };

    const { result } = renderHook(() => useForm(initialValues));

    expect(result.current.values).toEqual(initialValues);
  });

  it('should handle input changes', () => {
    const initialValues = {
      username: '',
      password: '',
    };

    const { result } = renderHook(() => useForm(initialValues));

    act(() => {
      result.current.handleChange({
        target: { name: 'username', value: 'testuser' },
      } as React.ChangeEvent<HTMLInputElement>);
    });

    expect(result.current.values.username).toBe('testuser');
    expect(result.current.values.password).toBe('');
  });

  it('should handle multiple input changes', () => {
    const initialValues = {
      username: '',
      password: '',
      email: '',
    };

    const { result } = renderHook(() => useForm(initialValues));

    act(() => {
      result.current.handleChange({
        target: { name: 'username', value: 'testuser' },
      } as React.ChangeEvent<HTMLInputElement>);
    });

    act(() => {
      result.current.handleChange({
        target: { name: 'password', value: 'password123' },
      } as React.ChangeEvent<HTMLInputElement>);
    });

    act(() => {
      result.current.handleChange({
        target: { name: 'email', value: 'test@example.com' },
      } as React.ChangeEvent<HTMLInputElement>);
    });

    expect(result.current.values).toEqual({
      username: 'testuser',
      password: 'password123',
      email: 'test@example.com',
    });
  });

  it('should reset form to initial values', () => {
    const initialValues = {
      username: '',
      password: '',
    };

    const { result } = renderHook(() => useForm(initialValues));

    act(() => {
      result.current.handleChange({
        target: { name: 'username', value: 'testuser' },
      } as React.ChangeEvent<HTMLInputElement>);
    });

    act(() => {
      result.current.handleChange({
        target: { name: 'password', value: 'password123' },
      } as React.ChangeEvent<HTMLInputElement>);
    });

    expect(result.current.values).toEqual({
      username: 'testuser',
      password: 'password123',
    });

    act(() => {
      result.current.resetForm();
    });

    expect(result.current.values).toEqual(initialValues);
  });

  it('should set individual field value', () => {
    const initialValues = {
      username: '',
      password: '',
    };

    const { result } = renderHook(() => useForm(initialValues));

    act(() => {
      result.current.setFieldValue('username', 'newuser');
    });

    expect(result.current.values.username).toBe('newuser');
    expect(result.current.values.password).toBe('');
  });

  it('should preserve other fields when setting one field', () => {
    const initialValues = {
      username: 'testuser',
      password: 'password123',
      email: 'test@example.com',
    };

    const { result } = renderHook(() => useForm(initialValues));

    act(() => {
      result.current.setFieldValue('password', 'newpassword');
    });

    expect(result.current.values).toEqual({
      username: 'testuser',
      password: 'newpassword',
      email: 'test@example.com',
    });
  });
});
