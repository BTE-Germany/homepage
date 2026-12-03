"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CITIES } from "@/lib/cities";

// Shuffled once with a fixed seed, so server and client agree on the order.
const ORDER = (() => {
    const list = [...CITIES];
    let seed = 20200326;
    const rand = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
    for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
})();

/** One place name at a time, dropping in like a block. */
export default function CityRotator({ className }: { className?: string }) {
    const [i, setI] = useState(0);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const id = setInterval(() => setI((v) => v + 1), 1800);
        return () => clearInterval(id);
    }, []);

    const city = ORDER[i % ORDER.length];

    return (
        <span className={className}>
            <span className="relative inline-grid overflow-hidden bg-gold px-3 align-bottom text-kohle">
                <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                        key={city}
                        className="col-start-1 row-start-1 whitespace-nowrap"
                        initial={{ y: "-100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ duration: 0.36, ease: (p: number) => Math.round(p * 6) / 6 }}
                    >
                        {city}
                    </motion.span>
                </AnimatePresence>
            </span>
        </span>
    );
}
