import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Box, Button, List, ListItemButton, Stack, Typography } from '@mui/material';
import { useAuth } from '../context/AuthContext';

const links = [['Dashboard', '/dashboard'], ['Leads', '/leads'], ['Companies', '/companies'], ['Tasks', '/tasks']];

export default function MainLayout() {
  const { user, logout } = useAuth();
  return (
    <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} minHeight="100vh">
      <Box component="nav" width={{ sm: 200 }} flexShrink={0} className="side" color="white">
        <Typography variant="h6" p={2}>Mini CRM</Typography>
        <List sx={{ display: 'flex', flexDirection: { xs: 'row', sm: 'column' }, overflowX: 'auto' }}>
          {links.map(([label, to]) => (
            <ListItemButton key={to} component={NavLink} to={to} 
              sx={{ flexGrow: 0, mx: 1, mb: 0.5, borderRadius: 2, transition: '.2s', '&:hover': { bgcolor: '#ffffff14' }, '&.active': { bgcolor: 'primary.main' } }}>{label}</ListItemButton>
          ))}
        </List>
      </Box>
      <Box flex={1} minWidth={0}>
        <Stack direction="row" justifyContent="flex-end" alignItems="center" spacing={2} p={1.5} bgcolor="white" borderBottom="1px solid #ddd">
          <Typography>{user.name}</Typography>
          <Button variant="outlined" size="small" onClick={logout}>Logout</Button>
        </Stack>
        <Box component="main" key={useLocation().pathname} className="rise" p={{ xs: 2, md: 4 }}><Outlet /></Box>
      </Box>
    </Box>
  );
}
