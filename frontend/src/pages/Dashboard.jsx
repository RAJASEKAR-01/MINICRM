import { useEffect, useState } from 'react';
import { Box, Paper, Typography } from '@mui/material';
import { Header, Status, useFetch } from '../components/common';

const cards = [['Total Leads', 'totalLeads'], ['Qualified Leads', 'qualifiedLeads'], ['Tasks Due Today', 'tasksDueToday'], ['Completed Tasks', 'completedTasks']];

// Counts from 0 up to the real value
function CountUp({ value }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    let frame, start;
    const step = time => {
      start ??= time;
      const progress = Math.min((time - start) / 900, 1);
      setShown(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return shown;
}

export default function Dashboard() {
  const { data, loading, error } = useFetch(`/dashboard/stats?today=${new Date().toLocaleDateString('en-CA')}`);
  return (
    <>
      <Header title="Dashboard" />
      <Status loading={loading} error={error} />
      {data && (
        <Box className="stagger" display="grid" gridTemplateColumns={{ xs: '1fr', sm: '1fr 1fr' }} gap={2}>
          {cards.map(([label, key]) => (
            <Paper key={key} variant="outlined" className="lift" sx={{ p: 3, borderTop: '4px solid', borderTopColor: 'primary.main' }}>
              <Typography color="text.secondary">{label}</Typography>
              <Typography variant="h4"><CountUp value={data[key]} /></Typography>
            </Paper>
          ))}
        </Box>
      )}
    </>
  );
}
