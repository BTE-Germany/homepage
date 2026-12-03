"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/brand/Button";
import { Check, InfoBox } from "@/components/brand/icons";

/** We only set necessary cookies, so this is a notice, not a consent dialog. */
export default function CookieNotice() {
    const t = useTranslations("CookieBanner");
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!localStorage.getItem("cookie-consent")) {
            const id = setTimeout(() => setVisible(true), 1200);
            return () => clearTimeout(id);
        }
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.aside
                    aria-label={t("title")}
                    className="frame fixed right-4 bottom-4 left-4 z-50 bg-papier p-5 sm:left-auto sm:max-w-sm"
                    initial={{ y: 24, opacity: 0, scale: 0.96 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: 24, opacity: 0, transition: { duration: 0.16 } }}
                    transition={{ duration: 0.36, ease: [0.34, 1.56, 0.64, 1] }}
                >
                    <div className="flex items-start gap-3">
                        <InfoBox aria-hidden width={24} height={24} className="mt-0.5 shrink-0" />
                        <div>
                            <p className="font-bold [font-stretch:112%]">{t("title")}</p>
                            <p className="mt-1 text-sm text-stein">{t("message")}</p>
                        </div>
                    </div>
                    <div className="mt-4 flex justify-end">
                        <Button
                            size="sm"
                            icon={Check}
                            onClick={() => {
                                localStorage.setItem("cookie-consent", "true");
                                setVisible(false);
                            }}
                        >
                            {t("accept")}
                        </Button>
                    </div>
                </motion.aside>
            )}
        </AnimatePresence>
    );
}
