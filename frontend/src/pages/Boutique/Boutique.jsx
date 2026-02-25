import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { ShoppingBag, Heart, X, Search, Sparkles, ChevronDown } from 'lucide-react';
import VideoBackground from '../../components/VideoBackground';
import videoBg from '../Home/video2.mp4';
import './Boutique.css';

const Boutique = () => {
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [favorites, setFavorites] = useState([]);
    const [reservationForm, setReservationForm] = useState({ name: '', email: '', quantity: 1 });

    // FILTRES
    const [mainFilter, setMainFilter] = useState('all'); 
    const [subFilter, setSubFilter] = useState('all');
    const [sortOrder, setSortOrder] = useState('none');

    useEffect(() => {
        axios.get('http://localhost:5000/api/products')
            .then(res => setProducts(res.data))
            .catch(err => console.error("Fetch error", err));
    }, []);

    // Extraire les familles uniques
    const uniqueFamilies = ['all', ...new Set(products.map(p => p.family).filter(Boolean))];

    // LOGIQUE DE FILTRAGE
    const filteredProducts = products.filter(p => {
        // 1. Recherche Texte
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        
        // 2. Filtre Catégorie (Sécurisé : si vide => mixte)
        const productCat = (p.category || 'mixte').toLowerCase();
        const matchesCategory = mainFilter === 'all' || productCat === mainFilter;

        // 3. Filtre Famille
        const matchesFamily = subFilter === 'all' || p.family === subFilter;

        return matchesSearch && matchesCategory && matchesFamily;
    }).sort((a, b) => {
        // 4. Tri par Prix
        if (sortOrder === 'asc') return (a.price || 0) - (b.price || 0);
        if (sortOrder === 'desc') return (b.price || 0) - (a.price || 0);
        return 0;
    });

    const toggleFavorite = (id) => {
        if (favorites.includes(id)) setFavorites(favorites.filter(f => f !== id));
        else setFavorites([...favorites, id]);
    };

    const handleFormChange = (e) => setReservationForm({ ...reservationForm, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/reservations', {
                ...reservationForm, productId: selectedProduct.id, productName: selectedProduct.name
            });
            alert('Réservation confirmée !');
            setSelectedProduct(null);
        } catch (error) { alert("Erreur"); }
    };

    return (
        <div className="boutique-page">
            <VideoBackground videoUrl={videoBg} opacity={0.6} />

            <section className="boutique-hero-enhanced">
                <motion.div className="hero-content-wrapper" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
                    <div className="hero-badge"><Sparkles size={16} /><span>EXPÉRIENCE SENSORIELLE</span></div>
                    <h1 className="hero-title-massive">COLLECTION <span className="text-gradient-red">EXCLUSIVE</span></h1>
                </motion.div>
            </section>

            {/* BARRE DE FILTRES */}
            <section className="filter-container">
                {/* Onglets Homme/Femme */}
                <div className="main-tabs">
                    {['all', 'homme', 'femme', 'mixte'].map(cat => (
                        <button 
                            key={cat} 
                            className={`tab-btn ${mainFilter === cat ? 'active' : ''}`}
                            onClick={() => { setMainFilter(cat); setSubFilter('all'); }}
                        >
                            {cat === 'all' ? 'TOUS' : cat.toUpperCase()}
                        </button>
                    ))}
                </div>

                <div className="sub-controls">
                    {/* Selecteurs avec flèches personnalisées */}
                    <div className="custom-select-wrapper">
                        <span className="filter-label">Famille :</span>
                        <div className="select-box">
                            <select value={subFilter} onChange={(e) => setSubFilter(e.target.value)}>
                                <option value="all">Toutes</option>
                                {uniqueFamilies.map(f => f !== 'all' && <option key={f} value={f}>{f}</option>)}
                            </select>
                            <ChevronDown className="select-icon" size={16}/>
                        </div>
                    </div>

                    <div className="custom-select-wrapper">
                        <span className="filter-label">Trier :</span>
                        <div className="select-box">
                            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                                <option value="none">Pertinence</option>
                                <option value="asc">Prix Croissant</option>
                                <option value="desc">Prix Décroissant</option>
                            </select>
                            <ChevronDown className="select-icon" size={16}/>
                        </div>
                    </div>

                    <div className="search-box">
                        <Search size={18} />
                        <input type="text" placeholder="Rechercher..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                    </div>
                </div>
            </section>

            {/* GRILLE PRODUITS */}
            <section className="products-section">
                {filteredProducts.length === 0 ? (
                    <div className="no-results">Aucun produit ne correspond à ces critères.</div>
                ) : (
                    <div className="products-grid-luxury">
                        {filteredProducts.map((product, index) => (
                            <motion.div
                                key={product.id}
                                className="product-card-luxury"
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                onClick={() => setSelectedProduct(product)}
                            >
                                <button className="fav-btn" onClick={(e) => { e.stopPropagation(); toggleFavorite(product.id); }}>
                                    <Heart className={favorites.includes(product.id) ? 'filled' : ''} size={20} />
                                </button>
                                <div className="card-image"><img src={product.image} alt={product.name} /></div>
                                <div className="card-info">
                                    <span className="card-family">{(product.category || 'Mixte').toUpperCase()} • {product.family}</span>
                                    <h3>{product.name}</h3>
                                    <div className="card-price">{product.price ? `${product.price} €` : 'Sur demande'}</div>
                                    <button className="reserve-btn-mini">RÉSERVER</button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </section>

            {/* MODAL */}
            <AnimatePresence>
                {selectedProduct && (
                    <motion.div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
                        <motion.div className="modal-content-luxury" onClick={(e) => e.stopPropagation()}>
                            <button className="close-modal" onClick={() => setSelectedProduct(null)}><X size={24} /></button>
                            <div className="modal-grid">
                                <div className="modal-image"><img src={selectedProduct.image} alt={selectedProduct.name} /></div>
                                <div className="modal-details">
                                    <span className="modal-tag">{(selectedProduct.category || 'MIXTE').toUpperCase()}</span>
                                    <h2>{selectedProduct.name}</h2>
                                    <p className="modal-desc">{selectedProduct.description}</p>
                                    <div className="modal-price-large">{selectedProduct.price ? `${selectedProduct.price} €` : ''}</div>
                                    <form onSubmit={handleSubmit} className="reservation-form">
                                        <input type="text" name="name" placeholder="Nom Complet" value={reservationForm.name} onChange={handleFormChange} required />
                                        <input type="email" name="email" placeholder="Email" value={reservationForm.email} onChange={handleFormChange} required />
                                        <div className="qty-row"><label>Quantité</label><input type="number" name="quantity" min="1" value={reservationForm.quantity} onChange={handleFormChange} /></div>
                                        <button type="submit" className="submit-reservation"><ShoppingBag size={18} /> Confirmer</button>
                                    </form>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
export default Boutique;