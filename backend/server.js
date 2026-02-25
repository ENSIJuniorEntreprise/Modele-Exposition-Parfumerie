const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path'); // Nécessaire pour les chemins d'images
const productRoutes = require('./routes/products');
const reservationRoutes = require('./routes/reservations');
const messageRoutes = require('./routes/messages');

const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// RENDRE LE DOSSIER UPLOADS ACCESSIBLE PUBLIQUEMENT
// Cela permet d'afficher les images sur le site via http://localhost:5000/uploads/nom_image.jpg
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes API
app.use('/api/products', productRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/messages', messageRoutes);

// Route Login Admin
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    // Identifiants en dur (pourrait être dans une DB plus tard)
    if (email === 'moallakarim652@gmail.com' && password === 'moalla2025') {
        res.json({ success: true, token: 'admin-secret-token-123' });
    } else {
        res.status(401).json({ success: false, message: 'Identifiants incorrects' });
    }
});

app.get('/', (req, res) => {
    res.send('Perfume API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});