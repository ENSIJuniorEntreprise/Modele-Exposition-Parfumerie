import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-luxury">
            <div className="footer-content">
                <div className="footer-col brand-col">
                    <h3 className="footer-logo">ÉLYSÉE</h3>
                    <p className="footer-desc">
                        L'art de la parfumerie française à son apogée.
                        Une quête perpétuelle de l'excellence et de l'émotion.
                    </p>
                </div>

                <div className="footer-col links-col">
                    <h4>EXPLORER</h4>
                    <ul>
                        <li><Link to="/">Accueil</Link></li>
                        <li><Link to="/boutique">Boutique</Link></li>
                        <li><Link to="/histoire">La Maison</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>

                <div className="footer-col links-col">
                    <h4>LÉGAL</h4>
                    <ul>
                        <li><Link to="/cgv">Conditions Générales</Link></li>
                        <li><Link to="/mentions">Mentions Légales</Link></li>
                        <li><Link to="/confidentialite">Politique de Confidentialité</Link></li>
                    </ul>
                </div>

                <div className="footer-col social-col">
                    <h4>SUIVEZ-NOUS</h4>
                    <div className="social-icons">
                        <a href="#"><Instagram size={24} /></a>
                        <a href="#"><Facebook size={24} /></a>
                        <a href="#"><Twitter size={24} /></a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2026 ÉLYSÉE PARIS. TOUS DROITS RÉSERVÉS.</p>
            </div>
        </footer>
    );
};

export default Footer;