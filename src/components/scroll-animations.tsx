"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

interface ScrollAnimationOptions {
    animation?: "fadeUp" | "fadeIn" | "slideLeft" | "slideRight" | "scale";
    duration?: number;
    delay?: number;
    stagger?: number;
    once?: boolean;
}

export function useScrollAnimation<T extends HTMLElement>(
    options: ScrollAnimationOptions = {}
) {
    const ref = useRef<T>(null);
    const {
        animation = "fadeUp",
        duration = 0.8,
        delay = 0,
        once = false,
    } = options;

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        // Initial state based on animation type
        const fromVars: gsap.TweenVars = { opacity: 0 };
        const toVars: gsap.TweenVars = { opacity: 1, duration, delay, ease: "power2.out" };

        switch (animation) {
            case "fadeUp":
                fromVars.y = 40;
                toVars.y = 0;
                break;
            case "slideLeft":
                fromVars.x = 60;
                toVars.x = 0;
                break;
            case "slideRight":
                fromVars.x = -60;
                toVars.x = 0;
                break;
            case "scale":
                fromVars.scale = 0.9;
                toVars.scale = 1;
                break;
            case "fadeIn":
            default:
                break;
        }

        gsap.set(element, fromVars);

        const trigger = ScrollTrigger.create({
            trigger: element,
            start: "top 85%",
            end: "bottom 15%",
            onEnter: () => gsap.to(element, toVars),
            onLeave: once ? undefined : () => gsap.to(element, { ...fromVars, duration: 0.4 }),
            onEnterBack: once ? undefined : () => gsap.to(element, toVars),
            onLeaveBack: once ? undefined : () => gsap.to(element, { ...fromVars, duration: 0.4 }),
        });

        return () => {
            trigger.kill();
        };
    }, [animation, duration, delay, once]);

    return ref;
}

// Component wrapper for scroll animations
export function ScrollReveal({
    children,
    animation = "fadeUp",
    duration = 0.8,
    delay = 0,
    className = "",
    as: Component = "div",
}: {
    children: React.ReactNode;
    animation?: ScrollAnimationOptions["animation"];
    duration?: number;
    delay?: number;
    className?: string;
    as?: React.ElementType;
}) {
    const ref = useScrollAnimation<HTMLDivElement>({ animation, duration, delay });

    return (
        <Component ref={ref as any} className={className}>
            {children}
        </Component>
    );
}

// Staggered children animation
export function ScrollRevealStagger({
    children,
    stagger = 0.1,
    animation = "fadeUp",
    className = "",
}: {
    children: React.ReactNode;
    stagger?: number;
    animation?: ScrollAnimationOptions["animation"];
    className?: string;
}) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const items = container.children;
        if (items.length === 0) return;

        // Initial state
        const fromVars: gsap.TweenVars = { opacity: 0 };
        const toVars: gsap.TweenVars = { opacity: 1, duration: 0.6, stagger, ease: "power2.out" };

        switch (animation) {
            case "fadeUp":
                fromVars.y = 30;
                toVars.y = 0;
                break;
            case "slideLeft":
                fromVars.x = 40;
                toVars.x = 0;
                break;
            case "slideRight":
                fromVars.x = -40;
                toVars.x = 0;
                break;
            case "scale":
                fromVars.scale = 0.9;
                toVars.scale = 1;
                break;
        }

        gsap.set(items, fromVars);

        const trigger = ScrollTrigger.create({
            trigger: container,
            start: "top 85%",
            onEnter: () => gsap.to(items, toVars),
            onEnterBack: () => gsap.to(items, toVars),
            onLeave: () => gsap.to(items, { ...fromVars, duration: 0.3, stagger: 0.05 }),
            onLeaveBack: () => gsap.to(items, { ...fromVars, duration: 0.3, stagger: 0.05 }),
        });

        return () => {
            trigger.kill();
        };
    }, [animation, stagger]);

    return (
        <div ref={containerRef} className={className}>
            {children}
        </div>
    );
}
