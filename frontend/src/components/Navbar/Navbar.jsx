import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Settings } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Always dark on non-home pages
    const isHome = location.pathname === '/';
    const navClass = `navbar ${scrolled || !isHome ? 'scrolled' : ''}`;

    return (
        <nav className={navClass}>
            <div className="navbar-logo">
                <Link to="/">L'ÉLIXIR</Link>
            </div>
            <ul className="navbar-links">
                <li><Link to="/">Accueil</Link></li>
                <li><Link to="/boutique">Boutique</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>
            <div className="navbar-actions">
                <Link to="/admin" className="admin-icon" title="Administration">
                    <Settings size={20} />
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;

