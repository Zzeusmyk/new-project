import { useCallback, useState } from "react";

/**
 * useForm — tiny form state + validation helper.
 *
 *   const form = useForm(
 *     { email: "", password: "" },
 *     {
 *       email: (v) => !v ? "Required" : !/.+@.+\..+/.test(v) ? "Invalid email" : null,
 *       password: (v) => v.length < 8 ? "Min 8 characters" : null,
 *     }
 *   );
 *
 * Validates a field on blur and the whole form on submit.
 */
export function useForm(initial, validators = {}) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = useCallback(
    (name, value) => validators[name]?.(value, values) ?? null,
    [validators, values]
  );

  const setValue = useCallback(
    (name, value) => {
      setValues((v) => ({ ...v, [name]: value }));
      // Re-validate live once a field has been touched.
      setErrors((e) =>
        touched[name] ? { ...e, [name]: validateField(name, value) } : e
      );
    },
    [touched, validateField]
  );

  const handleChange = useCallback(
    (name) => (e) => setValue(name, e.target.value),
    [setValue]
  );

  const handleBlur = useCallback(
    (name) => () => {
      setTouched((t) => ({ ...t, [name]: true }));
      setErrors((er) => ({ ...er, [name]: validateField(name, values[name]) }));
    },
    [validateField, values]
  );

  const validateAll = useCallback(() => {
    const next = {};
    Object.keys(validators).forEach((name) => {
      next[name] = validateField(name, values[name]);
    });
    setErrors(next);
    setTouched(Object.keys(validators).reduce((a, k) => ((a[k] = true), a), {}));
    return Object.values(next).every((x) => !x);
  }, [validators, validateField, values]);

  const reset = useCallback(() => {
    setValues(initial);
    setErrors({});
    setTouched({});
  }, [initial]);

  return { values, errors, touched, handleChange, handleBlur, validateAll, reset, setValue };
}
