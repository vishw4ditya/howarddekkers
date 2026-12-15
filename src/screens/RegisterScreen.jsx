import { useState } from 'react';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import { siteData } from '../data/siteData';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

// Local-state registration screen creating an account session for the app.
export function RegisterScreen({ onRegister, onGoLogin }) {
  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const fields = siteData.contactForm.fields;

  const handleChange = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!values.firstName.trim()) next.firstName = `${fields.firstName} is required.`;
    if (!values.lastName.trim()) next.lastName = `${fields.lastName} is required.`;
    if (!values.email.trim()) {
      next.email = `${fields.email} is required.`;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = values.mobile.replace(/\D/g, '');
    if (!values.mobile.trim()) {
      next.mobile = `${fields.mobile} is required.`;
    } else if (digits.length < 7) {
      next.mobile = 'Please enter a valid mobile number.';
    }
    if (!values.password) {
      next.password = 'Password is required.';
    } else if (values.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    if (values.confirmPassword !== values.password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    onRegister({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      mobile: values.mobile.trim(),
    });
  };

  const inputBase =
    'w-full min-h-[44px] rounded-2xl border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors';

  return (
    <div className="animate-screen-in px-4 pt-5 space-y-4 max-w-md mx-auto">
      <Card className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-ink">Create Account</h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Register to watch videos and submit forms.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="reg-firstName" className="block text-xs font-medium text-ink mb-1">
                {fields.firstName}
              </label>
              <input
                id="reg-firstName"
                type="text"
                autoComplete="given-name"
                value={values.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                placeholder={fields.firstName}
                aria-invalid={Boolean(errors.firstName)}
                className={`${inputBase} ${errors.firstName ? 'border-danger' : 'border-border'}`}
              />
              {errors.firstName && (
                <p role="alert" className="mt-1 text-xs text-danger">
                  {errors.firstName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="reg-lastName" className="block text-xs font-medium text-ink mb-1">
                {fields.lastName}
              </label>
              <input
                id="reg-lastName"
                type="text"
                autoComplete="family-name"
                value={values.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
                placeholder={fields.lastName}
                aria-invalid={Boolean(errors.lastName)}
                className={`${inputBase} ${errors.lastName ? 'border-danger' : 'border-border'}`}
              />
              {errors.lastName && (
                <p role="alert" className="mt-1 text-xs text-danger">
                  {errors.lastName}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="reg-email" className="block text-xs font-medium text-ink mb-1">
              {fields.email}
            </label>
            <input
              id="reg-email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder={fields.email}
              aria-invalid={Boolean(errors.email)}
              className={`${inputBase} ${errors.email ? 'border-danger' : 'border-border'}`}
            />
            {errors.email && (
              <p role="alert" className="mt-1 text-xs text-danger">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="reg-mobile" className="block text-xs font-medium text-ink mb-1">
              {fields.mobile}
            </label>
            <input
              id="reg-mobile"
              type="tel"
              autoComplete="tel"
              value={values.mobile}
              onChange={(e) => handleChange('mobile', e.target.value)}
              placeholder={fields.mobile}
              aria-invalid={Boolean(errors.mobile)}
              className={`${inputBase} ${errors.mobile ? 'border-danger' : 'border-border'}`}
            />
            {errors.mobile && (
              <p role="alert" className="mt-1 text-xs text-danger">
                {errors.mobile}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="reg-password" className="block text-xs font-medium text-ink mb-1">
              Password
            </label>
            <div className="relative">
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={values.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="Password"
                aria-invalid={Boolean(errors.password)}
                className={`${inputBase} pr-11 ${errors.password ? 'border-danger' : 'border-border'}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-ink-muted hover:text-ink"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {errors.password && (
              <p role="alert" className="mt-1 text-xs text-danger">
                {errors.password}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="reg-confirm" className="block text-xs font-medium text-ink mb-1">
              Confirm Password
            </label>
            <input
              id="reg-confirm"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={values.confirmPassword}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
              placeholder="Confirm Password"
              aria-invalid={Boolean(errors.confirmPassword)}
              className={`${inputBase} ${errors.confirmPassword ? 'border-danger' : 'border-border'}`}
            />
            {errors.confirmPassword && (
              <p role="alert" className="mt-1 text-xs text-danger">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <Button type="submit" fullWidth>
            <UserPlus className="w-4 h-4" aria-hidden="true" />
            <span>Register</span>
          </Button>
        </form>

        <p className="text-center text-xs text-ink-muted pt-1">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onGoLogin}
            className="font-semibold text-primary hover:underline py-1"
          >
            Log in
          </button>
        </p>
      </Card>
    </div>
  );
}
