import { type ReactNode, useId, useState } from 'react';
import type { Text } from '@/data/types';
import { langs } from '@/lib/i18n/langs';

const langNames = { hu: 'Венгерский', en: 'Английский', de: 'Немецкий', ru: 'Русский' };

type FieldProps = { label: string; hint?: ReactNode; error?: string };
type InputProps = FieldProps & {
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'url' | 'tel' | 'date' | 'number' | 'password';
  placeholder?: string;
  readOnly?: boolean;
};

function Note({ id, hint, error }: { id: string } & Omit<FieldProps, 'label'>) {
  if (!error && !hint) return null;
  return (
    <small id={id} className={error ? 'bad' : undefined}>
      {error ?? hint}
    </small>
  );
}
export function Input({ label, hint, error, value, onChange, type = 'text', ...rest }: InputProps) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        step={type === 'number' ? 'any' : undefined}
        value={value}
        autoComplete="off"
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? `${id}-note` : undefined}
        onChange={(e) => onChange(e.target.value)}
        {...rest}
      />
      <Note id={`${id}-note`} hint={hint} error={error} />
    </div>
  );
}
const parseNumber = (text: string) => (text === '' ? null : Number(text));

/** Whole or decimal number. An empty field means "unknown". */
export function NumberInput({
  value,
  onChange,
  ...rest
}: FieldProps & { value: number | null; onChange: (value: number | null) => void }) {
  // The text is kept as typed. Rebuilding it from the number would turn "19.0" into "19" before "19.05" is finished
  const [text, setText] = useState(value === null ? '' : String(value));
  const shown = parseNumber(text) === value ? text : value === null ? '' : String(value);
  return (
    <Input
      {...rest}
      type="number"
      value={shown}
      onChange={(v) => {
        setText(v);
        onChange(parseNumber(v));
      }}
    />
  );
}
export function Select<T extends string>({
  label,
  hint,
  error,
  value,
  options,
  onChange,
  disabled,
}: FieldProps & {
  value: T;
  options: readonly (readonly [T, string])[];
  onChange: (value: T) => void;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? `${id}-note` : undefined}
        onChange={(e) => onChange(e.target.value as T)}
      >
        {options.map(([key, text]) => (
          <option key={key} value={key}>
            {text}
          </option>
        ))}
      </select>
      <Note id={`${id}-note`} hint={hint} error={error} />
    </div>
  );
}
export function YesNo({
  value,
  onChange,
  ...rest
}: FieldProps & { value: boolean | null; onChange: (value: boolean | null) => void }) {
  return (
    <Select
      {...rest}
      value={value === null ? 'unknown' : value ? 'yes' : 'no'}
      options={[
        ['unknown', 'Неизвестно'],
        ['yes', 'Да'],
        ['no', 'Нет'],
      ]}
      onChange={(v) => onChange(v === 'unknown' ? null : v === 'yes')}
    />
  );
}
export function Check({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  );
}
export function TextInput({
  label,
  hint,
  error,
  value,
  onChange,
}: FieldProps & { value: Text; onChange: (value: Text) => void }) {
  const id = useId();
  return (
    <fieldset className="texts" aria-describedby={error || hint ? `${id}-note` : undefined}>
      <legend>{label}</legend>
      <Note id={`${id}-note`} hint={hint} error={error} />
      {langs.map((l) => (
        <div key={l}>
          <label htmlFor={`${id}-${l}`}>{langNames[l]}</label>
          <textarea
            id={`${id}-${l}`}
            lang={l}
            rows={2}
            value={value[l]}
            aria-invalid={Boolean(error) && !value[l].trim()}
            onChange={(e) => onChange({ ...value, [l]: e.target.value })}
          />
        </div>
      ))}
    </fieldset>
  );
}
/** Asks for the second click instead of opening a browser dialog. */
export function ConfirmButton({
  children,
  question,
  needed = true,
  disabled,
  onConfirm,
}: {
  children: ReactNode;
  question: string;
  needed?: boolean;
  disabled?: boolean;
  onConfirm: () => void;
}) {
  const [asking, setAsking] = useState(false);
  if (!asking)
    return (
      <button
        type="button"
        className="btn"
        disabled={disabled}
        onClick={() => (needed ? setAsking(true) : onConfirm())}
      >
        {children}
      </button>
    );
  return (
    <span className="confirm" role="group" aria-label={question}>
      <strong>{question}</strong>
      <button type="button" className="btn danger" autoFocus disabled={disabled} onClick={onConfirm}>
        Да
      </button>
      <button type="button" className="btn" onClick={() => setAsking(false)}>
        Нет
      </button>
    </span>
  );
}
