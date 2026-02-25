const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../models/db');
const authMiddleware = require('../middlewares/auth');

// Get All Reservations (Admin Only)
router.get('/', authMiddleware, (req, res) => {
    const data = readData();
    res.json(data.reservations);
});

// Create Reservation (Public)
router.post('/', (req, res) => {
    const { name, email, phone, quantity, productId, productName } = req.body;

    // Validation simple
    if (!name || !email || !quantity) {
        return res.status(400).json({ success: false, message: 'Champs manquants' });
    }
    const data = readData();
    const newReservation = {
        id: Date.now(),
        date: new Date().toISOString(),
        name,
        email,
        phone,
        quantity,
        productId,
        productName,
        status: 'Pending'
    };

    data.reservations.push(newReservation);
    writeData(data);

    res.json({ success: true, message: 'Réservation confirmée, nous vous contacterons bientôt.' });
});

module.exports = router;
