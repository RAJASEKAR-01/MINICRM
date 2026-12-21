import { Link } from 'react-router-dom';
import { Box, Button, Chip, Container, Paper, Stack, Typography } from '@mui/material';

const sample = [['Ravi', 'ABC Corp', 'New', 'info'], ['Meena', 'Kovai Textiles', 'Contacted', 'success'], ['Karthik', 'Nila Foods', 'New', 'info']];
const features = [
  ['Leads', 'Search, filter and update every enquiry in one list.'],
  ['Companies', 'See each company with the leads that belong to it.'],
  ['Tasks', 'Assign follow-ups and mark them done when finished.'],
];

export default function Landing() {
  return (
    <Box minHeight="100vh" className="aurora" color="white">
      <Container sx={{ py: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" fontWeight={800}>Mini CRM</Typography>
          <Button component={Link} to="/login" color="inherit">Login</Button>
        </Stack>

        <Box display="grid" gridTemplateColumns={{ xs: '1fr', md: '1.1fr 1fr' }} gap={6} alignItems="center" py={{ xs: 6, md: 11 }}>
          <Box className="rise">
            <Typography component="h1" fontWeight={800} fontSize={{ xs: 38, md: 56 }} lineHeight={1.1}>Never lose track of a <span className="shine">lead</span> again</Typography>
            <Typography color="#c7c9f2" fontSize={18} my={3} maxWidth={480}>Keep your leads, companies and follow-up tasks together, so your team knows who to call next.</Typography>
            <Button component={Link} to="/signup" variant="contained" size="large">Create free account</Button>
          </Box>
          <Stack spacing={2} className="float">
            <Typography color="#c7c9f2">Sample leads</Typography>
            <Stack spacing={2} className="stagger">
              {sample.map(([name, company, status, color]) => (
                <Paper key={name} sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box><Typography fontWeight={700}>{name}</Typography><Typography variant="body2" color="text.secondary">{company}</Typography></Box>
                  <Chip label={status} color={color} size="small" />
                </Paper>
              ))}
            </Stack>
          </Stack>
        </Box>

        <Box className="stagger" display="grid" gridTemplateColumns={{ xs: '1fr', md: 'repeat(3, 1fr)' }} gap={3} pb={4}>
          {features.map(([title, text]) => (
            <Box key={title} borderTop="2px solid #fbbf24" pt={2}>
              <Typography variant="h6" fontWeight={700}>{title}</Typography>
              <Typography color="#c7c9f2">{text}</Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
