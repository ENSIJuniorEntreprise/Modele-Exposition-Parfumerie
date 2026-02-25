import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, Instagram, Facebook, Twitter } from 'lucide-react';
import axios from 'axios';
import VideoBackground from '../../components/VideoBackground';
import videoBg from '../Home/video2.mp4';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', subject: '', message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await axios.post('http://localhost:5000/api/messages', formData);
            alert("Message envoyé avec succès !");
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (error) {
            alert("Erreur lors de l'envoi.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="contact-page">
            <VideoBackground videoUrl={videoBg} opacity={0.2} />
            <section className="contact-hero">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="hero-content">
                    <span className="contact-badge">NOUS CONTACTER</span>
                    <h1>Entrons en <span className="text-gradient-red">Contact</span></h1>
                </motion.div>
            </section>
            <section className="contact-content">
                <div className="contact-grid">
                    <div className="info-column">
                        <div className="info-block">
                            <h3>COORDONNÉES</h3>
                            <div className="info-item"><MapPin size={20} /><div><strong>Adresse</strong><p>8 Place Vendôme, Paris</p></div></div>
                            <div className="info-item"><Phone size={20} /><div><strong>Téléphone</strong><p>+33 1 42 86 82 00</p></div></div>
                            <div className="info-item"><Mail size={20} /><div><strong>Email</strong><p>contact@elysee.fr</p></div></div>
                        </div>
                    </div>
                    <div className="form-column">
                        <form onSubmit={handleSubmit} className="contact-form-luxury">
                            <h3>ENVOYEZ-NOUS UN MESSAGE</h3>
                            <div className="form-row">
                                <div className="form-group"><label>Nom</label><input type="text" name="name" value={formData.name} onChange={handleChange} required /></div>
                                <div className="form-group"><label>Email</label><input type="email" name="email" value={formData.email} onChange={handleChange} required /></div>
                            </div>
                            <div className="form-group"><label>Sujet</label><input type="text" name="subject" value={formData.subject} onChange={handleChange} required /></div>
                            <div className="form-group"><label>Message</label><textarea name="message" rows="6" value={formData.message} onChange={handleChange} required></textarea></div>
                            <button type="submit" className="submit-btn-luxury" disabled={isSubmitting}>{isSubmitting ? '...' : 'ENVOYER'}</button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};
export default Contact;