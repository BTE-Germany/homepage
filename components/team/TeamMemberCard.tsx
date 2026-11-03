"use client";
import { useRef, useCallback, useEffect } from "react";
import { motion } from "motion/react";

const CARD_PERSPECTIVE = 1200;
const CARD_MAX_ROTATE = 10;
const CARD_TRANSLATE_Z = 6;
const CARD_INITIAL_TRANSFORM = `perspective(${CARD_PERSPECTIVE}px) rotateX(0deg) rotateY(0deg) translateZ(0px)`;

export function TeamMemberCard({ name, avatar, color, index = 0 }: { name: string; avatar: string; color: string; index?: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const frameRef = useRef<number | null>(null);
    const pointerRef = useRef<{ x: number; y: number } | null>(null);

    const resetTransform = useCallback(() => {
        const card = cardRef.current;
        if (!card) return;
        if (frameRef.current) {
            cancelAnimationFrame(frameRef.current);
            frameRef.current = null;
        }
        pointerRef.current = null;
        card.style.transform = CARD_INITIAL_TRANSFORM;
        card.style.boxShadow = "";
    }, []);

    const updateTransform = useCallback(() => {
        const card = cardRef.current;
        const pointer = pointerRef.current;
        frameRef.current = null;
        if (!card || !pointer) return;

        const rotateX = (pointer.y - 0.5) * -CARD_MAX_ROTATE;
        const rotateY = (pointer.x - 0.5) * CARD_MAX_ROTATE;
        card.style.transform = `perspective(${CARD_PERSPECTIVE}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${CARD_TRANSLATE_Z}px)`;
    }, []);

    const handleMouseMove = useCallback(
        (event: React.MouseEvent<HTMLDivElement>) => {
            const card = cardRef.current;
            if (!card) return;
            const rect = event.currentTarget.getBoundingClientRect();
            pointerRef.current = {
                x: (event.clientX - rect.left) / rect.width,
                y: (event.clientY - rect.top) / rect.height,
            };
            card.style.boxShadow = `0 0 28px ${color}55, 0 1px 6px rgba(0,0,0,0.12)`;
            if (frameRef.current === null) {
                frameRef.current = requestAnimationFrame(updateTransform);
            }
        },
        [updateTransform, color],
    );

    useEffect(() => {
        return () => {
            if (frameRef.current) cancelAnimationFrame(frameRef.current);
        };
    }, []);

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTransform}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.03, 0.72, 0.04, 0.98], delay: (index % 6) * 0.06 }}
        >
            <div
                ref={cardRef}
                className="group flex flex-col items-center gap-3 rounded-xl border-2 p-4 bg-card shadow-sm transition-[transform,box-shadow] duration-300 ease-out will-change-transform [backface-visibility:hidden]"
                style={{ borderColor: `${color}99`, transform: CARD_INITIAL_TRANSFORM }}
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={avatar}
                    alt={name}
                    width={96}
                    height={96}
                    className="h-24 w-24 rounded-full transition-all duration-300 group-hover:scale-105"
                    //style={{ boxShadow: `0 0 0 3px var(--background), 0 0 0 5px ${color}99, 0 0 18px ${color}55` }}
                />
                <span className="font-semibold text-center break-all">{name}</span>
            </div>
        </motion.div>
    );
}
