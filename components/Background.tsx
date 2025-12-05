"use client";

import { useEffect, useRef } from "react";

export default function Background() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        let frame = 0;

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };
        window.addEventListener("resize", resize);
        resize();

        const draw = () => {
            ctx.fillStyle = "#000000";
            ctx.fillRect(0, 0, width, height);

            // Grid settings
            const gridSize = 40;
            const scrollSpeed = 0.5;
            const offset = (frame * scrollSpeed) % gridSize;

            // Draw Grid
            ctx.strokeStyle = "#1a1a1a";
            ctx.lineWidth = 1;

            // Vertical lines
            for (let x = 0; x <= width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }

            // Horizontal lines (scrolling)
            for (let y = -gridSize; y <= height; y += gridSize) {
                const yPos = y + offset;
                ctx.beginPath();
                ctx.moveTo(0, yPos);
                ctx.lineTo(width, yPos);
                ctx.stroke();
            }

            // Random "Data Points" / Glitch effect
            if (Math.random() > 0.95) {
                const x = Math.floor(Math.random() * (width / gridSize)) * gridSize;
                const y = Math.floor(Math.random() * (height / gridSize)) * gridSize + offset;
                ctx.fillStyle = "#FF4D00";
                ctx.fillRect(x, y, 2, 2);
            }

            // Scanline
            const scanY = (frame * 2) % height;
            const gradient = ctx.createLinearGradient(0, scanY, 0, scanY + 100);
            gradient.addColorStop(0, "rgba(255, 77, 0, 0)");
            gradient.addColorStop(0.5, "rgba(255, 77, 0, 0.05)");
            gradient.addColorStop(1, "rgba(255, 77, 0, 0)");
            ctx.fillStyle = gradient;
            ctx.fillRect(0, scanY, width, 100);

            frame++;
            requestAnimationFrame(draw);
        };

        const animationId = requestAnimationFrame(draw);

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <div className="fixed inset-0 -z-10 bg-black">
            <canvas ref={canvasRef} className="absolute inset-0" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] opacity-80" />
        </div>
    );
}
