const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../models/db');
const authMiddleware = require('../middlewares/auth');

// GET: Récupérer tous les messages (Admin seulement)
router.get('/', authMiddleware, (req, res) => {
    const data = readData();
    if (!data.messages) data.messages = [];
    res.json(data.messages);
});

// POST: Envoyer un message (Public)
router.post('/', (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'Champs manquants' });
    }

    const data = readData();
    if (!data.messages) data.messages = [];

    const newMessage = {
        id: Date.now(),
        date: new Date().toISOString(),
        name,
        email,
        subject,
        message,
        status: 'unread'
    };

    data.messages.push(newMessage);
    writeData(data);

    res.json({ success: true, message: 'Message envoyé' });
});

module.exports = router;