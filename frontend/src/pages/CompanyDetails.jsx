import { useParams } from 'react-router-dom';
import { Paper, Typography } from '@mui/material';
import { DataTable, Header, Status, useFetch } from '../components/common';

const columns = [
  { label: 'Name', render: l => l.name },
  { label: 'Email', render: l => l.email },
  { label: 'Status', render: l => l.status },
  { label: 'Assigned To', render: l => l.assignedTo?.name || '-' },
];

export default function CompanyDetails() {
  const { id } = useParams();
  const company = useFetch(`/companies/${id}`);
  const leads = useFetch(`/companies/${id}/leads`);
  return (
    <>
      <Header title={company.data?.name || 'Company'} />
      <Status loading={company.loading || leads.loading} error={company.error || leads.error} />
      {company.data && (
        <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
          <Typography>Industry: {company.data.industry}</Typography>
          <Typography>Location: {company.data.location}</Typography>
        </Paper>
      )}
      <Typography variant="h6" mb={1}>Associated Leads</Typography>
      {leads.data && <DataTable columns={columns} rows={leads.data} empty="No leads for this company" />}
    </>
  );
}
