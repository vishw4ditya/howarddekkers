import { useState } from 'react';
import { siteData } from '../../data/siteData';
import { Button } from './Button';
import { FormField } from './FormField';

const INITIAL_VALUES = {
  firstName: '',
  lastName: '',
  email: '',
  mobile: '',
  preferredMethod: siteData.contactForm.preferredMethods[0],
  preferredTime: siteData.contactForm.preferredTimes[0],
  message: '',
  consent: false,
};

// Shared contact & Zoom request form with preferred method/time and transparent local-preview behavior.
export function ContactForm({
  onSubmit,
  idPrefix = 'contact',
  showBookingPreferences = true,
  submitLabel,
  initialMessage = '',
}) {
  const [values, setValues] = useState({ ...INITIAL_VALUES, message: initialMessage });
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
      preferredMethod: values.preferredMethod,
      preferredTime: values.preferredTime,
      message: values.message.trim(),
      consent: values.consent,
    });
    setValues(INITIAL_VALUES);
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
      <div className="grid grid-cols-1 tablet:grid-cols-2 gap-3">
        <FormField
          id={`${idPrefix}-firstName`}
          label={fields.firstName}
          type="text"
          autoComplete="given-name"
          value={values.firstName}
          onChange={(e) => handleChange('firstName', e.target.value)}
          placeholder={fields.firstName}
          error={errors.firstName}
        />

        <FormField
          id={`${idPrefix}-lastName`}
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
        id={`${idPrefix}-email`}
        label={fields.email}
        type="email"
        autoComplete="email"
        value={values.email}
        onChange={(e) => handleChange('email', e.target.value)}
        placeholder={fields.email}
        error={errors.email}
      />

      <FormField
        id={`${idPrefix}-mobile`}
        label={fields.mobile}
        type="tel"
        autoComplete="tel"
        value={values.mobile}
        onChange={(e) => handleChange('mobile', e.target.value)}
        placeholder={fields.mobile}
        error={errors.mobile}
      />

      {showBookingPreferences && (
        <div className="grid grid-cols-1 tablet:grid-cols-2 gap-3">
          <FormField
            id={`${idPrefix}-method`}
            as="select"
            label={fields.preferredMethod}
            value={values.preferredMethod}
            onChange={(e) => handleChange('preferredMethod', e.target.value)}
          >
            {siteData.contactForm.preferredMethods.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </FormField>

          <FormField
            id={`${idPrefix}-time`}
            as="select"
            label={fields.preferredTime}
            value={values.preferredTime}
            onChange={(e) => handleChange('preferredTime', e.target.value)}
          >
            {siteData.contactForm.preferredTimes.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </FormField>
        </div>
      )}

      <FormField
        id={`${idPrefix}-message`}
        as="textarea"
        rows={3}
        label={fields.message}
        value={values.message}
        onChange={(e) => handleChange('message', e.target.value)}
        placeholder={fields.message}
        error={errors.message}
      />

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
        {submitLabel || siteData.contactForm.submitLabel}
      </Button>
    </form>
  );
}
