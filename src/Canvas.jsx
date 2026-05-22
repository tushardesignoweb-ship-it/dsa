// Box.js
import React, { useRef } from 'react';
// import { useFrame } from '@react-three/fiber';
// import { Canvas } from '@react-three/fiber';

export function CanvasComp() {
    const meshRef = useRef();

    // Rotate the cube every frame
    useFrame(() => {
        meshRef.current.rotation.x += 0.01;
        meshRef.current.rotation.y += 0.01;
    });

    return (
        <></>
        // <Canvas>
        //     Lighting
        //     <ambientLight />
        //     <pointLight position={[10, 10, 10]} />

        //     {/* The Cube */}
        //     <mesh ref={meshRef}>
        //         <boxGeometry />
        //         <meshStandardMaterial color="orange" />
        //     </mesh>
        // </Canvas>
    );
}
