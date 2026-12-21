import { useNavigate, useParams } from 'react-router-dom';
import { Paper } from '@mui/material';
import api from '../services/api';
import EntryForm from '../components/EntryForm';
import { Header, Status, useFetch } from '../components/common';

export default function LeadForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const users = useFetch('/users');
  const companies = useFetch('/companies');
  const lead = useFetch(id ? `/leads/${id}` : '/auth/me');
  const error = users.error || companies.error || lead.error;
  const ready = users.data && companies.data && lead.data;

  const fields = ready && [
    { name: 'name', label: 'Name' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'phone', label: 'Phone' },
    { name: 'status', label: 'Status', options: ['New', 'Contacted', 'Lost'].map(s => [s, s]) },
    { name: 'assignedTo', label: 'Assigned To', options: users.data.map(u => [u._id, u.name]) },
    { name: 'company', label: 'Company', optional: true, options: [['', 'None'], ...companies.data.map(c => [c._id, c.name])] },
  ];

  async function save(form) {
    await (id ? api.put(`/leads/${id}`, form) : api.post('/leads', form));
    navigate('/leads', { state: { saved: true } });
  }

  return (
    <>
      <Header title={id ? 'Edit Lead' : 'Add Lead'} />
      <Status loading={!ready && !error} error={error} />
      {ready && (
        <Paper variant="outlined" sx={{ p: 3, maxWidth: 520 }}>
          <EntryForm fields={fields} initial={id ? lead.data : { status: 'New' }} onSave={save} onCancel={() => navigate('/leads')} />
        </Paper>
      )}
    </>
  );
}
