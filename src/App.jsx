import { useState, useEffect, useMemo } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { 
  Container, Box, Typography, TextField, Button, List, ListItemButton, 
  ListItemText, ListItemAvatar, Avatar, Paper, Grid, InputAdornment, Divider 
} from '@mui/material';
import { Add as AddIcon, Search as SearchIcon, Person as PersonIcon, Logout } from '@mui/icons-material';
import axios from 'axios';

import PersonDialog from './components/PersonDialog';
import PersonDetails from './components/PersonDetails';
import Login from './components/Login';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: { default: '#0f1724', paper: '#1e293b' },
    primary: { main: '#4f46e5' },
  },
  typography: { fontFamily: 'Inter, sans-serif' },
  shape: { borderRadius: 8 },
});

export default function App() {
  const [user, setUser] = useState(null);
  const [persons, setPersons] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [dialogPerson, setDialogPerson] = useState(null);

  useEffect(() => {
    if (user) {
        fetchData();
    }
  }, [user]);

  const fetchData = async () => {
      try {
          const res = await axios.get('http://localhost:3001/api/persons');
          setPersons(res.data);
      } catch (err) {
          console.error("Eroare la incarcare date:", err);
      }
  };

  const filtered = useMemo(() => 
    persons.filter(p => p.nume.toLowerCase().includes(search.toLowerCase())), 
  [persons, search]);

  const savePerson = async (data) => {
    try {
        if (data.id) {
            await axios.put(`http://localhost:3001/api/persons/${data.id}`, data);
            setPersons(persons.map(p => p.id === data.id ? data : p));
            if (selected?.id === data.id) setSelected(data);
        } else {
            const res = await axios.post('http://localhost:3001/api/persons', data);
            setPersons([...persons, res.data]);
        }
        setDialogPerson(null);
    } catch (err) {
        alert("Eroare la salvare! Verifica consola.");
    }
  };

  const deletePerson = async (id) => {
      if(!window.confirm("Sigur stergi?")) return;
      try {
          await axios.delete(`http://localhost:3001/api/persons/${id}`);
          setPersons(persons.filter(p => p.id !== id));
          setSelected(null);
      } catch (err) {
          alert("Eroare la stergere!");
      }
  };

  if (!user) {
      return (
        <ThemeProvider theme={darkTheme}>
            <CssBaseline />
            <Login onLogin={(u) => setUser(u)} />
        </ThemeProvider>
      );
  }

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar variant="rounded" sx={{ bgcolor: 'primary.main' }}>GP</Avatar>
            <Typography variant="h5" fontWeight="700">Gestiune Persoane</Typography>
          </Box>
          <Box display="flex" gap={2}>
              <Button variant="outlined" color="error" startIcon={<Logout/>} onClick={() => setUser(null)}>
                  Logout
              </Button>
              <Button variant="contained" startIcon={<AddIcon />} onClick={() => setDialogPerson({})}>
                Adauga Persoana
              </Button>
          </Box>
        </Box>

        <Grid container spacing={3}>
          {/* Lista (Stanga) */}
          <Grid item xs={12} md={5}>
            <Paper elevation={0} sx={{ border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
              <Box p={2}>
                <TextField 
                  fullWidth placeholder="Cauta..." variant="outlined" size="small"
                  value={search} onChange={e => setSearch(e.target.value)}
                  InputProps={{ startAdornment: (<InputAdornment position="start"><SearchIcon color="action"/></InputAdornment>) }}
                />
              </Box>
              <Divider />
              <List sx={{ maxHeight: '60vh', overflow: 'auto' }}>
                {filtered.map(p => (
                  <ListItemButton 
                    key={p.id} selected={selected?.id === p.id} onClick={() => setSelected(p)}
                  >
                    <ListItemAvatar>
                      <Avatar src={p.pozaAct}><PersonIcon /></Avatar>
                    </ListItemAvatar>
                    <ListItemText primary={p.nume} secondary={p.cnp} />
                  </ListItemButton>
                ))}
              </List>
            </Paper>
          </Grid>

          {/* Detalii (Dreapta) */}
          <Grid item xs={12} md={7}>
            {selected ? (
              <PersonDetails 
                person={selected} 
                onEdit={() => setDialogPerson(selected)} 
                onDelete={() => deletePerson(selected.id)} 
              />
            ) : (
              <Paper sx={{ p: 4, textAlign: 'center', color: 'text.secondary', border: '1px dashed grey' }}>
                Selecteaza o persoana
              </Paper>
            )}
          </Grid>
        </Grid>

        <PersonDialog 
          open={!!dialogPerson} person={dialogPerson || {}} 
          onClose={() => setDialogPerson(null)} onSave={savePerson} 
        />

      </Container>
    </ThemeProvider>
  );
}