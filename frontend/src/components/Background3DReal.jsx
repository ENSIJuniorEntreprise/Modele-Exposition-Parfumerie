import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

const Knot = (props) => {
    const mesh = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        mesh.current.rotation.x = Math.cos(t / 4) / 2;
        mesh.current.rotation.y = Math.sin(t / 4) / 2;
        mesh.current.rotation.z = Math.sin(t / 1.5) / 2;
        mesh.current.position.y = Math.sin(t / 1.5) / 10;
    });

    return (
        <mesh {...props} ref={mesh}>
            <torusKnotGeometry args={[9, 3, 256, 32]} />
            <meshPhysicalMaterial
                color="#1a1a1a"
                roughness={0.1}
                metalness={0.8}
                clearcoat={1}
                clearcoatRoughness={0.1}
            />
        </mesh>
    );
};

const Background3DReal = () => {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, pointerEvents: 'none' }}>
            <Canvas camera={{ position: [0, 0, 30], fov: 50 }}>
                {/* Lighting */}
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#ff0000" /> {/* Red glow */}

                {/* The Object */}
                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <Knot />
                </Float>

                <Environment preset="city" />
            </Canvas>
            {/* Fog Overlay to blend with site */}
            <div style={{
                position: 'absolute',
                top: 0, left: 0, width: '100%', height: '100%',
                background: 'radial-gradient(circle at center, transparent 0%, #000 80%)'
            }}></div>
        </div>
    );
};

export default Background3DReal;
