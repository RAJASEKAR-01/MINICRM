import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Box, Button, IconButton, InputAdornment, Paper, Stack, TextField, Typography } from '@mui/material';
import { useAuth } from '../context/AuthContext';

export default function Login({ isSignup }) {
  const { login, signup } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const found = {};
    if (isSignup && !form.name.trim()) found.name = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'Enter a valid email';
    if (!form.password) found.password = 'Password is required';
    else if (isSignup && form.password.length < 8) found.password = 'Use at least 8 characters';
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try { await (isSignup ? signup(form) : login(form)); }
    catch (err) { setErrors({ api: err.message }); setBusy(false); }
  }

  const field = (name, label, props) => (
    <TextField label={label} value={form[name]} error={!!errors[name]} helperText={errors[name]}
      onChange={e => setForm({ ...form, [name]: e.target.value })} {...props} />
  );

  return (
    <Box minHeight="100vh" display="flex" alignItems="center" justifyContent="center" p={2}
      className="aurora">
      <Paper className="rise" elevation={8} sx={{ p: { xs: 3, sm: 5 }, width: 420, borderRadius: 4 }}>
        <Stack component="form" spacing={2} onSubmit={submit} noValidate>
          <Box textAlign="center">
            <Typography variant="h4" fontWeight={800}>MINI CRM</Typography>
            <Typography color="text.secondary">{isSignup ? 'Create your account' : 'Log in to your account'}</Typography>
          </Box>
          {errors.api && <Alert severity="error">{errors.api}</Alert>}
          {isSignup && field('name', 'Name', { autoComplete: 'name' })}
          {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
          {field('password', 'Password', {
            type: show ? 'text' : 'password',
            autoComplete: isSignup ? 'new-password' : 'current-password',
            InputProps: { endAdornment: (
              <InputAdornment position="end"><IconButton size="small" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</IconButton></InputAdornment>
            ) },
          })}
          <Button type="submit" variant="contained" size="large" disabled={busy}>
            {busy ? 'Please wait...' : isSignup ? 'Sign up' : 'Login'}
          </Button>
          <Typography textAlign="center" variant="body2">
            {isSignup ? 'Already have an account? ' : 'New here? '}
            <Link to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Log in' : 'Create an account'}</Link>
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
}
