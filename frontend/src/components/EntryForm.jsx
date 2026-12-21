import { useState } from 'react';
import { Alert, Button, MenuItem, Stack, TextField } from '@mui/material';

// Shared form: each field is { name, label, type?, options?: [[value, text]], optional? }
export default function EntryForm({ fields, initial = {}, onSave, onCancel }) {
  const [form, setForm] = useState(() => Object.fromEntries(fields.map(f => [f.name, initial[f.name] || ''])));
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const found = {};
    fields.forEach(f => {
      if (!f.optional && !form[f.name].trim()) found[f.name] = `${f.label} is required`;
      else if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(form[f.name])) found[f.name] = 'Enter a valid email';
    });
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try { await onSave(form); }
    catch (err) { setErrors({ api: err.message }); }
    setBusy(false);
  }

  return (
    <Stack component="form" spacing={2} onSubmit={submit} noValidate pt={1}>
      {errors.api && <Alert severity="error">{errors.api}</Alert>}
      {fields.map(f => (
        <TextField key={f.name} label={f.label} select={!!f.options} type={f.type} value={form[f.name]}
          error={!!errors[f.name]} helperText={errors[f.name]}
          InputLabelProps={f.type === 'date' ? { shrink: true } : undefined}
          onChange={e => setForm({ ...form, [f.name]: e.target.value })}>
          {f.options?.map(([value, text]) => <MenuItem key={value} value={value}>{text}</MenuItem>)}
        </TextField>
      ))}
      <Stack direction="row" spacing={2}>
        <Button type="submit" variant="contained" disabled={busy}>Save</Button>
        <Button onClick={onCancel}>Cancel</Button>
      </Stack>
    </Stack>
  );
}
