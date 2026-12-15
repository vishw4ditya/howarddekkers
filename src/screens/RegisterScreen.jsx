import { useState } from 'react';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import { siteData } from '../data/siteData';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { FormField } from '../components/ui/FormField';

// Local-state registration screen creating a temporary session profile (no backend storage).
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

  return (
    <div className="animate-screen-in px-4 pt-5 space-y-4 max-w-md mx-auto">
      <Card className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-ink">Create Local Profile</h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Set up a temporary session profile to preview videos and request forms.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <FormField
              id="reg-firstName"
              label={fields.firstName}
              type="text"
              autoComplete="given-name"
              value={values.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              placeholder={fields.firstName}
              error={errors.firstName}
            />

            <FormField
              id="reg-lastName"
              label={fields.lastName}
              type="text"
              autoComplete="family-name"
              value={values.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              placeholder={fields.lastName}
              error={errors.lastName}
            />
          </div>

          <FormField
            id="reg-email"
            label={fields.email}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder={fields.email}
            error={errors.email}
          />

          <FormField
            id="reg-mobile"
            label={fields.mobile}
            type="tel"
            autoComplete="tel"
            value={values.mobile}
            onChange={(e) => handleChange('mobile', e.target.value)}
            placeholder={fields.mobile}
            error={errors.mobile}
          />

          <div className="relative">
            <FormField
              id="reg-password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={values.password}
              onChange={(e) => handleChange('password', e.target.value)}
              placeholder="Password"
              error={errors.password}
              className="pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-1 top-[26px] min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-ink-muted hover:text-ink"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Eye className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <FormField
            id="reg-confirm"
            label="Confirm Password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={values.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            placeholder="Confirm Password"
            error={errors.confirmPassword}
          />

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
