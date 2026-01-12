import { useState, useEffect } from "react";
import { 
  Dialog, DialogTitle, DialogContent, DialogActions, 
  TextField, Button, Box, IconButton, Typography 
} from '@mui/material';
import { PhotoCamera, Close as CloseIcon } from '@mui/icons-material';

export default function PersonDialog({ open, person, onClose, onSave }) {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setForm({ ...person });
      setErrors({});
    }
  }, [open, person]);

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
  };

  const handleImage = (e) => {
    const f = e.target.files[0];
    if (f) {
      const r = new FileReader();
      r.onload = () => setForm(prev => ({ ...prev, pozaAct: r.result }));
      r.readAsDataURL(f);
    }
  };

  const validate = () => {
    let tempErrors = {};
    if (!form.nume) tempErrors.nume = "Numele este obligatoriu";
    if (!form.cnp) {
        tempErrors.cnp = "CNP lipsa";
    } else if (!/^[0-9]{13}$/.test(form.cnp)) {
        tempErrors.cnp = "CNP trebuie să aibă 13 cifre";
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSave(form);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {form.id ? "Editeaza Persoana" : "Adauga Persoana"}
        <IconButton onClick={onClose}><CloseIcon /></IconButton>
      </DialogTitle>
      
      <DialogContent dividers>
        <Box display="flex" flexDirection="column" gap={2} mt={1}>
          <TextField
            label="Nume Complet"
            value={form.nume || ''}
            onChange={e => handleChange('nume', e.target.value)}
            error={!!errors.nume}
            helperText={errors.nume}
            fullWidth
          />
          <TextField
            label="CNP"
            value={form.cnp || ''}
            onChange={e => handleChange('cnp', e.target.value)}
            error={!!errors.cnp}
            helperText={errors.cnp}
            fullWidth
          />
          <TextField
            label="Adresa"
            value={form.adresa || ''}
            onChange={e => handleChange('adresa', e.target.value)}
            fullWidth
            multiline
            rows={2}
          />
          
          <Box display="flex" gap={2}>
             <TextField
                label="Serie CI"
                value={form.serie || ''}
                onChange={e => handleChange('serie', e.target.value)}
                sx={{ width: '30%' }}
             />
             <TextField
                label="Numar CI"
                value={form.numar || ''}
                onChange={e => handleChange('numar', e.target.value)}
                sx={{ width: '70%' }}
             />
          </Box>

          {/* Upload Imagine */}
          <Box 
            sx={{ 
                border: '1px dashed rgba(255,255,255,0.2)', 
                borderRadius: 2, p: 2, textAlign: 'center' 
            }}
          >
            {form.pozaAct && (
                <Box mb={2}>
                    <img src={form.pozaAct} alt="Preview" style={{ maxHeight: 100, borderRadius: 4 }} />
                </Box>
            )}
            <Button component="label" variant="outlined" startIcon={<PhotoCamera />}>
              Incarca Poza Act
              <input hidden accept="image/*" type="file" onChange={handleImage} />
            </Button>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} color="inherit">Anuleaza</Button>
        <Button onClick={handleSubmit} variant="contained">
            Salveaza
        </Button>
      </DialogActions>
    </Dialog>
  );
}