"use client";

import { motion, HTMLMotionProps } from "framer-motion";

interface AnimationProps extends HTMLMotionProps<"div"> {
    delay?: number;
    duration?: number;
}

export function FadeIn({
    children,
    delay = 0,
    duration = 0.5,
    className,
    ...props
}: AnimationProps) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration, delay, ease: "easeOut" }}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
}

export function SlideIn({
    children,
    delay = 0,
    duration = 0.5,
    className,
    direction = "up",
    ...props
}: AnimationProps & { direction?: "up" | "down" | "left" | "right" }) {
    const variants = {
        hidden: {
            opacity: 0,
            y: direction === "up" ? 20 : direction === "down" ? -20 : 0,
            x: direction === "left" ? 20 : direction === "right" ? -20 : 0,
        },
        visible: { opacity: 1, y: 0, x: 0 },
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            transition={{ duration, delay, ease: "easeOut" }}
            variants={variants}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
}

export function BlurIn({
    children,
    delay = 0,
    duration = 0.8,
    className,
    ...props
}: AnimationProps) {
    return (
        <motion.div
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration, delay, ease: "easeOut" }}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
}
