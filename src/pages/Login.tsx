import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { authService } from '../services';
import { useForm } from '../hooks/useForm';
import PasswordInput from '../components/PasswordInput';

export default function Login() {
  const { t } = useLanguage();
  const { values, handleChange, resetForm } = useForm({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authService.login({
        username: values.username,
        password: values.password,
      });

      if (response.success) {
        alert(t('login.success') || 'Login successful!');
        resetForm();
      } else {
        setError(response.message || t('login.error'));
      }
    } catch (err) {
      setError(t('login.error') || 'An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6 blue-text text-center">
        {t('login.title')}
      </h2>

      {error && (
        <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-800 dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="username"
            className="mb-2 block text-sm font-medium text-main"
          >
            {t('login.username')}
          </label>
          <input
            id="username"
            name="username"
            type="text"
            value={values.username}
            onChange={handleChange}
            className="input-form"
            required
            disabled={loading}
          />
        </div>

        <PasswordInput
          id="password"
          name="password"
          value={values.password}
          onChange={handleChange}
          label={t('login.password')}
          showPasswordLabel={t('login.showPassword')}
          hidePasswordLabel={t('login.hidePassword')}
          required
        />

        <button
          type="submit"
          className="btn-primary mt-6"
          disabled={loading}
        >
          {loading ? t('login.loading') || 'Loading...' : t('login.button')}
        </button>
      </form>
    </div>
  );
}
