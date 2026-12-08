import React, { useEffect, useRef } from 'react';
import { initClothScene } from '../three/ClothEngine';

interface ThreeCanvasProductProps {
  type?: 'hoodie' | 'puffer';
  colorHex?: string;
  autoRotate?: boolean;
  enableInteractivity?: boolean;
  className?: string;
  onSceneReady?: () => void;
}

export const ThreeCanvasProduct: React.FC<ThreeCanvasProductProps> = ({
  type = 'puffer',
  colorHex = '#111113',
  autoRotate = true,
  enableInteractivity = true,
  className = 'w-full h-full min-h-[420px]',
  onSceneReady,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const sceneInstanceRef = useRef<ReturnType<typeof initClothScene> | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const instance = initClothScene(container, {
      type,
      autoRotate,
      enableInteractivity,
      initialColor: colorHex,
    });
    sceneInstanceRef.current = instance;

    if (onSceneReady) {
      onSceneReady();
    }

    return () => {
      instance.dispose();
      sceneInstanceRef.current = null;
    };
  }, [type, autoRotate, enableInteractivity]);

  // Synchronize dynamic color updates without remounting the WebGL canvas
  useEffect(() => {
    if (sceneInstanceRef.current && colorHex) {
      sceneInstanceRef.current.setColor(colorHex);
    }
  }, [colorHex]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Dedicated empty WebGL mount container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
    </div>
  );
};
