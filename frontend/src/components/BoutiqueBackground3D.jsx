import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedSphere = ({ position, color, speed, distort }) => {
    const mesh = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        mesh.current.position.y = position[1] + Math.sin(t * speed) * 0.5;
        mesh.current.rotation.x = t * 0.1;
        mesh.current.rotation.z = t * 0.15;
    });

    return (
        <mesh ref={mesh} position={position}>
            <sphereGeometry args={[1, 64, 64]} />
            <MeshDistortMaterial
                color={color}
                roughness={0.2}
                metalness={0.8}
                distort={distort}
                speed={2}
            />
        </mesh>
    );
};

const BoutiqueBackground3D = () => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 0,
            pointerEvents: 'none',
            opacity: 0.8
        }}>
            <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
                <ambientLight intensity={0.3} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
                <pointLight position={[-10, -10, -5]} intensity={0.8} color="#ff0000" />

                <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                    <AnimatedSphere position={[-4, 2, -5]} color="#1a1a1a" speed={0.3} distort={0.4} />
                </Float>

                <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
                    <AnimatedSphere position={[5, -1, -8]} color="#3a0a0a" speed={0.5} distort={0.6} />
                </Float>

                <Float speed={1} rotationIntensity={0.4} floatIntensity={0.3}>
                    <AnimatedSphere position={[0, 3, -10]} color="#2a2a2a" speed={0.2} distort={0.3} />
                </Float>

                <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.6}>
                    <AnimatedSphere position={[-6, -3, -6]} color="#4a0a0a" speed={0.4} distort={0.5} />
                </Float>
            </Canvas>

            <div style={{
                position: 'absolute',
                top: 0, left: 0, width: '100%', height: '100%',
                background: 'radial-gradient(circle at center, transparent 0%, #000 90%)',
                pointerEvents: 'none'
            }}></div>
        </div>
    );
};

export default BoutiqueBackground3D;
