import { useState } from 'react';
import { 
  Card, CardContent, CardMedia, Typography, Box, Button, 
  Stack, Divider, Chip, Snackbar, Alert 
} from '@mui/material';
import { 
  ContentCopy as CopyIcon, 
  Edit as EditIcon, 
  Delete as DeleteIcon,
  Badge as BadgeIcon,
  Home as HomeIcon,
  Fingerprint as CnpIcon
} from '@mui/icons-material';

export default function PersonDetails({ person, onEdit, onDelete }) {
  const [toastOpen, setToastOpen] = useState(false);

  const copyText = () => {
    const s = `${person.nume}, domiciliat la ${person.adresa}, posesor CI ${person.serie || '-'} ${person.numar || '-'}.`;
    navigator.clipboard.writeText(s);
    setToastOpen(true);
  };

  return (
    <>
      <Card elevation={4} sx={{ border: '1px solid rgba(255,255,255,0.05)' }}>
        <CardContent>
          <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={3}>
            <Box>
              <Typography variant="overline" color="primary">Detalii Persoană</Typography>
              <Typography variant="h4" fontWeight="700">{person.nume}</Typography>
              <Chip 
                icon={<CnpIcon />} 
                label={`CNP: ${person.cnp}`} 
                size="small" 
                sx={{ mt: 1, bgcolor: 'rgba(255,255,255,0.05)' }} 
              />
            </Box>
            {person.pozaAct && (
              <CardMedia
                component="img"
                sx={{ width: 100, height: 100, borderRadius: 2, objectFit: 'cover' }}
                image={person.pozaAct}
                alt={person.nume}
              />
            )}
          </Box>

          <Divider sx={{ my: 2 }} />

          <Stack spacing={2}>
            <Box display="flex" gap={2} alignItems="center">
              <HomeIcon color="action" />
              <Box>
                <Typography variant="caption" color="text.secondary">Adresa</Typography>
                <Typography variant="body1">{person.adresa}</Typography>
              </Box>
            </Box>
            
            <Box display="flex" gap={2} alignItems="center">
              <BadgeIcon color="action" />
              <Box>
                <Typography variant="caption" color="text.secondary">Act Identitate</Typography>
                <Typography variant="body1">
                  {person.serie ? `${person.serie} ${person.numar}` : 'Nespecificat'} 
                  {person.emitent && ` (${person.emitent})`}
                </Typography>
              </Box>
            </Box>
          </Stack>

          <Stack direction="row" spacing={2} mt={4}>
            <Button variant="outlined" startIcon={<CopyIcon />} onClick={copyText}>
              Copiaza
            </Button>
            <Button variant="contained" color="primary" startIcon={<EditIcon />} onClick={onEdit}>
              Editeaza
            </Button>
            <Button variant="contained" color="error" startIcon={<DeleteIcon />} onClick={onDelete}>
              Sterge
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Snackbar open={toastOpen} autoHideDuration={3000} onClose={() => setToastOpen(false)}>
        <Alert severity="success" variant="filled">
          Datele au fost copiate în clipboard!
        </Alert>
      </Snackbar>
    </>
  );
}