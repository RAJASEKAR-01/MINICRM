import { useEffect, useState } from 'react';
import { Alert, Box, CircularProgress, Paper, Snackbar, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import api from '../services/api';

// GET a URL and keep loading / error state
export function useFetch(url) {
  const [state, setState] = useState({ loading: true });
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let active = true;
    setState(s => ({ ...s, loading: true }));
    api.get(url)
      .then(res => active && setState({ ...res, loading: false }))
      .catch(err => active && setState({ error: err.message, loading: false }));
    return () => { active = false; };
  }, [url, version]);
  return { ...state, reload: () => setVersion(v => v + 1) };
}

export const Header = ({ title, children }) => (
  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
    <Typography variant="h5">{title}</Typography>{children}
  </Stack>
);

export function Status({ loading, error }) {
  if (error) return <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>;
  return loading ? <Box textAlign="center" py={3}><CircularProgress /></Box> : null;
}

export const Toast = ({ toast, onClose }) => (
  <Snackbar open={!!toast} autoHideDuration={3000} onClose={onClose}>
    {toast ? <Alert severity={toast.type || 'success'} variant="filled">{toast.text}</Alert> : undefined}
  </Snackbar>
);

export const DataTable = ({ columns, rows = [], empty }) => (
  <TableContainer component={Paper} variant="outlined">
    <Table size="small">
      <TableHead><TableRow>{columns.map(c => <TableCell key={c.label}><b>{c.label}</b></TableCell>)}</TableRow></TableHead>
      <TableBody>
        {rows.map(row => (
          <TableRow key={row._id} hover>{columns.map(c => <TableCell key={c.label}>{c.render(row)}</TableCell>)}</TableRow>
        ))}
        {!rows.length && <TableRow><TableCell colSpan={columns.length} align="center">{empty}</TableCell></TableRow>}
      </TableBody>
    </Table>
  </TableContainer>
);
