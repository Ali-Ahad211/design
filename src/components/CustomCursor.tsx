import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [targetPos, setTargetPos] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'view' | 'drag'>('default');
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check for touch device
    if (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setTargetPos({ x: e.clientX, y: e.clientY });

      // Determine hover target type
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('.cursor-grab') || target.closest('[data-cursor="drag"]')) {
        setCursorType('drag');
      } else if (target.closest('[data-cursor="view"]') || target.closest('.group\\/card')) {
        setCursorType('view');
      } else if (
        target.closest('button') ||
        target.closest('a') ||
        target.closest('input') ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.getAttribute('role') === 'button'
      ) {
        setCursorType('pointer');
      } else {
        setCursorType('default');
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Smooth inertia lerp loop
    let frameId = 0;
    const lerp = () => {
      setPos((prev) => ({
        x: prev.x + (targetPos.x - prev.x) * 0.22,
        y: prev.y + (targetPos.y - prev.y) * 0.22,
      }));
      frameId = requestAnimationFrame(lerp);
    };
    frameId = requestAnimationFrame(lerp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, [targetPos]);

  if (isTouchDevice) return null;

  const isView = cursorType === 'view';
  const isDrag = cursorType === 'drag';
  const isPointer = cursorType === 'pointer';

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
      }}
    >
      {/* Outer Circle Ring */}
      <div
        className={`rounded-full flex items-center justify-center transition-all duration-300 ${
          isView || isDrag
            ? 'w-16 h-16 bg-white text-black shadow-2xl scale-100 font-mono text-[9px] font-bold tracking-widest'
            : isPointer
            ? 'w-10 h-10 border border-white/80 bg-white/10 scale-100'
            : 'w-4 h-4 border border-white/60 bg-transparent scale-100'
        }`}
      >
        {isView && <span>VIEW</span>}
        {isDrag && <span>DRAG</span>}
        {!isView && !isDrag && !isPointer && (
          <div className="w-1.5 h-1.5 rounded-full bg-white" />
        )}
      </div>
    </div>
  );
};
