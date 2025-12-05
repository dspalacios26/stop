"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface MarqueeProps {
    items: string[];
    direction?: "left" | "right";
    speed?: number;
}

export default function Marquee({ items, direction = "left", speed = 20 }: MarqueeProps) {
    return (
        <div className="relative flex overflow-hidden py-4 bg-black/20 backdrop-blur-sm border-y border-white/5">
            <motion.div
                initial={{ x: direction === "left" ? 0 : "-50%" }}
                animate={{ x: direction === "left" ? "-50%" : 0 }}
                transition={{
                    duration: speed,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="flex flex-nowrap whitespace-nowrap"
            >
                {[...items, ...items].map((item, i) => (
                    <span
                        key={i}
                        className="mx-8 text-sm font-medium text-muted-foreground/50 uppercase tracking-widest"
                    >
                        {item}
                    </span>
                ))}
            </motion.div>
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
        </div>
    );
}
