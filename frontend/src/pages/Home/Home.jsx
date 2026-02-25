import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Diamond, Crown, Droplets, Wind } from 'lucide-react';
import './Home.css';
import Background3DReal from '../../components/Background3DReal';

// --- IMAGES ---
const IMG_PERFUME_1 = "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop";
const IMG_PERFUME_2 = "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop";
const IMG_PERFUME_3 = "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop";
const IMG_INGREDIENT = "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop";

// Configuration de l'animation standard pour toutes les sections
const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" }
    }
};

const Home = () => {
    return (
        <div className="home-container-standard">

            {/* Fond fixe derrière tout */}
            <div className="fixed-bg-wrapper">
                <Background3DReal />
            </div>

            {/* --- SECTION 1: HERO --- */}
            <section className="section-standard hero-section">
                <div className="content-center">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }} // L'animation se joue une fois
                        variants={fadeInUp}
                    >
                        <span className="sub-tag">MAISON DE HAUTE PARFUMERIE</span>
                        <h1 className="main-title">
                            ENTREZ DANS <br />
                            <span className="text-gradient-red big-glow">L'EXTRAORDINAIRE</span>
                        </h1>
                        <p className="description-text">
                            Où chaque parfum raconte une histoire unique, tissée de notes précieuses
                            et de savoir-faire ancestral.
                        </p>
                        <div className="btn-group">
                            <Link to="/boutique" className="btn-luxury">
                                Découvrir <ArrowRight className="icon-sm" />
                            </Link>
                        </div>
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
                        className="scroll-indicator"
                    >
                        <div className="mouse"></div>
                    </motion.div>
                </div>
            </section>

            {/* --- SECTION 2: PHILOSOPHY --- */}
            <section className="section-standard">
                <motion.div 
                    className="container-split"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeInUp}
                >
                    <div className="text-col">
                        <span className="sub-tag">NOTRE HÉRITAGE</span>
                        <h2>L'ART DU <br /><span className="text-gradient-red big-glow">SUBLIME</span></h2>
                        <p className="description-text align-left">
                            Depuis des générations, nous perpétuons une quête passionnée des matières les plus rares pour une signature <strong className="bold-red">Rouge & Noire</strong> inoubliable.
                        </p>
                        <div className="red-line"></div>
                    </div>

                    <div className="cards-col">
                        {[
                            { icon: Diamond, title: 'Rareté', desc: 'Ingrédients introuvables sourcés en Orient' },
                            { icon: Crown, title: 'Excellence', desc: 'Savoir-faire transmis depuis 1920' },
                            { icon: Sparkles, title: 'Audace', desc: 'Des accords qui défient les conventions' },
                        ].map((item, index) => (
                            <div key={index} className="card-feature">
                                <item.icon className="icon-feature" />
                                <div>
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* --- SECTION 3: COLLECTION --- */}
            <section className="section-standard">
                <motion.div 
                    className="content-center"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeInUp}
                >
                    <span className="sub-tag">COLLECTION SIGNATURE</span>
                    <h2>NUIT <span className="text-gradient-red big-glow">ÉTERNELLE</span></h2>
                    
                    <div className="grid-3">
                        {[
                            { name: 'Velours Noir', notes: 'Oud, Rose, Ambre', price: '320€', img: IMG_PERFUME_1 },
                            { name: 'Éclat Sang', notes: 'Jasmin, Musc, Santal', price: '280€', img: IMG_PERFUME_2 },
                            { name: 'Ombre Rouge', notes: 'Bergamote, Iris, Vanille', price: '350€', img: IMG_PERFUME_3 },
                        ].map((perfume, index) => (
                            <motion.div 
                                key={index} 
                                className="card-product-premium"
                                whileHover={{ y: -10 }}
                            >
                                <div className="img-wrapper">
                                    <img src={perfume.img} alt={perfume.name} />
                                    <div className="overlay-glow"></div>
                                </div>
                                <div className="product-info">
                                    <h3>{perfume.name}</h3>
                                    <p className="notes">{perfume.notes}</p>
                                    <span className="price">{perfume.price}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <Link to="/boutique" className="btn-luxury outlined">
                        Voir toute la collection
                    </Link>
                </motion.div>
            </section>

            {/* --- SECTION 4: INGREDIENTS --- */}
            <section className="section-standard">
                <motion.div 
                    className="container-split reverse"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeInUp}
                >
                    <div className="img-parallax-container">
                        <img src={IMG_INGREDIENT} alt="Matière" className="parallax-img-simple" />
                        <div className="floating-badge">
                            <Droplets size={20} />
                            <span>Extraction Pure</span>
                        </div>
                    </div>
                    
                    <div className="text-col padding-left">
                        <span className="sub-tag">L'ÂME DU PARFUM</span>
                        <h2>CŒUR DE <br /><span className="text-gradient-red big-glow">NATURE</span></h2>
                        <p className="description-text align-left">
                            Nous parcourons le monde pour capturer l'éphémère. 
                            De la <strong className="bold-red">Rose de Damas</strong> cueillie à l'aube au 
                            <strong className="bold-red"> Bois de Oud</strong> centenaire.
                        </p>
                        <div className="stats-row">
                            <div>
                                <span className="stat-number text-gradient-red">100%</span>
                                <span className="stat-label">Naturel</span>
                            </div>
                            <div>
                                <span className="stat-number text-gradient-red">40h</span>
                                <span className="stat-label">Distillation</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* --- SECTION 5: MANIFESTO --- */}
            <section className="section-standard">
                <motion.div 
                    className="content-center"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                >
                    <h2 className="manifesto-text">
                        "LE PARFUM EST LE <br/>
                        <span className="text-gradient-red big-glow">SANG INVISIBLE</span> <br/>
                        DE L'ÂME."
                    </h2>
                    <Wind className="icon-large-faded" />
                </motion.div>
            </section>

            {/* --- SECTION 6: CTA --- */}
            <section className="section-standard">
                <motion.div 
                    className="content-center"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                >
                    <span className="sub-tag">VOTRE SIGNATURE</span>
                    <h2 className="glant-title">
                        PRENEZ PLACE <br />
                        DANS LA <span className="text-gradient-red big-glow">LÉGENDE</span>
                    </h2>
                    <div className="btn-group">
                        <Link to="/boutique" className="btn-luxury">
                            EXPLORER LA BOUTIQUE
                        </Link>
                        <Link to="/contact" className="btn-luxury outlined">
                            CONTACT PRIVÉ
                        </Link>
                    </div>
                </motion.div>
            </section>

        </div>
    );
};

export default Home;