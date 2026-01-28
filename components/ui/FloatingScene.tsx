import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, Sphere, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface FloatingShapeProps {
    type: 'sphere' | 'torus' | 'octahedron';
    color?: string;
    size?: number;
    speed?: number;
    distort?: number;
}

const Shape = ({ type, color, size = 1, speed = 1, distort = 0.3 }: FloatingShapeProps) => {
    const meshRef = useRef<THREE.Mesh>(null);
    const [accentColor, setAccentColor] = useState(color || '#FFD233');

    useEffect(() => {
        if (color) {
            setAccentColor(color);
            return;
        }
        
        const updateColor = () => {
          const c = getComputedStyle(document.documentElement).getPropertyValue('--brand-primary').trim();
          if (c) setAccentColor(c);
        };

        updateColor();
        const observer = new MutationObserver(updateColor);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
        return () => observer.disconnect();
    }, [color]);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1 * speed;
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15 * speed;
        }
    });

    return (
        <Float speed={2 * speed} rotationIntensity={1} floatIntensity={1}>
            <mesh ref={meshRef}>
                {type === 'sphere' && <sphereGeometry args={[size, 64, 64]} />}
                {type === 'torus' && <torusGeometry args={[size, 0.4 * size, 32, 100]} />}
                {type === 'octahedron' && <octahedronGeometry args={[size, 0]} />}

                {type === 'sphere' ? (
                    <MeshDistortMaterial
                        color={accentColor}
                        speed={2}
                        distort={distort}
                        radius={size}
                    />
                ) : (
                    <MeshWobbleMaterial
                        color={accentColor}
                        speed={2}
                        factor={distort}
                    />
                )}
            </mesh>
        </Float>
    );
};

export const FloatingScene: React.FC<FloatingShapeProps & { className?: string }> = ({ className, ...props }) => {
    return (
        <div className={`h-[200px] w-[200px] ${className}`}>
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                <Shape {...props} />
            </Canvas>
        </div>
    );
};
