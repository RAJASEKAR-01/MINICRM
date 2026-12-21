import { useState } from 'react';
import { Button, Dialog, DialogContent, DialogTitle } from '@mui/material';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import EntryForm from '../components/EntryForm';
import { DataTable, Header, Status, Toast, useFetch } from '../components/common';

export default function Tasks() {
  const { user } = useAuth();
  const { data, loading, error, reload } = useFetch('/tasks');
  const users = useFetch('/users');
  const leads = useFetch('/leads?limit=100');
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const fields = [
    { name: 'title', label: 'Title' },
    { name: 'lead', label: 'Lead', options: (leads.data || []).map(l => [l._id, l.name]) },
    { name: 'assignedTo', label: 'Assigned User', options: (users.data || []).map(u => [u._id, u.name]) },
    { name: 'dueDate', label: 'Due Date', type: 'date' },
    { name: 'status', label: 'Status', options: [['Pending', 'Pending'], ['Completed', 'Completed']] },
  ];

  async function save(form) {
    await api.post('/tasks', form);
    setOpen(false);
    setToast({ text: 'Task added' });
    reload();
  }

  async function setStatus(task, status) {
    try {
      await api.patch(`/tasks/${task._id}/status`, { status });
      setToast({ text: 'Task updated' });
      reload();
    } catch (err) { setToast({ type: 'error', text: err.message }); }
  }

  const columns = [
    { label: 'Title', render: t => t.title },
    { label: 'Lead', render: t => t.lead?.name },
    { label: 'Due Date', render: t => new Date(t.dueDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', timeZone: 'UTC' }) },
    { label: 'Assigned To', render: t => t.assignedTo?.name },
    { label: 'Status', render: t => t.status },
    { label: 'Actions', render: t => {
      const done = t.status === 'Completed';
      return (
        <Button disabled={t.assignedTo?._id !== user._id} onClick={() => setStatus(t, done ? 'Pending' : 'Completed')}>
          {done ? 'Reopen' : 'Done'}
        </Button>);
    } },
  ];

  return (
    <>
      <Header title="Tasks"><Button variant="contained" onClick={() => setOpen(true)}>+ Add Task</Button></Header>
      <Status loading={loading} error={error || users.error || leads.error} />
      {data && <DataTable columns={columns} rows={data} empty="No tasks yet" />}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Add Task</DialogTitle>
        <DialogContent><EntryForm fields={fields} initial={{ status: 'Pending' }} onSave={save} onCancel={() => setOpen(false)} /></DialogContent>
      </Dialog>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
