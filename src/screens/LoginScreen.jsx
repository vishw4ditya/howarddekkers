import { useState } from 'react';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { siteData } from '../data/siteData';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

// Local-state login screen for authenticating before watching videos or submitting forms.
export function LoginScreen({ defaultEmail = '', onLogin, onGoRegister }) {
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!email.trim()) {
      next.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!password) {
      next.password = 'Password is required.';
    } else if (password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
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
    onLogin({ email: email.trim() });
  };

  const inputBase =
    'w-full min-h-[44px] rounded-2xl border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors';

  return (
    <div className="animate-screen-in px-4 pt-6 space-y-5 max-w-md mx-auto">
      <div className="flex flex-col items-center text-center space-y-2">
        <img
          src={siteData.brand.logoWhite}
          alt={siteData.brand.fullTitle}
          width={180}
          height={48}
          loading="eager"
          className="h-10 w-auto object-contain logo-primary"
        />
        <p className="text-xs text-ink-muted">{siteData.brand.fullTitle}</p>
      </div>

      <Card className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-ink">Welcome back</h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Log in to watch videos and submit requests.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          <div>
            <label htmlFor="login-email" className="block text-xs font-medium text-ink mb-1">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="Email"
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
            <label htmlFor="login-password" className="block text-xs font-medium text-ink mb-1">
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                }}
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

          <Button type="submit" fullWidth>
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>Log in</span>
          </Button>
        </form>

        <p className="text-center text-xs text-ink-muted pt-1">
          Don&apos;t have an account?{' '}
          <button
            type="button"
            onClick={onGoRegister}
            className="font-semibold text-primary hover:underline py-1"
          >
            Register
          </button>
        </p>
      </Card>
    </div>
  );
}
