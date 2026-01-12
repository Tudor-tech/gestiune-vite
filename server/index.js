const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sequelize = require('./db');
const Person = require('./PersonModel');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' })); 

app.get('/api/persons', async (req, res) => {
    try {
        const persons = await Person.findAll();
        res.json(persons);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/persons', async (req, res) => {
    try {
        const newPerson = await Person.create(req.body);
        res.json(newPerson);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.put('/api/persons/:id', async (req, res) => {
    try {
        const person = await Person.findByPk(req.params.id);
        if (person) {
            await person.update(req.body);
            res.json(person);
        } else {
            res.status(404).json({ error: 'Persoana nu a fost gasita' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/persons/:id', async (req, res) => {
    try {
        const person = await Person.findByPk(req.params.id);
        if (person) {
            await person.destroy();
            res.json({ message: 'Sters cu succes' });
        } else {
            res.status(404).json({ error: 'Persoana nu a fost gasita' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'admin') {
        res.json({ success: true, user: 'Administrator' });
    } else {
        res.status(401).json({ error: 'Date incorecte' });
    }
});

const PORT = 3001;
sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
});