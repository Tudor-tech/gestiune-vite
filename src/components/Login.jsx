import { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Alert } from '@mui/material';
import axios from 'axios';

export default function Login({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:3001/api/login', { username, password });
            onLogin(res.data.user);
        } catch (err) {
            setError('Username sau parola gresite (incerca admin/admin)');
        }
    };

    return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="#0f1724">
            <Card sx={{ minWidth: 300, p: 2 }}>
                <CardContent>
                    <Typography variant="h5" gutterBottom textAlign="center">Admin Login</Typography>
                    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
                    <form onSubmit={handleSubmit}>
                        <TextField 
                            label="Username" fullWidth margin="normal" 
                            value={username} onChange={e => setUsername(e.target.value)} 
                        />
                        <TextField 
                            label="Password" type="password" fullWidth margin="normal" 
                            value={password} onChange={e => setPassword(e.target.value)} 
                        />
                        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
                            Login
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </Box>
    );
}