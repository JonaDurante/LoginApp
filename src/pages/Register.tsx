import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { authService } from "../services";
import { useForm } from "../hooks/useForm";
import PasswordInput from "../components/PasswordInput";

export default function Register() {
  const { t } = useLanguage();
  const { values, handleChange, resetForm } = useForm({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    birthDate: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (Object.values(values).some((value) => !value)) {
      setError(t("register.fillAllFields"));
      setLoading(false);
      return;
    }

    if (values.password !== values.confirmPassword) {
      setError(t("register.passwordMismatch"));
      setLoading(false);
      return;
    }

    try {
      const response = await authService.register({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        password: values.password,
        confirmPassword: values.confirmPassword,
        birthDate: values.birthDate,
      });

      if (response.success) {
        alert(t("register.success") || "Registration successful!");
        resetForm();
      } else {
        setError(response.message || t("register.error"));
      }
    } catch (err) {
      setError(
        t("register.error" + err) || "An error occurred during registration",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 blue-text text-center">
        {t("register.title")}
      </h2>

      {error && (
        <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-800 dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label
              htmlFor="firstName"
              className="mb-2 block text-sm font-medium text-main"
            >
              {t("register.firstName")}
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              value={values.firstName}
              onChange={handleChange}
              className="input-form"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="mb-2 block text-sm font-medium text-main"
            >
              {t("register.lastName")}
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              value={values.lastName}
              onChange={handleChange}
              className="input-form"
              required
              disabled={loading}
            />
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-main"
            >
              {t("register.email")}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              className="input-form"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label
              htmlFor="birthDate"
              className="mb-2 block text-sm font-medium text-main"
            >
              {t("register.birthDate")}
            </label>
            <input
              id="birthDate"
              name="birthDate"
              type="date"
              value={values.birthDate}
              onChange={handleChange}
              className="input-form"
              required
              disabled={loading}
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <PasswordInput
            id="password"
            name="password"
            value={values.password}
            onChange={handleChange}
            label={t("register.password")}
            showPasswordLabel={t("login.showPassword")}
            hidePasswordLabel={t("login.hidePassword")}
            required
          />

          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            value={values.confirmPassword}
            onChange={handleChange}
            label={t("register.confirmPassword")}
            showPasswordLabel={t("login.showPassword")}
            hidePasswordLabel={t("login.hidePassword")}
            required
          />
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading
            ? t("register.loading") || "Loading..."
            : t("register.button")}
        </button>
      </form>
    </div>
  );
}
