import { useState } from 'react';
import { siteData } from '../../data/siteData';
import { Button } from './Button';

const INITIAL_VALUES = {
  firstName: '',
  lastName: '',
  email: '',
  mobile: '',
  message: '',
  consent: false,
};

// Shared website contact form used in both ContactFormSheet and ChatScreen ("Let's talk").
export function ContactForm({ onSubmit, idPrefix = 'contact' }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});

  const fields = siteData.contactForm.fields;

  const validate = () => {
    const nextErrors = {};
    if (!values.firstName.trim()) nextErrors.firstName = `${fields.firstName} is required.`;
    if (!values.lastName.trim()) nextErrors.lastName = `${fields.lastName} is required.`;
    if (!values.email.trim()) {
      nextErrors.email = `${fields.email} is required.`;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = values.mobile.replace(/\D/g, '');
    if (!values.mobile.trim()) {
      nextErrors.mobile = `${fields.mobile} is required.`;
    } else if (digits.length < 7) {
      nextErrors.mobile = 'Please enter a valid mobile number.';
    }
    if (!values.message.trim()) nextErrors.message = 'Please share how Howard can help you.';
    if (!values.consent) nextErrors.consent = 'Please select the agreement checkbox to continue.';
    return nextErrors;
  };

  const handleChange = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      mobile: values.mobile.trim(),
      message: values.message.trim(),
      consent: values.consent,
    });
    setValues(INITIAL_VALUES);
    setErrors({});
  };

  const inputBaseClass =
    'w-full min-h-[44px] rounded-2xl border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
      <div className="grid grid-cols-1 tablet:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor={`${idPrefix}-firstName`}
            className="block text-xs font-medium text-ink mb-1"
          >
            {fields.firstName}
          </label>
          <input
            id={`${idPrefix}-firstName`}
            type="text"
            autoComplete="given-name"
            value={values.firstName}
            onChange={(e) => handleChange('firstName', e.target.value)}
            placeholder={fields.firstName}
            aria-invalid={Boolean(errors.firstName)}
            className={`${inputBaseClass} ${errors.firstName ? 'border-danger' : 'border-border'}`}
          />
          {errors.firstName && (
            <p role="alert" className="mt-1 text-xs text-danger">
              {errors.firstName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-lastName`}
            className="block text-xs font-medium text-ink mb-1"
          >
            {fields.lastName}
          </label>
          <input
            id={`${idPrefix}-lastName`}
            type="text"
            autoComplete="family-name"
            value={values.lastName}
            onChange={(e) => handleChange('lastName', e.target.value)}
            placeholder={fields.lastName}
            aria-invalid={Boolean(errors.lastName)}
            className={`${inputBaseClass} ${errors.lastName ? 'border-danger' : 'border-border'}`}
          />
          {errors.lastName && (
            <p role="alert" className="mt-1 text-xs text-danger">
              {errors.lastName}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-email`} className="block text-xs font-medium text-ink mb-1">
          {fields.email}
        </label>
        <input
          id={`${idPrefix}-email`}
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder={fields.email}
          aria-invalid={Boolean(errors.email)}
          className={`${inputBaseClass} ${errors.email ? 'border-danger' : 'border-border'}`}
        />
        {errors.email && (
          <p role="alert" className="mt-1 text-xs text-danger">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${idPrefix}-mobile`} className="block text-xs font-medium text-ink mb-1">
          {fields.mobile}
        </label>
        <input
          id={`${idPrefix}-mobile`}
          type="tel"
          autoComplete="tel"
          value={values.mobile}
          onChange={(e) => handleChange('mobile', e.target.value)}
          placeholder={fields.mobile}
          aria-invalid={Boolean(errors.mobile)}
          className={`${inputBaseClass} ${errors.mobile ? 'border-danger' : 'border-border'}`}
        />
        {errors.mobile && (
          <p role="alert" className="mt-1 text-xs text-danger">
            {errors.mobile}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${idPrefix}-message`} className="block text-xs font-medium text-ink mb-1">
          {fields.message}
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={3}
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder={fields.message}
          aria-invalid={Boolean(errors.message)}
          className={`w-full rounded-2xl border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors resize-none ${
            errors.message ? 'border-danger' : 'border-border'
          }`}
        />
        {errors.message && (
          <p role="alert" className="mt-1 text-xs text-danger">
            {errors.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-2.5 cursor-pointer py-1">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => handleChange('consent', e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            className="mt-0.5 w-5 h-5 rounded border-border text-primary accent-primary shrink-0"
          />
          <span className="text-xs text-ink-muted leading-relaxed">{fields.consent}</span>
        </label>
        {errors.consent && (
          <p role="alert" className="mt-1 text-xs text-danger">
            {errors.consent}
          </p>
        )}
      </div>

      <Button type="submit" fullWidth>
        {siteData.contactForm.submitLabel}
      </Button>
    </form>
  );
}
