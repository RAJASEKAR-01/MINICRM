import { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Button, Dialog, DialogActions, DialogTitle, MenuItem, Pagination, Stack, TextField } from '@mui/material';
import api from '../services/api';
import { DataTable, Header, Status, Toast, useFetch } from '../components/common';

export default function LeadsList() {
  // Search, filter and page live in the URL, so they survive refresh and back
  const [params, setParams] = useSearchParams();
  const search = params.get('search') || '', status = params.get('status') || '', page = Number(params.get('page')) || 1;
  const set = changes => setParams({ search, status, page: 1, ...changes }, { replace: true });
  const { data, pagination, loading, error, reload } = useFetch(`/leads?${new URLSearchParams({ search, status, page })}`);
  const [toDelete, setToDelete] = useState(null);
  const saved = useLocation().state?.saved;
  const [toast, setToast] = useState(saved ? { text: 'Lead saved' } : null);

  async function run(action, text) {
    try {
      await action();
      setToast({ text });
      reload();
    } catch (err) { setToast({ type: 'error', text: err.message }); }
  }

  function remove() {
    const { _id } = toDelete;
    setToDelete(null);
    run(async () => {
      await api.delete(`/leads/${_id}`);
      if (data.length === 1 && page > 1) set({ page: page - 1 });
    }, 'Lead deleted');
  }

  const columns = [
    { label: 'Name', render: l => l.name },
    { label: 'Email', render: l => l.email },
    { label: 'Status', render: l => (
      <TextField select size="small" variant="standard" value={l.status}
        onChange={e => run(() => api.patch(`/leads/${l._id}/status`, { status: e.target.value }), 'Status updated')}>
        {['New', 'Contacted', 'Lost'].map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
      </TextField>) },
    { label: 'Assigned To', render: l => l.assignedTo?.name || '-' },
    { label: 'Actions', render: l => (
      <Stack direction="row">
        <Button component={Link} to={`/leads/${l._id}/edit`}>Edit</Button>
        <Button color="error" onClick={() => setToDelete(l)}>Delete</Button>
      </Stack>) },
  ];

  return (
    <>
      <Header title="Leads" />
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mb={2}>
        <TextField size="small" label="Search name or email" value={search} onChange={e => set({ search: e.target.value })} />
        <TextField size="small" select label="Status" value={status} onChange={e => set({ status: e.target.value })} sx={{ minWidth: 150 }}>
          {['', 'New', 'Contacted', 'Lost'].map(s => <MenuItem key={s} value={s}>{s || 'All'}</MenuItem>)}
        </TextField>
        <Button component={Link} to="/leads/new" variant="contained" sx={{ ml: { sm: 'auto !important' } }}>+ Add Lead</Button>
      </Stack>
      <Status loading={loading} error={error} />
      {data && <DataTable columns={columns} rows={data} empty="No leads found" />}
      <Pagination sx={{ mt: 2 }} count={pagination?.totalPages || 1} page={page} onChange={(e, p) => set({ page: p })} />
      <Dialog open={!!toDelete} onClose={() => setToDelete(null)}>
        <DialogTitle>Delete {toDelete?.name}?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setToDelete(null)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={remove}>Delete</Button>
        </DialogActions>
      </Dialog>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
