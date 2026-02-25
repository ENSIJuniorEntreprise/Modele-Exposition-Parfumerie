const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { readData, writeData } = require('../models/db');
const authMiddleware = require('../middlewares/auth');

// CONFIGURATION UPLOAD
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage: storage });

// GET ALL
router.get('/', (req, res) => {
    const data = readData();
    res.json(data.products);
});

// CREATE (Avec Prix et Catégorie)
router.post('/', authMiddleware, upload.single('image'), (req, res) => {
    const data = readData();
    let imageUrl = '';
    if (req.file) imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

    const newProduct = {
        id: Date.now(),
        name: req.body.name,
        description: req.body.description,
        quantity: parseInt(req.body.quantity),
        family: req.body.family,
        price: parseFloat(req.body.price), // Nouveau champ
        category: req.body.category,       // Nouveau champ (homme/femme/mixte)
        image: imageUrl
    };

    data.products.push(newProduct);
    writeData(data);
    res.json({ success: true, product: newProduct });
});

// UPDATE
router.put('/:id', authMiddleware, upload.single('image'), (req, res) => {
    const data = readData();
    const index = data.products.findIndex(p => p.id == req.params.id);

    if (index !== -1) {
        let updatedData = { 
            name: req.body.name,
            description: req.body.description,
            quantity: parseInt(req.body.quantity),
            family: req.body.family,
            price: parseFloat(req.body.price),
            category: req.body.category
        };
        
        if (req.file) {
            updatedData.image = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
        }

        data.products[index] = { ...data.products[index], ...updatedData };
        writeData(data);
        res.json({ success: true, product: data.products[index] });
    } else {
        res.status(404).json({ message: 'Produit non trouvé' });
    }
});

// DELETE
router.delete('/:id', authMiddleware, (req, res) => {
    const data = readData();
    const newProducts = data.products.filter(p => p.id != req.params.id);
    if (newProducts.length !== data.products.length) {
        data.products = newProducts;
        writeData(data);
        res.json({ success: true, message: 'Produit supprimé' });
    } else {
        res.status(404).json({ message: 'Produit non trouvé' });
    }
});

module.exports = router;