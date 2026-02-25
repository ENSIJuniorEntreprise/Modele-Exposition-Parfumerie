import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Box, Cylinder, Torus, MeshDistortMaterial, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Perfume Bottle Shape (simplified)
const PerfumeBottle = ({ position, color, scale = 1 }) => {
    const mesh = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        mesh.current.rotation.y = t * 0.2;
        mesh.current.position.y = position[1] + Math.sin(t * 0.5) * 0.3;
    });

    return (
        <group ref={mesh} position={position} scale={scale}>
            {/* Body */}
            <mesh>
                <boxGeometry args={[0.8, 1.5, 0.4]} />
                <meshPhysicalMaterial
                    color={color}
                    roughness={0.1}
                    metalness={0.3}
                    transmission={0.9}
                    thickness={0.5}
                />
            </mesh>
            {/* Cap */}
            <mesh position={[0, 1, 0]}>
                <cylinderGeometry args={[0.2, 0.3, 0.5, 32]} />
                <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Liquid */}
            <mesh position={[0, -0.3, 0]}>
                <boxGeometry args={[0.6, 0.8, 0.3]} />
                <meshPhysicalMaterial
                    color="#8a1c1c"
                    roughness={0}
                    metalness={0.2}
                    transmission={0.6}
                />
            </mesh>
        </group>
    );
};

// Crystal/Diamond Shape
const Crystal = ({ position, size = 1 }) => {
    const mesh = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        mesh.current.rotation.x = t * 0.3;
        mesh.current.rotation.z = t * 0.2;
    });

    return (
        <mesh ref={mesh} position={position}>
            <octahedronGeometry args={[size, 0]} />
            <meshPhysicalMaterial
                color="#ffffff"
                roughness={0}
                metalness={0.1}
                transmission={0.95}
                thickness={1}
            />
        </mesh>
    );
};

// Floating Droplet
const Droplet = ({ position }) => {
    const mesh = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        mesh.current.position.y = position[1] + Math.sin(t * 0.8) * 0.5;
        mesh.current.rotation.z = Math.sin(t) * 0.2;
    });

    return (
        <mesh ref={mesh} position={position}>
            <sphereGeometry args={[0.3, 32, 32]} />
            <MeshDistortMaterial
                color="#8a1c1c"
                roughness={0.1}
                metalness={0.5}
                distort={0.3}
                speed={2}
            />
        </mesh>
    );
};

const FloatingElements3D = () => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 1,
            pointerEvents: 'none'
        }}>
            <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
                <ambientLight intensity={0.3} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                <pointLight position={[-10, -10, -5]} intensity={0.8} color="#ff0000" />
                <pointLight position={[5, 5, 5]} intensity={0.5} color="#ffffff" />

                {/* Perfume Bottles */}
                <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                    <PerfumeBottle position={[-6, 2, -5]} color="#1a1a1a" scale={1.2} />
                </Float>

                <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
                    <PerfumeBottle position={[7, -1, -8]} color="#2a2a2a" scale={0.8} />
                </Float>

                {/* Crystals */}
                <Float speed={1} rotationIntensity={0.8} floatIntensity={0.4}>
                    <Crystal position={[4, 3, -6]} size={0.8} />
                </Float>

                <Float speed={1.5} rotationIntensity={0.6} floatIntensity={0.6}>
                    <Crystal position={[-4, -2, -4]} size={0.5} />
                </Float>

                {/* Droplets */}
                <Droplet position={[0, 4, -3]} />
                <Droplet position={[-3, 0, -5]} />
                <Droplet position={[5, 2, -7]} />
            </Canvas>

            <div style={{
                position: 'absolute',
                top: 0, left: 0, width: '100%', height: '100%',
                background: 'radial-gradient(circle at center, transparent 0%, #000 85%)',
                pointerEvents: 'none'
            }}></div>
        </div>
    );
};

export default FloatingElements3D;
