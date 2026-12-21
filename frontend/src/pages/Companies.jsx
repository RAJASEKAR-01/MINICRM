import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Dialog, DialogContent, DialogTitle } from '@mui/material';
import api from '../services/api';
import EntryForm from '../components/EntryForm';
import { DataTable, Header, Status, Toast, useFetch } from '../components/common';

const fields = [{ name: 'name', label: 'Company Name' }, { name: 'industry', label: 'Industry' }, { name: 'location', label: 'Location' }];
const columns = [
  { label: 'Company Name', render: c => <Link to={`/companies/${c._id}`}>{c.name}</Link> },
  { label: 'Industry', render: c => c.industry },
  { label: 'Location', render: c => c.location },
];

export default function Companies() {
  const { data, loading, error, reload } = useFetch('/companies');
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);

  async function save(form) {
    await api.post('/companies', form);
    setOpen(false);
    setToast({ text: 'Company added' });
    reload();
  }

  return (
    <>
      <Header title="Companies"><Button variant="contained" onClick={() => setOpen(true)}>+ Add Company</Button></Header>
      <Status loading={loading} error={error} />
      {data && <DataTable columns={columns} rows={data} empty="No companies yet" />}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Add Company</DialogTitle>
        <DialogContent><EntryForm fields={fields} onSave={save} onCancel={() => setOpen(false)} /></DialogContent>
      </Dialog>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
