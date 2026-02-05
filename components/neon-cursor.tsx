'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, useAnimation } from 'framer-motion';

const NeonCursor = () => {
    const [position, setPosition] = useState({
        x: -100,
        y: -100,
    });
    const [isClicking, setIsClicking] = useState(false);
    const [isHovering, setIsHovering] = useState(false);

    const trailControls = useAnimation();
    const glowControls = useAnimation();

    const handleMouseMove = useCallback((e: MouseEvent) => {
        setPosition({
            x: e.clientX,
            y: e.clientY,
        });
    }, []);

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = useCallback(
        (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.matches('a, button, input, [role="button"], [data-hover="true"]')) {
                setIsHovering(true);
                void trailControls.start({
                    scale: 1.5,
                    borderColor: 'rgba(34, 211, 238, 0.8)',
                    borderWidth: '2px',
                });
                void glowControls.start({
                    scale: 1.8,
                    opacity: 0.6,
                });
            }
        },
        [trailControls, glowControls]
    );

    const handleMouseOut = useCallback(() => {
        setIsHovering(false);
        void trailControls.start({
            scale: 1,
            borderColor: 'rgba(34, 211, 238, 0.4)',
            borderWidth: '1.5px',
        });
        void glowControls.start({
            scale: 1,
            opacity: 0.3,
        });
    }, [trailControls, glowControls]);

    useEffect(() => {
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);
        window.addEventListener('mouseover', handleMouseOver as any);
        window.addEventListener('mouseout', handleMouseOut as any);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
            window.removeEventListener('mouseover', handleMouseOver as any);
            window.removeEventListener('mouseout', handleMouseOut as any);
        };
    }, [handleMouseMove, handleMouseOver, handleMouseOut]);

    return (
        <div className='neon-cursor-container'>
            {/* Outer glow */}
            <motion.div
                className='cursor-glow'
                animate={{
                    x: position.x - 25,
                    y: position.y - 25,
                    scale: isClicking ? 1.2 : isHovering ? 1.8 : 1,
                    opacity: isHovering ? 0.6 : 0.3,
                }}
                transition={{
                    type: 'spring',
                    damping: 40,
                    stiffness: 150,
                    mass: 1,
                }}
                initial={{ opacity: 0.3, scale: 1 }}
            />

            {/* Trailing circle */}
            <motion.div
                className='cursor-trail'
                animate={{
                    x: position.x - 16,
                    y: position.y - 16,
                    scale: isClicking ? 0.8 : isHovering ? 1.5 : 1,
                    borderColor: isHovering ? 'rgba(34, 211, 238, 0.8)' : 'rgba(34, 211, 238, 0.4)',
                    borderWidth: isHovering ? '2px' : '1.5px',
                }}
                transition={{
                    type: 'spring',
                    damping: 30,
                    stiffness: 200,
                    mass: 0.8,
                }}
                initial={{ scale: 1, borderWidth: '1.5px' }}
            />

            {/* Main cursor dot */}
            <motion.div
                className='cursor-main'
                animate={{
                    x: position.x - 4,
                    y: position.y - 4,
                    scale: isClicking ? 0.7 : isHovering ? 1.4 : 1,
                }}
                transition={{
                    type: 'spring',
                    damping: 20,
                    stiffness: 500,
                    mass: 0.5,
                }}
            />
        </div>
    );
};

export default NeonCursor;
