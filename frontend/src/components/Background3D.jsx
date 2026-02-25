import React from 'react';
import { motion } from 'framer-motion';
import './Background3D.css';

const Background3D = () => {
    // Fewer, larger elements for the "Hero" background feel
    const blobs = Array.from({ length: 6 });

    return (
        <div className="background-3d-container">
            {blobs.map((_, i) => (
                <EssenceBlob key={i} index={i} />
            ))}
            <div className="fog-layer"></div>
        </div>
    );
};

const EssenceBlob = ({ index }) => {
    // Random positions for a scattered organic look
    const randomX = Math.random() * 80 + 10;
    const randomY = Math.random() * 80 + 10;
    const size = Math.random() * 300 + 200; // Giant shapes (200-500px)
    const isRed = index % 2 === 0;

    return (
        <motion.div
            className={`essence-blob ${isRed ? 'red-essence' : 'glass-essence'}`}
            style={{
                left: `${randomX}%`,
                top: `${randomY}%`,
                width: size,
                height: size,
            }}
            animate={{
                y: [0, -50, 0],
                x: [0, 30, -30, 0],
                rotate: [0, 180, 360],
                scale: [1, 1.1, 0.9, 1],
                borderRadius: [
                    "60% 40% 30% 70% / 60% 30% 70% 40%",
                    "30% 60% 70% 40% / 50% 60% 30% 60%",
                    "60% 40% 30% 70% / 60% 30% 70% 40%"
                ]
            }}
            transition={{
                duration: 20 + index * 2, // Very slow, majestic
                repeat: Infinity,
                ease: "easeInOut"
            }}
        />
    );
};

export default Background3D;
