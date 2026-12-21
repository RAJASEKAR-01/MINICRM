import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import App from './App';
import './styles.css';

const theme = createTheme({
  palette: { primary: { main: '#4f46e5' }, text: { primary: '#161a3a' }, background: { default: '#f5f6fd' } },
  typography: { fontFamily: "'Manrope', system-ui, sans-serif", h5: { fontWeight: 800 }, button: { textTransform: 'none', fontWeight: 700 } },
  shape: { borderRadius: 10 },
  components: {
    MuiTableHead: { styleOverrides: { root: { background: '#eeeefe' } } },
    MuiTableCell: { styleOverrides: { root: { padding: '12px 16px' } } },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <BrowserRouter><AuthProvider><App /></AuthProvider></BrowserRouter>
  </ThemeProvider>
);
