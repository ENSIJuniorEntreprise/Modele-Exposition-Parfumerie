import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import {
    LayoutDashboard, Package, Calendar, MessageSquare,
    Plus, Edit, Trash2, LogOut, ChevronRight, Upload, X
} from 'lucide-react';
import AdminLogin from './AdminLogin';
import './Admin.css';

const Admin = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');
    
    // Données
    const [products, setProducts] = useState([]);
    const [reservations, setReservations] = useState([]);
    const [messages, setMessages] = useState([]);

    // Formulaire
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [productForm, setProductForm] = useState({
        name: '', description: '', quantity: 0, family: '', price: 0, category: 'mixte'
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    // --- AUTHENTIFICATION ---
    const getAuthHeader = () => {
        return { headers: { 'Authorization': localStorage.getItem('adminToken') } };
    };

    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        if (token) {
            setIsAuthenticated(true);
        } else {
            setIsAuthenticated(false);
        }
    }, []);

    // Charger les données une fois connecté
    useEffect(() => {
        if (isAuthenticated) {
            fetchData();
        }
    }, [isAuthenticated]);

    const handleLogin = () => {
        setIsAuthenticated(true);
        fetchData();
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        setIsAuthenticated(false);
        setProducts([]);
        setReservations([]);
        setMessages([]);
    };

    // --- CHARGEMENT DES DONNÉES ---
    const fetchData = async () => {
        try {
            const config = getAuthHeader();
            const [prodRes, resRes, msgRes] = await Promise.all([
                axios.get('http://localhost:5000/api/products'),
                axios.get('http://localhost:5000/api/reservations', config),
                axios.get('http://localhost:5000/api/messages', config)
            ]);
            setProducts(prodRes.data);
            setReservations(resRes.data);
            setMessages(msgRes.data || []);
        } catch (err) {
            console.error("Erreur chargement", err);
            if (err.response && (err.response.status === 401 || err.response.status === 403)) {
                handleLogout();
            }
        }
    };

    // --- GESTION FORMULAIRE ---
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleProductSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', productForm.name);
        formData.append('description', productForm.description);
        formData.append('quantity', productForm.quantity);
        formData.append('family', productForm.family);
        formData.append('price', productForm.price);
        formData.append('category', productForm.category);
        
        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            const config = {
                headers: {
                    'Authorization': localStorage.getItem('adminToken'),
                    'Content-Type': 'multipart/form-data'
                }
            };

            if (editingProduct) {
                await axios.put(`http://localhost:5000/api/products/${editingProduct.id}`, formData, config);
            } else {
                await axios.post('http://localhost:5000/api/products', formData, config);
            }
            
            await fetchData();
            setShowForm(false);
            resetForm();
            setActiveTab('products'); // Rediriger vers la liste après ajout
        } catch (err) {
            alert('Erreur lors de l\'enregistrement.');
        }
    };

    const deleteProduct = async (id) => {
        if (window.confirm('Supprimer définitivement ce produit ?')) {
            await axios.delete(`http://localhost:5000/api/products/${id}`, getAuthHeader());
            fetchData();
        }
    };

    const resetForm = () => {
        setProductForm({ name: '', description: '', quantity: 0, family: '', price: 0, category: 'mixte' });
        setImageFile(null);
        setImagePreview(null);
    };

    const openAddProductModal = () => {
        setEditingProduct(null);
        resetForm();
        setShowForm(true);
    };

    const editProduct = (product) => {
        setEditingProduct(product);
        setProductForm({
            name: product.name,
            description: product.description,
            quantity: product.quantity,
            family: product.family || '',
            price: product.price || 0,
            category: product.category || 'mixte'
        });
        setImagePreview(product.image);
        setImageFile(null);
        setShowForm(true);
    };

    const menuItems = [
        { id: 'overview', label: 'Vue d\'ensemble', icon: LayoutDashboard },
        { id: 'products', label: 'Produits', icon: Package },
        { id: 'reservations', label: 'Réservations', icon: Calendar },
        { id: 'messages', label: 'Messages', icon: MessageSquare },
    ];

    // PROTECTION : Si pas connecté, afficher Login
    if (!isAuthenticated) {
        return <AdminLogin onLogin={handleLogin} />;
    }

    return (
        <div className="admin-dashboard">
            <aside className="admin-sidebar">
                <div className="sidebar-header">
                    <h2>ÉLYSÉE</h2>
                    <span>Administration</span>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map(item => (
                        <button
                            key={item.id}
                            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(item.id)}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                            <ChevronRight size={16} className="chevron" />
                        </button>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <button className="logout-btn" onClick={handleLogout}>
                        <LogOut size={20} />
                        <span>Déconnexion</span>
                    </button>
                </div>
            </aside>

            <main className="admin-main">
                <div className="admin-content">
                    
                    {/* ONGLET 1: VUE D'ENSEMBLE */}
                    {activeTab === 'overview' && (
                        <div className="overview-container">
                            <div className="quick-actions-section">
                                <div className="quick-action-card" onClick={openAddProductModal}>
                                    <div className="icon-circle"><Plus size={32} /></div>
                                    <h3>Ajouter un Produit</h3>
                                    <p>Créer une nouvelle fiche parfum</p>
                                </div>
                            </div>

                            <div className="overview-grid">
                                <div className="stat-card" onClick={() => setActiveTab('products')}>
                                    <div className="stat-icon products"><Package size={24} /></div>
                                    <div className="stat-info">
                                        <h3>{products.length}</h3>
                                        <span>Gérer les Produits</span>
                                    </div>
                                </div>
                                <div className="stat-card" onClick={() => setActiveTab('reservations')}>
                                    <div className="stat-icon reservations"><Calendar size={24} /></div>
                                    <div className="stat-info">
                                        <h3>{reservations.length}</h3>
                                        <span>Voir Réservations</span>
                                    </div>
                                </div>
                                <div className="stat-card" onClick={() => setActiveTab('messages')}>
                                    <div className="stat-icon messages"><MessageSquare size={24} /></div>
                                    <div className="stat-info">
                                        <h3>{messages.length}</h3>
                                        <span>Lire Messages</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ONGLET 2: PRODUITS */}
                    {activeTab === 'products' && (
                        <div className="products-table-container">
                            <div className="header-actions-bar">
                                <h2>Gestion des Produits</h2>
                                <button className="btn-primary" onClick={openAddProductModal}>
                                    <Plus size={18} /> Ajouter un Parfum
                                </button>
                            </div>
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Image</th>
                                        <th>Nom</th>
                                        <th>Catégorie</th>
                                        <th>Prix</th>
                                        <th>Stock</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map(product => (
                                        <tr key={product.id}>
                                            <td><img src={product.image} alt={product.name} className="table-img" /></td>
                                            <td className="product-name">{product.name}</td>
                                            <td><span className="cat-badge">{product.category || 'Mixte'}</span></td>
                                            <td>{product.price} €</td>
                                            <td><span className="stock-badge">{product.quantity}</span></td>
                                            <td className="actions">
                                                <button className="action-btn edit" onClick={() => editProduct(product)}>
                                                    <Edit size={16} />
                                                </button>
                                                <button className="action-btn delete" onClick={() => deleteProduct(product.id)}>
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* ONGLET 3: RESERVATIONS */}
                    {activeTab === 'reservations' && (
                        <div className="products-table-container">
                            <h2>Liste des Réservations</h2>
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Client</th>
                                        <th>Produit</th>
                                        <th>Contact</th>
                                        <th>Qté</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {reservations.map((res, i) => (
                                        <tr key={i}>
                                            <td>{new Date(res.date).toLocaleDateString('fr-FR')}</td>
                                            <td>{res.name}</td>
                                            <td>{res.productName}</td>
                                            <td>{res.email}<br/>{res.phone}</td>
                                            <td>{res.quantity}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* ONGLET 4: MESSAGES */}
                    {activeTab === 'messages' && (
                        <div className="products-table-container">
                            <h2>Messages Reçus</h2>
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Nom</th>
                                        <th>Sujet</th>
                                        <th>Message</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {messages.map((msg, i) => (
                                        <tr key={i}>
                                            <td>{new Date(msg.date).toLocaleDateString('fr-FR')}</td>
                                            <td>{msg.name}</td>
                                            <td>{msg.subject}</td>
                                            <td title={msg.message}>{msg.message}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>

            {/* MODAL FORMULAIRE (Affichage corrigé) */}
            <AnimatePresence>
                {showForm && (
                    <div className="modal-backdrop" onClick={() => setShowForm(false)}>
                        <div className="modal-content admin-modal" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>{editingProduct ? 'Modifier le Parfum' : 'Ajouter un Parfum'}</h2>
                                <button className="close-btn" onClick={() => setShowForm(false)}>
                                    <X size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleProductSubmit}>
                                {/* Image Upload */}
                                <div className="form-group upload-group">
                                    <label>Image du Produit</label>
                                    <div className="image-upload-container">
                                        <input 
                                            type="file" 
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            id="file-upload"
                                            className="hidden-input"
                                        />
                                        <label htmlFor="file-upload" className="upload-label">
                                            {imagePreview ? (
                                                <img src={imagePreview} alt="Aperçu" className="image-preview" />
                                            ) : (
                                                <div className="upload-placeholder">
                                                    <Upload size={24} />
                                                    <span>Cliquez pour choisir une image</span>
                                                </div>
                                            )}
                                        </label>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Nom</label>
                                    <input type="text" value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} required />
                                </div>

                                <div className="form-group">
                                    <label>Description</label>
                                    <textarea rows="3" value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} required />
                                </div>

                                {/* Ligne: Prix, Stock, Catégorie */}
                                <div className="form-row three-cols">
                                    <div className="form-group">
                                        <label>Prix (€)</label>
                                        <input 
                                            type="number" 
                                            className="input-visible" 
                                            value={productForm.price} 
                                            onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} 
                                            required 
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Stock</label>
                                        <input 
                                            type="number" 
                                            className="input-visible" 
                                            value={productForm.quantity} 
                                            onChange={(e) => setProductForm({ ...productForm, quantity: e.target.value })} 
                                            required 
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Catégorie</label>
                                        <select 
                                            className="select-visible" 
                                            value={productForm.category} 
                                            onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                                        >
                                            <option value="mixte">Mixte</option>
                                            <option value="homme">Homme</option>
                                            <option value="femme">Femme</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Famille Olfactive (ex: Boisé, Floral)</label>
                                    <input type="text" value={productForm.family} onChange={(e) => setProductForm({ ...productForm, family: e.target.value })} />
                                </div>

                                <div className="form-actions">
                                    <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Annuler</button>
                                    <button type="submit" className="btn-primary">{editingProduct ? 'Enregistrer' : 'Créer'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Admin;